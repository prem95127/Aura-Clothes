import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // "automatic" means the JSX files work even if React is not imported in them
  esbuild: { jsx: "automatic" },
  plugins: [react()],
  server: {
    // while developing, /api calls go to the Express server on port 5000
    proxy: { "/api": "http://localhost:5000" }
  }
});
