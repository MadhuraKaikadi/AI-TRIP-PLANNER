import asyncHandler from "express-async-handler";
import dummyHotels from "../data/dummyHotels.js";

// @desc Get hotels for a city (dummy dataset; swap in a real Hotel API later)
// @route GET /api/hotels?city=Goa
export const getHotels = asyncHandler(async (req, res) => {
  const { city } = req.query;
  if (!city) {
    res.status(400);
    throw new Error("city query parameter is required");
  }
  res.json({ success: true, hotels: dummyHotels(city) });
});
