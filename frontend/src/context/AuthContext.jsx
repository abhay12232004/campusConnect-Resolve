// ============================================================
// context/AuthContext.jsx
// Holds the logged-in user's info (name, role, token) in React
// state AND localStorage (so a page refresh doesn't log you out).
// Any component can read the current user or call login()/logout()
// via the useAuth() hook, instead of passing props everywhere.
// ============================================================
import { createContext, useContext, useState } from "react";
import api from "../api/axios.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("ccr_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("ccr_user", JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("ccr_user", JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("ccr_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook — components call useAuth() instead of useContext(AuthContext) directly
export const useAuth = () => useContext(AuthContext);
