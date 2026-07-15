// ============================================================
// routes/lostFoundRoutes.js
// Mounted in server.js as: app.use("/api/lostfound", lostFoundRoutes)
// ============================================================
import express from "express";
import { createPost, getAllPosts, claimPost, getMyPosts } from "../controllers/lostFoundController.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", protect, upload.single("image"), createPost);
router.get("/", protect, getAllPosts);
router.get("/mine", protect, getMyPosts);
router.put("/:id/claim", protect, claimPost);

export default router;
