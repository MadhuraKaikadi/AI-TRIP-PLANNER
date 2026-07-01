import { useLocation, Link, Navigate } from "react-router-dom";
import ItineraryView from "../components/ItineraryView";
import { FiArrowLeft } from "react-icons/fi";

const TripResult = () => {
  const { state } = useLocation();

  if (!state?.trip) return <Navigate to="/create-trip" replace />;

  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      <Link to="/create-trip" className="text-sm text-ink/60 dark:text-mist/60 flex items-center gap-1 mb-4 hover:text-amber">
        <FiArrowLeft /> Plan another trip
      </Link>
      <h1 className="font-display text-3xl font-semibold mb-1">{state.trip.destination}</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">
        {state.trip.days} days · {state.trip.travelStyle} · Budget {state.trip.budget}
      </p>
      <ItineraryView trip={state.trip} weather={state.weather} />
    </div>
  );
};

export default TripResult;
