import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Actions sets BASE_PATH to the repository name.
// For a user site named username.github.io, the base path should be "/".
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || "/"
});