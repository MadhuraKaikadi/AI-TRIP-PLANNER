import asyncHandler from "express-async-handler";
import { getWeather } from "../services/weatherService.js";

// @desc Get current weather + 5-day forecast for a city
// @route GET /api/weather?city=Goa
export const getWeatherByCity = asyncHandler(async (req, res) => {
  const { city } = req.query;
  if (!city) {
    res.status(400);
    throw new Error("city query parameter is required");
  }
  const weather = await getWeather(city);
  res.json({ success: true, weather });
});
