import { Router } from "express";
import { authGuard } from "../middlewares/auth.js";

const r = Router();
r.use(authGuard);

r.post("/send", async (_req, res) => {
  // placeholder for future notifications
  res.json({ ok: true });
});

export default r;