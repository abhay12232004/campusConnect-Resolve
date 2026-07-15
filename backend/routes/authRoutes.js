// ============================================================
// routes/authRoutes.js
// Maps URLs to authController functions.
// Mounted in server.js as: app.use("/api/auth", authRoutes)
// ============================================================
import express from "express";
import { registerUser, loginUser, getProfile } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getProfile);

export default router;
