// ============================================================
// vite.config.js
// Standard Vite + React setup. "server.port" fixes the dev
// server to 5173 so it matches CLIENT_URL in the backend's .env
// ============================================================
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
