// ============================================================
// api/axios.js
// A single pre-configured axios instance used by the ENTIRE app
// instead of importing axios directly everywhere. Two things it
// does automatically:
//   1. Prefixes every request with the backend base URL
//   2. Attaches the JWT token (from localStorage) to every
//      outgoing request's Authorization header, if one exists
// ============================================================
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("ccr_user"));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default api;
