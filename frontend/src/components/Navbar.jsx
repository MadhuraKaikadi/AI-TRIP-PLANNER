import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSun, FiMoon, FiMenu, FiX, FiCompass } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ dark, setDark }) => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = user
    ? [
        { to: "/dashboard", label: "Dashboard" },
        { to: "/create-trip", label: "Plan a Trip" },
        { to: "/saved-trips", label: "Saved Trips" },
        { to: "/profile", label: "Profile" },
      ]
    : [{ to: "/", label: "Home" }];

  return (
    <nav className="sticky top-0 z-40 bg-paper/90 dark:bg-dusk/90 backdrop-blur border-b border-ink/10 dark:border-mist/10">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold">
          <FiCompass className="text-amber" /> Waypoint
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-amber transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            aria-label="Toggle dark mode"
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full hover:bg-ink/5 dark:hover:bg-mist/10"
          >
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          {user ? (
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="px-4 py-2 rounded-full bg-ink text-mist dark:bg-mist dark:text-ink text-sm font-medium hover:opacity-90"
            >
              Log out
            </button>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium hover:text-amber">
                Log in
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-full bg-amber text-white text-sm font-medium hover:opacity-90"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-3 text-sm font-medium">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          {user ? (
            <button className="text-left" onClick={() => { logout(); navigate("/"); }}>
              Log out
            </button>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Log in</Link>
              <Link to="/register" onClick={() => setOpen(false)}>Get started</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
