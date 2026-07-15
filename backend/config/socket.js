// ============================================================
// config/socket.js
// Sets up Socket.io on top of the existing HTTP server.
// We keep a map of userId -> socketId so we can send a
// notification to ONE specific user instead of broadcasting
// to everyone connected to the server.
// ============================================================
import { Server } from "socket.io";

let io;
const onlineUsers = new Map(); // userId -> socketId

export const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    // Frontend emits "register" right after login with the logged-in user's id
    socket.on("register", (userId) => {
      onlineUsers.set(userId, socket.id);
    });

    socket.on("disconnect", () => {
      for (const [userId, sockId] of onlineUsers.entries()) {
        if (sockId === socket.id) onlineUsers.delete(userId);
      }
    });
  });

  return io;
};

// Called from controllers whenever a complaint/lost-item status changes.
export const sendNotification = (userId, payload) => {
  const socketId = onlineUsers.get(userId.toString());
  if (io && socketId) {
    io.to(socketId).emit("notification", payload);
  }
};
