import express from "express";
import { getHotels } from "../controllers/hotelController.js";

const router = express.Router();

router.get("/hotels", getHotels);

export default router;
