// ============================================================
// models/LostItem.js
// A single post in the Lost & Found board.
// `type` tells us whether the post is "someone lost this" or
// "someone found this" — both use the same schema so they can
// be matched against each other by category + keywords.
// ============================================================
import mongoose from "mongoose";

const lostItemSchema = new mongoose.Schema(
  {
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["lost", "found"], required: true },
    itemName: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["ID Card", "Electronics", "Documents", "Accessories", "Other"],
      default: "Other",
    },
    location: { type: String, required: true }, // where it was lost/found
    image: { type: String, default: null },
    status: { type: String, enum: ["Open", "Claimed"], default: "Open" },
    claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

export default mongoose.model("LostItem", lostItemSchema);
