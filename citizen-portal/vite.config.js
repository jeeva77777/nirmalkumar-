import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_MIME_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml"
};

const mp4StreamingPlugin = {
  name: "serve-public-mp4",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const urlPath = req.url ? req.url.split("?")[0] : "";
      const ext = path.extname(urlPath).toLowerCase();
      if (urlPath.endsWith(".mp4")) {
        const filePath = path.resolve(__dirname, "../public", urlPath.replace(/^\//, ""));
        if (fs.existsSync(filePath)) {
          const stat = fs.statSync(filePath);
          const range = req.headers.range;
          if (range) {
            const parts = range.replace(/bytes=/, "").split("-");
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
            const chunksize = end - start + 1;
            const file = fs.createReadStream(filePath, { start, end });
            res.writeHead(206, {
              "Content-Range": `bytes ${start}-${end}/${stat.size}`,
              "Accept-Ranges": "bytes",
              "Content-Length": chunksize,
              "Content-Type": "video/mp4"
            });
            file.pipe(res);
            return;
          } else {
            res.writeHead(200, {
              "Content-Length": stat.size,
              "Content-Type": "video/mp4",
              "Accept-Ranges": "bytes"
            });
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }
      } else if (PUBLIC_MIME_TYPES[ext]) {
        const publicRoot = path.resolve(__dirname, "../public");
        const filePath = path.resolve(publicRoot, urlPath.replace(/^\/+/, ""));
        if (filePath.startsWith(publicRoot + path.sep) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const stat = fs.statSync(filePath);
          res.writeHead(200, {
            "Content-Length": stat.size,
            "Content-Type": PUBLIC_MIME_TYPES[ext],
            "Cache-Control": "no-cache"
          });
          fs.createReadStream(filePath).pipe(res);
          return;
        }
      }
      next();
    });
  }
};

export default defineConfig({
  plugins: [react(), mp4StreamingPlugin],
  cacheDir: path.resolve(__dirname, "../node_modules/.vite-citizen"),
  root: __dirname,
  publicDir: path.resolve(__dirname, "../public"),
  server: {
    port: 5173,
    strictPort: true,
    host: "0.0.0.0",
    watch: {
      ignored: ["**/*.mp4", "**/public/**"]
    },
    proxy: {
      "/api": {
        target: "http://127.0.0.1:5000",
        changeOrigin: true
      }
    }
  }
});

