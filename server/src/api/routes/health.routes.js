import { Router } from "express";
import { authGuard } from "../middlewares/auth.js";

const r = Router();
r.use(authGuard);

r.get("/fit", async (_req, res) => {
  res.json({ steps: 7500, sleepHours: 7.2 });
});

export default r;