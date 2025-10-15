import express from "express";
import * as datesController from "../controllers/dates.js";

const router = express.Router();

router.get("/", datesController.calculateDate);

export default router;