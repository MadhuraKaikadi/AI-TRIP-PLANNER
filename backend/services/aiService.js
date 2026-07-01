import axios from "axios";

/**
 * Consolidated production prompt (merged from prompt-design exploration).
 * Kept as a single well-structured prompt covering all fields the frontend
 * TripResult page renders, with strict "JSON only" framing so the model
 * output is directly parseable.
 */
const buildPrompt = ({
  destination,
  days,
  budget,
  travelStyle,
  foodPreference,
  hotelPreference,
}) => `
You are an expert AI travel planner. Generate a detailed, practical travel itinerary
based on the user's preferences below. Avoid excessive back-and-forth travel between
locations, and keep suggestions realistic for the stated budget.

User Details:
- Destination: ${destination}
- Number of Days: ${days}
- Budget: ${budget}
- Travel Style: ${travelStyle}
- Food Preference: ${foodPreference}
- Hotel Preference: ${hotelPreference}

Instructions:
1. Recommend one hotel matching the hotel preference and budget (name, rating, price/night, short description).
2. Create a day-wise itinerary with 3-5 activities per day, each with a time, place, short description, transport mode between stops, and estimated cost.
3. Recommend breakfast, lunch, and dinner each day matching the food preference.
4. Estimate a daily budget per day and a total estimated cost for the trip.
5. Include 4-6 general travel tips (local customs, safety, best time to visit key attractions, packing suggestions).
6. Return ONLY valid JSON. No markdown fences, no commentary, no leading/trailing text.

JSON Structure (fill in every field):
{
  "destination": "",
  "days": ${days},
  "budget": "${budget}",
  "travelStyle": "${travelStyle}",
  "hotel": {
    "name": "",
    "rating": "",
    "pricePerNight": "",
    "description": ""
  },
  "itinerary": [
    {
      "day": 1,
      "activities": [
        {
          "time": "",
          "place": "",
          "description": "",
          "transport": "",
          "estimatedCost": ""
        }
      ],
      "meals": { "breakfast": "", "lunch": "", "dinner": "" },
      "dailyBudget": ""
    }
  ],
  "travelTips": [],
  "totalEstimatedCost": ""
}
`;

const stripJsonFences = (text) =>
  text.replace(/```json/gi, "").replace(/```/g, "").trim();

const callGemini = async (prompt) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-1.5-pro";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const { data } = await axios.post(url, {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.7, responseMimeType: "application/json" },
  });

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty response from Gemini");
  return JSON.parse(stripJsonFences(text));
};

const callGroq = async (prompt) => {
  const apiKey = process.env.GROQ_API_KEY;
  const { data } = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: process.env.GROQ_MODEL || "llama-3.1-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      response_format: { type: "json_object" },
    },
    { headers: { Authorization: `Bearer ${apiKey}` } }
  );

  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Empty response from Groq");
  return JSON.parse(stripJsonFences(text));
};

/**
 * Deterministic mock generator so the app is fully usable without any AI key.
 * Mirrors the exact JSON structure the frontend expects.
 */
const generateMockItinerary = ({
  destination,
  days,
  budget,
  travelStyle,
  foodPreference,
  hotelPreference,
}) => {
  const numDays = Number(days) || 3;
  const perDayBudget = Math.round((Number(String(budget).replace(/[^\d]/g, "")) || 15000) / numDays);

  const itinerary = Array.from({ length: numDays }, (_, i) => ({
    day: i + 1,
    activities: [
      {
        time: "9:00 AM",
        place: `${destination} - Morning highlight #${i + 1}`,
        description: `Explore a top-rated ${travelStyle?.toLowerCase() || "sightseeing"} spot recommended for day ${i + 1}.`,
        transport: "Local taxi / walk",
        estimatedCost: `₹${Math.round(perDayBudget * 0.15)}`,
      },
      {
        time: "1:00 PM",
        place: `${destination} - Afternoon activity`,
        description: "A relaxed midday experience matching your travel style, with time to rest before evening plans.",
        transport: "Rideshare",
        estimatedCost: `₹${Math.round(perDayBudget * 0.1)}`,
      },
      {
        time: "6:00 PM",
        place: `${destination} - Evening experience`,
        description: "A scenic or cultural evening outing, ideal for photos and local atmosphere.",
        transport: "Walk",
        estimatedCost: `₹${Math.round(perDayBudget * 0.1)}`,
      },
    ],
    meals: {
      breakfast: `${foodPreference || "Local"} breakfast at a nearby café`,
      lunch: `${foodPreference || "Local"} lunch at a popular local restaurant`,
      dinner: `${foodPreference || "Local"} dinner with regional specialties`,
    },
    dailyBudget: `₹${perDayBudget}`,
  }));

  return {
    destination,
    days: numDays,
    budget,
    travelStyle,
    hotel: {
      name: `${hotelPreference || "Comfort"} Stay ${destination}`,
      rating: "4.2",
      pricePerNight: `₹${Math.round(perDayBudget * 0.4)}`,
      description: `A well-located ${hotelPreference?.toLowerCase() || "comfortable"} hotel, a short ride from major attractions in ${destination}.`,
    },
    itinerary,
    travelTips: [
      "Book major attractions in advance during peak season.",
      "Carry a mix of cash and cards; not all vendors accept UPI/cards.",
      "Check local weather before finalizing outdoor plans.",
      "Respect local customs and dress codes at religious or cultural sites.",
      "Keep a digital and physical copy of your ID and hotel booking.",
    ],
    totalEstimatedCost: `₹${perDayBudget * numDays}`,
    _generatedBy: "mock", // frontend can show a small "demo data" badge
  };
};

export const generateTripItinerary = async (params) => {
  const prompt = buildPrompt(params);

  if (process.env.GEMINI_API_KEY) {
    try {
      return await callGemini(prompt);
    } catch (err) {
      console.error("Gemini generation failed, falling back to mock:", err.message);
    }
  } else if (process.env.GROQ_API_KEY) {
    try {
      return await callGroq(prompt);
    } catch (err) {
      console.error("Groq generation failed, falling back to mock:", err.message);
    }
  }

  return generateMockItinerary(params);
};
