// ============================================================
// controllers/authController.js
// Handles: register, login, get logged-in profile.
// Each function is mounted onto a route in routes/authRoutes.js
// ============================================================
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// @route POST /api/auth/register
// @access Public
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role, department, registrationNo } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "An account with this email already exists" });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || "student",
      department: role === "staff" ? department : null,
      registrationNo: role === "student" ? registrationNo : null,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/login
// @access Public
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    next(error);
  }
};

// @route GET /api/auth/me
// @access Private (needs "protect" middleware)
export const getProfile = async (req, res, next) => {
  try {
    res.json(req.user);
  } catch (error) {
    next(error);
  }
};
