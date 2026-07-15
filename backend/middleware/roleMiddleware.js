// ============================================================
// middleware/roleMiddleware.js
// "allowRoles" is a factory: allowRoles("admin", "staff") returns
// a middleware that blocks anyone whose req.user.role is not in
// the allowed list. Must run AFTER "protect" (needs req.user).
// ============================================================
export const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied for your role" });
    }
    next();
  };
};
