// ============================================================
// server.js
// Entry point of the backend. This is the file you run with
// "npm run dev". It wires everything together:
//   1. Loads environment variables (.env)
//   2. Connects to MongoDB
//   3. Sets up Express + middleware (CORS, JSON parsing, static uploads)
//   4. Mounts all route files under /api/...
//   5. Creates the raw HTTP server and attaches Socket.io to it
//      (Socket.io needs the raw http.Server, not just the Express app)
// ============================================================
import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import { initSocket } from "./config/socket.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

import authRoutes from "./routes/authRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import lostFoundRoutes from "./routes/lostFoundRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";

dotenv.config();
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serves uploaded images statically, e.g. GET /uploads/169999-abc.jpg
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Health check — useful to confirm the server is alive
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/lostfound", lostFoundRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use(notFound);
app.use(errorHandler);

// We create the HTTP server manually (instead of app.listen directly)
// so Socket.io can attach to the SAME server and share the SAME port.
const httpServer = http.createServer(app);
initSocket(httpServer);

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`Server running on port ${PORT}`));
