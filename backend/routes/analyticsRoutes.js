// ============================================================
// routes/analyticsRoutes.js
// Mounted in server.js as: app.use("/api/analytics", analyticsRoutes)
// ============================================================
import express from "express";
import { getOverview } from "../controllers/analyticsController.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/overview", protect, allowRoles("admin"), getOverview);

export default router;
