import { FiSun, FiHome, FiClock, FiTruck } from "react-icons/fi";

const ItineraryView = ({ trip, weather }) => {
  if (!trip) return null;

  return (
    <div className="space-y-10">
      {trip._generatedBy === "mock" && (
        <div className="text-xs px-3 py-2 rounded-lg bg-amber/10 text-amber inline-block">
          Showing demo itinerary — add a GEMINI_API_KEY to backend/.env for live AI generation.
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-ink/10 dark:border-mist/10 p-6">
          <h3 className="font-display text-lg font-semibold flex items-center gap-2 mb-3">
            <FiHome className="text-teal" /> Recommended stay
          </h3>
          <p className="font-medium">{trip.hotel?.name}</p>
          <p className="text-sm text-ink/60 dark:text-mist/60 mb-2">{trip.hotel?.description}</p>
          <div className="flex gap-4 text-sm">
            <span>⭐ {trip.hotel?.rating}</span>
            <span>{trip.hotel?.pricePerNight} / night</span>
          </div>
        </div>

        {weather && (
          <div className="rounded-2xl border border-ink/10 dark:border-mist/10 p-6">
            <h3 className="font-display text-lg font-semibold flex items-center gap-2 mb-3">
              <FiSun className="text-amber" /> Weather in {weather.city}
            </h3>
            <p className="text-2xl font-display mb-1">{Math.round(weather.current?.temp)}°C</p>
            <p className="text-sm text-ink/60 dark:text-mist/60 mb-2 capitalize">{weather.current?.condition}</p>
            <p className="text-sm">{weather.suggestion}</p>
          </div>
        )}
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold mb-6">Day-wise itinerary</h3>
        <div className="space-y-8">
          {trip.itinerary?.map((day) => (
            <div key={day.day} className="rounded-2xl border border-ink/10 dark:border-mist/10 p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-display text-xl font-semibold">Day {day.day}</h4>
                <span className="text-sm text-teal font-medium">{day.dailyBudget}</span>
              </div>

              <div className="space-y-0 mb-5">
                {day.activities?.map((a, idx) => (
                  <div key={idx} className="route-line flex gap-4 pb-6 last:pb-0">
                    <div className="w-6 h-6 rounded-full bg-amber/20 text-amber text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-sm text-ink/60 dark:text-mist/60 mb-1">
                        <FiClock /> {a.time}
                        <FiTruck className="ml-2" /> {a.transport}
                      </div>
                      <p className="font-medium">{a.place}</p>
                      <p className="text-sm text-ink/60 dark:text-mist/60">{a.description}</p>
                      <p className="text-xs text-teal mt-1">{a.estimatedCost}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3 text-sm bg-mist dark:bg-ink/60 rounded-xl p-4">
                <div>
                  <p className="text-xs text-ink/50 dark:text-mist/50 mb-1">Breakfast</p>
                  <p>{day.meals?.breakfast}</p>
                </div>
                <div>
                  <p className="text-xs text-ink/50 dark:text-mist/50 mb-1">Lunch</p>
                  <p>{day.meals?.lunch}</p>
                </div>
                <div>
                  <p className="text-xs text-ink/50 dark:text-mist/50 mb-1">Dinner</p>
                  <p>{day.meals?.dinner}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {trip.travelTips?.length > 0 && (
        <div className="rounded-2xl border border-ink/10 dark:border-mist/10 p-6">
          <h3 className="font-display text-lg font-semibold mb-3">Travel tips</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-ink/70 dark:text-mist/70">
            {trip.travelTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="rounded-2xl bg-ink text-mist dark:bg-mist dark:text-ink p-6 flex items-center justify-between">
        <span className="font-display text-lg">Total estimated cost</span>
        <span className="font-display text-2xl font-semibold">{trip.totalEstimatedCost}</span>
      </div>
    </div>
  );
};

export default ItineraryView;
