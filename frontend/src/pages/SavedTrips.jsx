import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiArrowLeft, FiTrash2 } from "react-icons/fi";
import api from "../services/api";
import TripCard from "../components/TripCard";
import ItineraryView from "../components/ItineraryView";
import { CardSkeleton, ItinerarySkeleton } from "../components/LoadingSkeleton";

const SavedTrips = () => {
  const { id } = useParams();
  const [trips, setTrips] = useState([]);
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    if (id) {
      api
        .get(`/trips/${id}`)
        .then(({ data }) => setTrip(data.trip))
        .catch(() => toast.error("Couldn't load trip"))
        .finally(() => setLoading(false));
    } else {
      api
        .get("/trips")
        .then(({ data }) => setTrips(data.trips))
        .catch(() => toast.error("Couldn't load trips"))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Delete this trip?")) return;
    try {
      await api.delete(`/trips/${id}`);
      toast.success("Trip deleted");
      window.location.href = "/saved-trips";
    } catch {
      toast.error("Couldn't delete trip");
    }
  };

  if (id) {
    return (
      <div className="max-w-4xl mx-auto px-5 py-12">
        <div className="flex items-center justify-between mb-6">
          <Link to="/saved-trips" className="text-sm text-ink/60 dark:text-mist/60 flex items-center gap-1 hover:text-amber">
            <FiArrowLeft /> All saved trips
          </Link>
          <button onClick={handleDelete} className="text-sm text-coral flex items-center gap-1 hover:underline">
            <FiTrash2 /> Delete trip
          </button>
        </div>
        {loading ? (
          <ItinerarySkeleton />
        ) : trip ? (
          <>
            <h1 className="font-display text-3xl font-semibold mb-1">{trip.destination}</h1>
            <p className="text-ink/60 dark:text-mist/60 mb-8">
              {trip.days} days · {trip.travelStyle} · Budget {trip.budget}
            </p>
            <ItineraryView trip={trip} weather={trip.weather} />
          </>
        ) : (
          <p>Trip not found.</p>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      <h1 className="font-display text-3xl font-semibold mb-8">Your saved trips</h1>
      {loading ? (
        <div className="grid md:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => <CardSkeleton key={i} />)}
        </div>
      ) : trips.length === 0 ? (
        <div className="text-center py-20 text-ink/60 dark:text-mist/60">
          <p className="mb-4">No saved trips yet.</p>
          <Link to="/create-trip" className="text-amber font-medium hover:underline">
            Plan your first trip →
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {trips.map((t) => <TripCard key={t._id} trip={t} />)}
        </div>
      )}
    </div>
  );
};

export default SavedTrips;
