import { Router } from "express";
import { authGuard } from "../middlewares/auth.js";
import { summary } from "../controllers/analytics.controller.js";

const r = Router();
r.use(authGuard);

r.get("/summary", summary);

export default r;