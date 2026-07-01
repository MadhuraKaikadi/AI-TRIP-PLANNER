import axios from "axios";

const generateMockWeather = (city) => ({
  city,
  current: { temp: 28, condition: "Partly Cloudy", humidity: 60, windSpeed: 12 },
  forecast: Array.from({ length: 5 }, (_, i) => ({
    day: `Day ${i + 1}`,
    tempMax: 30 - i,
    tempMin: 22 - i,
    condition: ["Sunny", "Partly Cloudy", "Light Rain", "Cloudy", "Sunny"][i % 5],
  })),
  suggestion: "Weather looks favorable for outdoor activities — carry a light jacket for evenings.",
  _generatedBy: "mock",
});

export const getWeather = async (city) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) return generateMockWeather(city);

  try {
    const [currentRes, forecastRes] = await Promise.all([
      axios.get("https://api.openweathermap.org/data/2.5/weather", {
        params: { q: city, appid: apiKey, units: "metric" },
      }),
      axios.get("https://api.openweathermap.org/data/2.5/forecast", {
        params: { q: city, appid: apiKey, units: "metric" },
      }),
    ]);

    const current = {
      temp: currentRes.data.main.temp,
      condition: currentRes.data.weather[0].description,
      humidity: currentRes.data.main.humidity,
      windSpeed: currentRes.data.wind.speed,
    };

    // Sample forecast once per day (every 8th 3-hour block)
    const forecast = forecastRes.data.list
      .filter((_, idx) => idx % 8 === 0)
      .slice(0, 5)
      .map((f) => ({
        day: new Date(f.dt * 1000).toLocaleDateString("en-US", { weekday: "short" }),
        tempMax: f.main.temp_max,
        tempMin: f.main.temp_min,
        condition: f.weather[0].main,
      }));

    return {
      city,
      current,
      forecast,
      suggestion:
        current.temp > 30
          ? "It's hot — plan outdoor activities for early morning or evening."
          : "Weather looks favorable for outdoor activities.",
    };
  } catch (err) {
    console.error("OpenWeather fetch failed, using mock data:", err.message);
    return generateMockWeather(city);
  }
};
