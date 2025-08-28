import { User } from "../../db/models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

function sign(user) {
  return jwt.sign(
    { sub: user._id, roles: user.roles, name: user.name, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

export async function register(req, res) {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: "Missing fields" });
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: "Email already in use" });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash, roles: [role || "user"] });
  const token = sign(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.roles[0] } });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const token = sign(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.roles[0] } });
}

export async function me(req, res) {
  res.json({ user: req.user });
}

export async function oauthCallback(_req, res) {
  let user = await User.findOne();
  if (!user) {
    const passwordHash = await bcrypt.hash("temp123", 10);
    user = await User.create({ name: "OAuth User", email: "oauth@example.com", passwordHash, roles: ["user"] });
  }
  const token = sign(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.roles[0] } });
}