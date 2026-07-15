// ============================================================
// models/Complaint.js
// A single grievance raised by a student.
// Lifecycle: Pending -> In Review -> Resolved  (see `status`)
// `category` decides which staff department it gets routed to
// (that routing logic itself lives in controllers/complaintController.js,
// this file only defines the data shape).
// ============================================================
import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["Hostel", "Mess", "Academics", "Infrastructure", "Other"],
      required: true,
    },
    // Set automatically based on category when the complaint is created.
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    status: {
      type: String,
      enum: ["Pending", "In Review", "Resolved"],
      default: "Pending",
    },
    proofImage: { type: String, default: null }, // path to uploaded image, if any
    resolutionNote: { type: String, default: null }, // staff fills this when resolving
    resolutionProof: { type: String, default: null }, // image proof of resolution
    rating: { type: Number, min: 1, max: 5, default: null }, // student feedback after resolution
    feedback: { type: String, default: null },
    // Keeps a short timeline for the "track status" UI, e.g.
    // [{status:"Pending", at:...}, {status:"In Review", at:...}]
    timeline: [
      {
        status: String,
        note: String,
        at: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", complaintSchema);
