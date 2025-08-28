import { Mood } from "../../db/models/Mood.js";

export async function createMood(req, res) {
  const { level, stress, tags, note } = req.body;
  if (typeof level !== "number") return res.status(400).json({ error: "level required" });
  const mood = await Mood.create({ userId: req.user.sub, level, stress, tags, note });
  res.json({ data: mood });
}

export async function recentMoods(req, res) {
  const since = new Date(Date.now() - 14 * 24 * 3600 * 1000);
  const docs = await Mood.find({ userId: req.user.sub, timestamp: { $gte: since } }).sort({ timestamp: 1 });
  const data = docs.map((d) => ({
    date: d.timestamp.toISOString().slice(0, 10),
    mood: d.level,
    stress: d.stress
  }));
  res.json({ data });
}