import { Journal } from "../../db/models/Journal.js";
import { encrypt, decrypt } from "../../utils/crypto.js";

export async function createJournal(req, res) {
  const { title, content } = req.body;
  if (!title || !content) return res.status(400).json({ error: "title and content required" });
  const { cipherText, iv } = encrypt(content);
  const doc = await Journal.create({ userId: req.user.sub, title, contentEnc: cipherText, iv });
  res.json({ data: { _id: doc._id } });
}

export async function listJournals(req, res) {
  const docs = await Journal.find({ userId: req.user.sub }).sort({ createdAt: -1 }).limit(50);
  const data = docs.map((d) => ({
    _id: d._id,
    title: d.title,
    content: decrypt(d.contentEnc, d.iv),
    createdAt: d.createdAt
  }));
  res.json({ data });
}