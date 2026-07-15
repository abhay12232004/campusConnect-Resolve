// ============================================================
// utils/generateToken.js
// Small helper: takes a user's Mongo _id and returns a signed
// JWT. Used right after successful register/login.
// ============================================================
import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export default generateToken;
