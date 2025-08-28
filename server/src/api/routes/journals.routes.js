import { Router } from "express";
import { authGuard } from "../middlewares/auth.js";
import { createJournal, listJournals } from "../controllers/journal.controller.js";

const r = Router();
r.use(authGuard);

r.post("/", createJournal);
r.get("/", listJournals);

export default r;