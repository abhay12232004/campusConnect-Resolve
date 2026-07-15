// ============================================================
// main.jsx
// The actual entry point Vite loads first (see index.html's
// <script src="/src/main.jsx">). Mounts <App /> into #root and
// wraps it with BrowserRouter so react-router-dom works everywhere.
// ============================================================
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
