<div align="center">

# 🧭 Waypoint — AI Trip Planner

**Describe your trip. Get a full itinerary in seconds.**

Waypoint is a full-stack MERN app that turns a destination, budget, and travel
style into a complete day-wise itinerary — hotels, meals, activities, transport,
costs, and weather — powered by the Gemini API.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/license-MIT-lightgrey)](#license)

</div>

---

## ✨ What it does

Tell Waypoint your destination, number of days, budget, and travel style — it
generates a full itinerary using AI, including:

* 🗓️ **Day-wise schedule** with timings, transport, and estimated costs
* 🏨 **Hotel recommendation** matching your budget and preference
* 🍽️ **Meals** tuned to your food preference (breakfast/lunch/dinner)
* ☀️ **Live weather** for your destination, current + 5-day forecast
* 💰 **Budget breakdown**, per-day and total
* 💡 **Travel tips** — local customs, safety, best times to visit

The app runs fully demoable with **zero API keys** — if no AI or weather key is
configured, it falls back to realistic mock data with the exact same structure,
so the whole flow works out of the box.


## 🚀 Features

* 🔐 JWT authentication — register, login, forgot/reset password
* 🧑 Profile with saved travel preferences (style, food, hotel type)
* 🤖 AI itinerary generation (Gemini / Groq) with automatic mock fallback
* 📊 Personal dashboard — saved trips, upcoming trips, total planned spend
* 💾 Full trip history, view/delete saved itineraries
* 🌗 Dark / light mode
* 📱 Fully responsive, mobile-first UI
* 🎨 Custom design system — no generic template look

## 🛠️ Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, React Router, Framer Motion, Axios |
| Backend | Node.js, Express |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT, bcrypt, Google OAuth-ready |
| AI | Gemini API (`gemini-1.5-pro`) or Groq, with mock fallback |
| Weather | OpenWeather API, with mock fallback |

## ⚡ Quick start

```bash
# Backend
cd backend
cp .env.example .env   # add MONGO_URI + JWT_SECRET at minimum
npm install
npm run dev

# Frontend (new terminal)
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`, register an account, and generate your first trip.
Full setup and troubleshooting steps are in [`SETUP.md`](./SETUP.md).

## 🗂️ Project structure

```
ai-trip-planner/
├── backend/     Express API — auth, trip generation, weather, hotels
└── frontend/    React app — pages, components, context, services
```

## 🧩 API overview

```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/trip/generate     AI itinerary generation
GET    /api/trips             Saved trip history
GET    /api/weather?city=
GET    /api/hotels?city=
```

Full route list and database schema in [`SETUP.md`](./SETUP.md).

## 🗺️ Roadmap

* [ ] Google Maps route rendering
* [ ] Real hotel/flight booking APIs
* [ ] Collaborative trip planning (invite friends, vote on destinations)
* [ ] Admin panel
* [ ] Payment simulation for bookings

## 📄 License

MIT — free to use, modify, and build on.

---

<div align="center">
<sub>Built as a full-stack MERN + AI portfolio project.</sub>
</div>
