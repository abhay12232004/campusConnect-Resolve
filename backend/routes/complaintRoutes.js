// ============================================================
// routes/complaintRoutes.js
// Mounted in server.js as: app.use("/api/complaints", complaintRoutes)
// Every route here requires a logged-in user ("protect").
// Role-specific routes are additionally guarded with allowRoles.
// ============================================================
import express from "express";
import {
  createComplaint,
  getMyComplaints,
  getAssignedComplaints,
  getAllComplaints,
  updateStatus,
  addFeedback,
} from "../controllers/complaintController.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("student"), upload.single("proofImage"), createComplaint);
router.get("/mine", protect, allowRoles("student"), getMyComplaints);
router.get("/assigned", protect, allowRoles("staff"), getAssignedComplaints);
router.get("/", protect, allowRoles("admin"), getAllComplaints);
router.put("/:id/status", protect, allowRoles("staff", "admin"), upload.single("resolutionProof"), updateStatus);
router.put("/:id/feedback", protect, allowRoles("student"), addFeedback);

export default router;
