import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import TripCard from "../components/TripCard";
import { CardSkeleton } from "../components/LoadingSkeleton";

const Dashboard = () => {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/trips")
      .then(({ data }) => setTrips(data.trips))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalSpend = trips.reduce((sum, t) => {
    const num = Number(String(t.totalEstimatedCost || "0").replace(/[^\d]/g, ""));
    return sum + (num || 0);
  }, 0);

  return (
    <div className="max-w-6xl mx-auto px-5 py-12">
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">Welcome back, {user?.name?.split(" ")[0]}</h1>
          <p className="text-ink/60 dark:text-mist/60">Here's a look at your travel plans.</p>
        </div>
        <Link
          to="/create-trip"
          className="px-5 py-3 rounded-full bg-amber text-white font-medium flex items-center gap-2 hover:opacity-90"
        >
          <FiPlus /> New trip
        </Link>
      </div>

      <div className="grid sm:grid-cols-3 gap-5 mb-12">
        <div className="rounded-2xl border border-ink/10 dark:border-mist/10 p-6">
          <p className="text-3xl font-display font-semibold">{trips.length}</p>
          <p className="text-sm text-ink/60 dark:text-mist/60">Saved trips</p>
        </div>
        <div className="rounded-2xl border border-ink/10 dark:border-mist/10 p-6">
          <p className="text-3xl font-display font-semibold">
            {trips.filter((t) => t.status === "upcoming").length}
          </p>
          <p className="text-sm text-ink/60 dark:text-mist/60">Upcoming</p>
        </div>
        <div className="rounded-2xl border border-ink/10 dark:border-mist/10 p-6">
          <p className="text-3xl font-display font-semibold">₹{totalSpend.toLocaleString("en-IN")}</p>
          <p className="text-sm text-ink/60 dark:text-mist/60">Total planned spend</p>
        </div>
      </div>

      <h2 className="font-display text-xl font-semibold mb-5">Recent trips</h2>
      {loading ? (
        <div className="grid md:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => <CardSkeleton key={i} />)}
        </div>
      ) : trips.length === 0 ? (
        <div className="text-center py-16 text-ink/60 dark:text-mist/60 border border-dashed border-ink/15 dark:border-mist/15 rounded-2xl">
          <p className="mb-4">You haven't planned any trips yet.</p>
          <Link to="/create-trip" className="text-amber font-medium hover:underline">
            Plan your first trip →
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {trips.slice(0, 6).map((t) => <TripCard key={t._id} trip={t} />)}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
