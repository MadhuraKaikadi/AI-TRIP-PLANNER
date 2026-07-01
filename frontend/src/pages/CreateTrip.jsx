import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";

const styles = ["Adventure", "Relaxation", "Luxury", "Budget", "Nature", "Cultural"];
const hotelPrefs = ["Budget", "Comfort", "Luxury", "Boutique"];

const CreateTrip = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    destination: "",
    days: 3,
    budget: "",
    travelStyle: "Adventure",
    foodPreference: "",
    hotelPreference: "Comfort",
  });

  const update = (key, val) => setForm({ ...form, [key]: val });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/trip/generate", { ...form, saveTrip: true });
      toast.success("Itinerary ready!");
      navigate("/trip-result", { state: { trip: data.trip, weather: data.weather, savedTripId: data.savedTripId } });
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't generate itinerary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-5 py-16">
      <h1 className="font-display text-3xl font-semibold mb-2">Plan a new trip</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">
        Tell us your preferences and we'll build a day-wise itinerary.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm font-medium mb-1 block">Destination</label>
          <input
            required
            placeholder="e.g. Goa, India"
            value={form.destination}
            onChange={(e) => update("destination", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Number of days</label>
            <input
              type="number"
              min={1}
              max={30}
              required
              value={form.days}
              onChange={(e) => update("days", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Budget (₹)</label>
            <input
              required
              placeholder="e.g. 15000"
              value={form.budget}
              onChange={(e) => update("budget", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Travel style</label>
          <div className="flex flex-wrap gap-2">
            {styles.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => update("travelStyle", s)}
                className={`px-4 py-2 rounded-full text-sm border ${
                  form.travelStyle === s
                    ? "bg-amber text-white border-amber"
                    : "border-ink/15 dark:border-mist/15"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-1 block">Food preference</label>
          <input
            placeholder="e.g. Vegetarian, No restrictions"
            value={form.foodPreference}
            onChange={(e) => update("foodPreference", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
          />
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Hotel preference</label>
          <div className="flex flex-wrap gap-2">
            {hotelPrefs.map((h) => (
              <button
                type="button"
                key={h}
                onClick={() => update("hotelPreference", h)}
                className={`px-4 py-2 rounded-full text-sm border ${
                  form.hotelPreference === h
                    ? "bg-teal text-white border-teal"
                    : "border-ink/15 dark:border-mist/15"
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-amber text-white font-medium hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Generating itinerary..." : "Generate my itinerary"}
        </button>
      </form>
    </div>
  );
};

export default CreateTrip;
