import asyncHandler from "express-async-handler";
import Trip from "../models/Trip.js";
import User from "../models/User.js";
import { generateTripItinerary } from "../services/aiService.js";
import { getWeather } from "../services/weatherService.js";

// @desc Generate a new AI trip itinerary (does not save unless saveTrip=true)
// @route POST /api/trip/generate
export const generateTrip = asyncHandler(async (req, res) => {
  const { destination, days, budget, travelStyle, foodPreference, hotelPreference, saveTrip } = req.body;

  if (!destination || !days || !budget) {
    res.status(400);
    throw new Error("destination, days and budget are required");
  }

  const [aiResult, weather] = await Promise.all([
    generateTripItinerary({ destination, days, budget, travelStyle, foodPreference, hotelPreference }),
    getWeather(destination).catch(() => null),
  ]);

  let savedTrip = null;
  if (saveTrip) {
    savedTrip = await Trip.create({
      userId: req.user._id,
      destination,
      budget,
      days,
      travelStyle,
      foodPreference,
      hotelPreference,
      hotel: aiResult.hotel,
      itinerary: aiResult.itinerary,
      travelTips: aiResult.travelTips,
      totalEstimatedCost: aiResult.totalEstimatedCost,
      weather,
      status: "saved",
    });

    await User.findByIdAndUpdate(req.user._id, { $push: { savedTrips: savedTrip._id } });
  }

  res.json({
    success: true,
    trip: aiResult,
    weather,
    savedTripId: savedTrip?._id || null,
  });
});

// @desc Get all trips for logged-in user
// @route GET /api/trips
export const getUserTrips = asyncHandler(async (req, res) => {
  const trips = await Trip.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: trips.length, trips });
});

// @desc Get a single trip by id
// @route GET /api/trips/:id
export const getTripById = asyncHandler(async (req, res) => {
  const trip = await Trip.findOne({ _id: req.params.id, userId: req.user._id });
  if (!trip) {
    res.status(404);
    throw new Error("Trip not found");
  }
  res.json({ success: true, trip });
});

// @desc Update a trip (e.g. modify itinerary day, status)
// @route PUT /api/trips/:id
export const updateTrip = asyncHandler(async (req, res) => {
  const trip = await Trip.findOne({ _id: req.params.id, userId: req.user._id });
  if (!trip) {
    res.status(404);
    throw new Error("Trip not found");
  }

  Object.assign(trip, req.body);
  const updated = await trip.save();
  res.json({ success: true, trip: updated });
});

// @desc Delete a trip
// @route DELETE /api/trips/:id
export const deleteTrip = asyncHandler(async (req, res) => {
  const trip = await Trip.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!trip) {
    res.status(404);
    throw new Error("Trip not found");
  }
  await User.findByIdAndUpdate(req.user._id, { $pull: { savedTrips: trip._id } });
  res.json({ success: true, message: "Trip deleted" });
});
