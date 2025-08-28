import { config } from "dotenv";
config();

if (!process.env.MONGO_URI) console.warn("MONGO_URI not set");
if (!process.env.JWT_SECRET) console.warn("JWT_SECRET not set");
if (!process.env.CORS_ORIGIN) console.warn("CORS_ORIGIN not set (defaulting to * in dev)");