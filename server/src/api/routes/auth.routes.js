import { Router } from "express";
import { register, login, me, oauthCallback } from "../controllers/auth.controller.js";
import { authGuard } from "../middlewares/auth.js";

const r = Router();

r.post("/register", register);
r.post("/login", login);
r.get("/me", authGuard, me);
r.get("/callback", oauthCallback); // simple demo

export default r;