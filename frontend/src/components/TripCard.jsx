import { Link } from "react-router-dom";
import { FiMapPin, FiCalendar, FiDollarSign } from "react-icons/fi";
import { motion } from "framer-motion";

const TripCard = ({ trip }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="rounded-2xl border border-ink/10 dark:border-mist/10 bg-paper dark:bg-ink/40 p-5 hover:shadow-lg hover:shadow-ink/5 transition-shadow"
  >
    <div className="flex items-center justify-between mb-3">
      <h3 className="font-display text-lg font-semibold flex items-center gap-2">
        <FiMapPin className="text-amber" /> {trip.destination}
      </h3>
      <span className="text-xs px-2 py-1 rounded-full bg-teal/10 text-teal font-medium capitalize">
        {trip.status}
      </span>
    </div>
    <div className="flex items-center gap-4 text-sm text-ink/60 dark:text-mist/60 mb-4">
      <span className="flex items-center gap-1">
        <FiCalendar /> {trip.days} days
      </span>
      <span className="flex items-center gap-1">
        <FiDollarSign /> {trip.budget}
      </span>
    </div>
    <Link
      to={`/saved-trips/${trip._id}`}
      className="text-sm font-medium text-amber hover:underline"
    >
      View itinerary →
    </Link>
  </motion.div>
);

export default TripCard;
