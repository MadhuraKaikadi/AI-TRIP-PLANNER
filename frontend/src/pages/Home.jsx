import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiSun, FiDollarSign, FiMap } from "react-icons/fi";

const stops = [
  { city: "Goa", note: "Adventure, 4 days, ₹15,000" },
  { city: "Manali", note: "Nature, 5 days, ₹22,000" },
  { city: "Jaipur", note: "Cultural, 3 days, ₹12,000" },
];

const features = [
  { icon: <FiMap />, title: "Day-wise itineraries", desc: "AI-built schedules that avoid backtracking and wasted time." },
  { icon: <FiDollarSign />, title: "Budget-aware", desc: "Every plan fits the number you give it — hotel to street food." },
  { icon: <FiSun />, title: "Weather-smart", desc: "Suggestions adjust to the forecast for your travel dates." },
];

const Home = () => (
  <div>
    <section className="max-w-6xl mx-auto px-5 pt-16 pb-24 grid md:grid-cols-2 gap-12 items-center">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="text-amber font-medium mb-3 tracking-wide uppercase text-xs">AI-powered trip planning</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-5">
          Every trip starts with a route worth following.
        </h1>
        <p className="text-ink/70 dark:text-mist/70 text-lg mb-8 max-w-md">
          Tell Waypoint your destination, budget, and style. Get a full day-by-day
          itinerary — hotels, food, activities, and costs — in seconds.
        </p>
        <div className="flex gap-4">
          <Link
            to="/register"
            className="px-6 py-3 rounded-full bg-amber text-white font-medium flex items-center gap-2 hover:opacity-90"
          >
            Plan your first trip <FiArrowRight />
          </Link>
          <Link
            to="/login"
            className="px-6 py-3 rounded-full border border-ink/20 dark:border-mist/20 font-medium hover:bg-ink/5 dark:hover:bg-mist/10"
          >
            Log in
          </Link>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
        <div className="space-y-0">
          {stops.map((s, i) => (
            <div key={s.city} className="route-line flex gap-4 pb-8 last:pb-0">
              <div className="w-6 h-6 rounded-full bg-amber text-white text-xs flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </div>
              <div className="bg-paper dark:bg-ink/40 border border-ink/10 dark:border-mist/10 rounded-xl px-4 py-3 flex-1">
                <p className="font-display font-semibold">{s.city}</p>
                <p className="text-sm text-ink/60 dark:text-mist/60">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>

    <section className="max-w-6xl mx-auto px-5 pb-24 grid md:grid-cols-3 gap-6">
      {features.map((f) => (
        <div key={f.title} className="p-6 rounded-2xl border border-ink/10 dark:border-mist/10">
          <div className="w-10 h-10 rounded-full bg-amber/10 text-amber flex items-center justify-center mb-4 text-lg">
            {f.icon}
          </div>
          <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
          <p className="text-sm text-ink/60 dark:text-mist/60">{f.desc}</p>
        </div>
      ))}
    </section>
  </div>
);

export default Home;
