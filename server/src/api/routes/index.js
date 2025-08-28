import { Router } from "express";
import auth from "./auth.routes.js";
import users from "./users.routes.js";
import moods from "./moods.routes.js";
import journals from "./journals.routes.js";
import analytics from "./analytics.routes.js";
import notifications from "./notifications.routes.js";
import health from "./health.routes.js";

const router = Router();

router.use("/auth", auth);
router.use("/users", users);
router.use("/moods", moods);
router.use("/journals", journals);
router.use("/analytics", analytics);
router.use("/notifications", notifications);
router.use("/health", health);

export default router;