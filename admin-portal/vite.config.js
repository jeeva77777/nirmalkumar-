import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  cacheDir: path.resolve(__dirname, "../node_modules/.vite-admin"),
  root: __dirname,
  publicDir: path.resolve(__dirname, "../public"),
  server: {
    port: 5174,
    strictPort: true,
    host: "0.0.0.0",
    watch: {
      ignored: ["**/*.mp4"]
    },
    proxy: {
      "/api": {
        target: "http://127.0.0.1:5000",
        changeOrigin: true
      }
    }
  }
});

