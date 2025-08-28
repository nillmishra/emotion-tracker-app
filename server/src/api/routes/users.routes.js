import { Router } from "express";
import { authGuard } from "../middlewares/auth.js";
import { requireRole } from "../middlewares/rbac.js";

const r = Router();

r.get("/patients", authGuard, requireRole(["therapist", "admin"]), async (_req, res) => {
  res.json({ data: [{ name: "Aisha", mood: 7, stress: 3 }, { name: "Liam", mood: 5, stress: 6 }] });
});

r.get("/wards", authGuard, requireRole(["caregiver", "admin"]), async (_req, res) => {
  res.json({ data: [{ name: "Alex", lastCheckIn: "Today 2:14 PM", status: "stable" }] });
});

export default r;