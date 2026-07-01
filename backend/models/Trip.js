import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    time: String,
    place: String,
    description: String,
    transport: String,
    estimatedCost: String,
  },
  { _id: false }
);

const dayPlanSchema = new mongoose.Schema(
  {
    day: Number,
    activities: [activitySchema],
    meals: {
      breakfast: String,
      lunch: String,
      dinner: String,
    },
    dailyBudget: String,
  },
  { _id: false }
);

const tripSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    destination: { type: String, required: true },
    budget: { type: String, required: true },
    days: { type: Number, required: true },
    travelStyle: String,
    foodPreference: String,
    hotelPreference: String,
    hotel: {
      name: String,
      rating: String,
      pricePerNight: String,
      description: String,
      image: String,
    },
    itinerary: [dayPlanSchema],
    travelTips: [String],
    totalEstimatedCost: String,
    weather: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    status: {
      type: String,
      enum: ["draft", "saved", "upcoming", "completed"],
      default: "saved",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Trip", tripSchema);
