import express from "express";
import {
  generateTrip,
  getUserTrips,
  getTripById,
  updateTrip,
  deleteTrip,
} from "../controllers/tripController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/trip/generate", protect, generateTrip);
router.get("/trips", protect, getUserTrips);
router.get("/trips/:id", protect, getTripById);
router.put("/trips/:id", protect, updateTrip);
router.delete("/trips/:id", protect, deleteTrip);

export default router;
