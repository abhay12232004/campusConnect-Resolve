// ============================================================
// middleware/errorMiddleware.js
// Catches errors thrown/passed anywhere in the app (via next(err)
// or a thrown exception inside an async route wrapped properly)
// and returns a consistent JSON error shape instead of an HTML
// stack trace. Must be registered LAST in server.js.
// ============================================================
export const notFound = (req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message || "Server error",
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};
