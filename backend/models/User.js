// ============================================================
// models/User.js
// Defines the shape of a "user" document in MongoDB.
// One collection stores three kinds of users, distinguished by
// the `role` field: student, staff, admin.
//   - student: raises complaints / posts lost items
//   - staff:   assigned complaints for their department, updates status
//   - admin:   sees analytics, manages categories & staff accounts
// ============================================================
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: {
      type: String,
      enum: ["student", "staff", "admin"],
      default: "student",
    },
    // Only meaningful for role = "staff": which category of
    // complaints this staff member is responsible for (Hostel, Mess, Academics...)
    department: { type: String, default: null },
    registrationNo: { type: String, default: null }, // only for students
  },
  { timestamps: true }
);

// Runs automatically before .save() — never store plain-text passwords.
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Instance method used during login to compare typed password vs stored hash.
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
