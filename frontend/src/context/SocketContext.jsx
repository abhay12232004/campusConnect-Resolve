// ============================================================
// context/SocketContext.jsx
// Opens ONE Socket.io connection for the whole app (not one per
// component) and re-registers it with the backend whenever the
// logged-in user changes. Exposes the live `notifications` array
// so any component (e.g. Navbar bell icon) can display them.
// ============================================================
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "./AuthContext.jsx";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { user } = useAuth();
  const socketRef = useRef(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    socketRef.current = io("http://localhost:5000");

    socketRef.current.on("connect", () => {
      if (user?._id) socketRef.current.emit("register", user._id);
    });

    socketRef.current.on("notification", (payload) => {
      setNotifications((prev) => [payload, ...prev].slice(0, 20));
    });

    return () => socketRef.current.disconnect();
  }, [user?._id]);

  return (
    <SocketContext.Provider value={{ notifications, setNotifications }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);
