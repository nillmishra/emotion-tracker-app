import { Mood } from "../../db/models/Mood.js";

export async function summary(req, res) {
  const since = new Date(Date.now() - 14 * 24 * 3600 * 1000);
  const docs = await Mood.find({ userId: req.user.sub, timestamp: { $gte: since } });
  const count = docs.length;
  const avgMood = count ? docs.reduce((a, b) => a + b.level, 0) / count : 0;
  const avgStress = count ? docs.reduce((a, b) => a + b.stress, 0) / count : 0;
  res.json({ data: { count, avgMood, avgStress } });
}