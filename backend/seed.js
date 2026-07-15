// ============================================================
// seed.js
// One-time helper script — NOT part of the running server.
// Run it once with: node seed.js
// It creates one admin account and one staff account per
// category, so the auto-routing logic in complaintController.js
// has someone to assign complaints to, and you have an admin
// login ready for the analytics dashboard demo.
//
// Safe to run multiple times: it skips users that already exist.
// ============================================================
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();
await connectDB();

const seedUsers = [
  { name: "Admin User", email: "admin@campus.edu", password: "admin123", role: "admin" },
  { name: "Hostel Warden", email: "hostel.staff@campus.edu", password: "staff123", role: "staff", department: "Hostel" },
  { name: "Mess Committee", email: "mess.staff@campus.edu", password: "staff123", role: "staff", department: "Mess" },
  { name: "Academics Office", email: "academics.staff@campus.edu", password: "staff123", role: "staff", department: "Academics" },
  { name: "Infrastructure Team", email: "infra.staff@campus.edu", password: "staff123", role: "staff", department: "Infrastructure" },
  { name: "General Support", email: "other.staff@campus.edu", password: "staff123", role: "staff", department: "Other" },
];

for (const u of seedUsers) {
  const exists = await User.findOne({ email: u.email });
  if (exists) {
    console.log(`Skipped (already exists): ${u.email}`);
    continue;
  }
  await User.create(u);
  console.log(`Created: ${u.email} / password: ${u.password}`);
}

console.log("\nSeeding complete. You can now log in with any of the emails above.");
process.exit(0);
