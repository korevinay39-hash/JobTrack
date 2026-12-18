import express from "express";
import { getStats } from "../controllers/applicationController.js";

const router = express.Router();

router.get("/stats", getStats);

export default router;