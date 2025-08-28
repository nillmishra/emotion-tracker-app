import { Router } from "express";
import { authGuard } from "../middlewares/auth.js";
import { createMood, recentMoods } from "../controllers/mood.controller.js";

const r = Router();
r.use(authGuard);

r.post("/", createMood);
r.get("/recent", recentMoods);

export default r;