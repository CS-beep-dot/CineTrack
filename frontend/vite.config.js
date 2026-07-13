import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// In dev, /api requests are proxied to the backend so the frontend can call
// relative paths like fetch("/api/watchlist") without hardcoding a host.
//
// Defaults to the local backend (npm run dev in ../backend, port 4000).
// To point at a deployed backend instead (e.g. Render), set:
//   VITE_API_PROXY_TARGET=https://your-backend.onrender.com
const apiProxyTarget = process.env.VITE_API_PROXY_TARGET || "http://localhost:4000";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: apiProxyTarget,
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
