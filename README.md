# Waypoint — AI Trip Planner

An AI-powered travel planning app: users describe a destination, budget, days, and
travel style, and get back a full day-wise itinerary with hotel suggestions, meals,
transport, costs, weather, and travel tips.

This build covers the **core MVP + weather/hotels/budget planner** slice of the full
spec (auth, AI trip generation, dashboard, saved trips, profile/preferences, weather,
hotel listings). Larger features from the original spec — collaborative editing,
booking/payment simulation, admin panel, Google Maps route rendering, live
flight/event APIs — are **not implemented** in this pass; see "What's stubbed vs
real" below and "Extending this" for how to add them.

## Tech stack

- **Frontend**: React 18 + Vite, Tailwind CSS, React Router, Axios, Framer Motion, React Icons, react-hot-toast
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas + Mongoose
- **Auth**: JWT (email/password) + a Google OAuth endpoint stub (accepts a verified Google profile — see notes below)
- **AI**: Gemini API (`gemini-1.5-pro`) or Groq, with a deterministic mock generator so the app runs with zero API keys
- **Weather**: OpenWeather, with a mock fallback
- **Hotels**: dummy dataset (swap for a real Hotel API later)

## What's real vs mocked

| Feature | Status |
|---|---|
| Register / login / JWT / profile / preferences | ✅ Fully working |
| Forgot password | ✅ Working — logs the reset link to the server console instead of sending email (no SMTP configured by default) |
| Google OAuth | ⚠️ Backend endpoint exists and works if you send it a verified Google profile from a frontend Google Sign-In button; the button itself isn't wired up (needs a `VITE_GOOGLE_CLIENT_ID`) |
| AI trip generator | ✅ Working — uses Gemini/Groq if a key is set, otherwise a realistic mock itinerary so the whole flow is demoable with no keys |
| Weather (current + 5-day) | ✅ Working — OpenWeather if key set, otherwise mock data |
| Hotels | ⚠️ Dummy dataset, not a live Booking/Hotel API |
| Budget summary | ✅ Computed from itinerary + shown on dashboard/trip pages |
| Saved trips / dashboard / trip history | ✅ Fully working |
| Maps, flights, events, collaborative planning, booking/payment simulation, admin panel | ❌ Not built in this pass — out of scope for this iteration |

## Project structure

```
ai-trip-planner/
├── backend/
│   ├── config/db.js
│   ├── models/{User,Trip}.js
│   ├── middleware/{auth,errorHandler}.js
│   ├── controllers/{auth,trip,weather,hotel}Controller.js
│   ├── routes/{auth,trip,weather,hotel}Routes.js
│   ├── services/{aiService,weatherService}.js
│   ├── data/dummyHotels.js
│   ├── utils/generateToken.js
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── pages/ (Home, Login, Register, ForgotPassword, Dashboard, CreateTrip, TripResult, SavedTrips, Profile)
    │   ├── components/ (Navbar, Footer, TripCard, ItineraryView, LoadingSkeleton, ProtectedRoute)
    │   ├── context/AuthContext.jsx
    │   ├── services/api.js
    │   └── App.jsx, main.jsx, index.css
    └── .env.example
```

## Database schema

**Users**: `name, email, password (hashed), googleId, profilePhoto, preferences{travelStyle, foodPreference, transportPreference, hotelPreference, defaultBudget}, savedTrips[], role, resetPasswordToken, resetPasswordExpires`

**Trips**: `userId, destination, budget, days, travelStyle, foodPreference, hotelPreference, hotel{}, itinerary[{day, activities[], meals{}, dailyBudget}], travelTips[], totalEstimatedCost, weather, status`

## API routes

```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/google
GET    /api/auth/profile          (protected)
PUT    /api/auth/profile          (protected)
POST   /api/auth/forgot-password
POST   /api/auth/reset-password/:token

POST   /api/trip/generate         (protected) — generates itinerary, saves if saveTrip:true
GET    /api/trips                 (protected) — list user's saved trips
GET    /api/trips/:id             (protected)
PUT    /api/trips/:id             (protected)
DELETE /api/trips/:id             (protected)

GET    /api/weather?city=Goa
GET    /api/hotels?city=Goa
```

## Local setup

### Backend
```bash
cd backend
cp .env.example .env
# fill in MONGO_URI and JWT_SECRET at minimum; AI/weather keys are optional
npm install
npm run dev
```

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Visit `http://localhost:5173`. The app is fully usable with **only** `MONGO_URI`
and `JWT_SECRET` set — AI itineraries and weather fall back to realistic mock data
when their API keys are blank, so you can demo the whole flow before wiring in
real keys.

## Deployment

- **Frontend → Vercel**: import the `frontend/` folder as the project root, set `VITE_API_URL` to your deployed backend URL in Vercel's env settings.
- **Backend → Render**: new Web Service pointing at `backend/`, build command `npm install`, start command `npm start`, set all vars from `.env.example` in Render's dashboard, and set `CLIENT_URL` to your Vercel URL (needed for CORS).
- **Database → MongoDB Atlas**: create a free cluster, add your Render service's IP (or `0.0.0.0/0` for simplicity) to network access, and use the connection string as `MONGO_URI`.

## Extending this

- **Real hotels**: replace `backend/data/dummyHotels.js` with a call to a Hotel/Booking API inside `hotelController.js` — the route contract stays the same.
- **Maps**: add a `MapView` component using `@react-google-maps/api`, feed it `trip.itinerary[].activities[].place` geocoded via the Google Maps Geocoding API.
- **Admin panel / booking simulation / collaborative editing**: these need new models (`Booking`, trip-sharing fields on `Trip`) and routes; the existing `protect`/`adminOnly` middleware in `middleware/auth.js` is ready to gate an admin route group.
- **Google OAuth button**: add `@react-oauth/google` on the frontend, get the ID token, decode it (or verify server-side), and POST the profile to `/api/auth/google`.

## Interview-ready project description

*"Waypoint is a full-stack MERN travel planner where users describe a destination,
budget, and travel style, and the app generates a day-wise itinerary via the Gemini
API — including hotel suggestions, meals, transport, and cost estimates. Built with
JWT auth, MongoDB for trip persistence, and a service-layer pattern that cleanly
falls back to mock data when external API keys aren't configured, so the app is
always demoable."*

### Sample interview Q&A

**Q: How does the AI integration work, and what happens if the API key is missing or the call fails?**
A: `aiService.js` builds a single structured prompt requesting strict JSON output, calls Gemini (or Groq) if a key is set, and parses the response. If no key is present, or the call throws, it falls back to a deterministic mock generator with the exact same JSON shape — so the frontend never needs to know which path was used.

**Q: How is auth handled?**
A: Passwords are hashed with bcrypt in a Mongoose pre-save hook. Login issues a JWT (`generateToken.js`), and a `protect` middleware verifies the token and attaches `req.user` on protected routes. Google OAuth is supported via a separate endpoint that finds-or-creates a user from a verified Google profile.

**Q: How would you scale the AI trip generation if usage grew?**
A: Cache generated itineraries by `(destination, days, budget, travelStyle)` hash to cut duplicate API calls, move generation to a queue/worker for slow requests instead of blocking the HTTP request, and add rate limiting per user.

**Q: Why a service-layer pattern (`services/aiService.js`, `services/weatherService.js`) instead of calling APIs directly in controllers?**
A: It isolates external API concerns (auth, retries, fallback logic) from HTTP concerns, so controllers stay thin and the fallback-to-mock behavior is testable in isolation — as verified by directly invoking `generateTripItinerary()` outside of Express during development.
