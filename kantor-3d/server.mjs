// Kantor 3D — server dev tanpa dependensi.
// Melayani folder public/ + dua API kecil:
//   GET /api/status   -> isi kantor-3d/public/status.json
//   GET /api/laporan  -> daftar file laporan/*.md (terbaru dulu) + cuplikan
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, "public");
const LAPORAN_DIR = path.join(__dirname, "..", "laporan");
const PORT = Number(process.env.PORT || 5173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};

function send(res, code, body, type = "text/plain; charset=utf-8") {
  res.writeHead(code, { "content-type": type });
  res.end(body);
}

function apiStatus(_req, res) {
  try {
    const raw = fs.readFileSync(path.join(PUBLIC_DIR, "status.json"), "utf-8");
    send(res, 200, raw, MIME[".json"]);
  } catch {
    send(res, 200, JSON.stringify({ updated_at: null, agents: {} }), MIME[".json"]);
  }
}

function apiLaporan(_req, res) {
  let items = [];
  try {
    const files = fs
      .readdirSync(LAPORAN_DIR)
      .filter((f) => f.endsWith(".md"))
      .map((f) => {
        const full = path.join(LAPORAN_DIR, f);
        const stat = fs.statSync(full);
        const text = fs.readFileSync(full, "utf-8");
        return {
          name: f,
          mtime: stat.mtime.toISOString(),
          preview: text.replace(/\s+/g, " ").slice(0, 280),
        };
      })
      .sort((a, b) => (a.mtime < b.mtime ? 1 : -1));
    items = files;
  } catch {
    items = [];
  }
  send(res, 200, JSON.stringify(items), MIME[".json"]);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  if (url.pathname === "/api/status") return apiStatus(req, res);
  if (url.pathname === "/api/laporan") return apiLaporan(req, res);

  let filePath = path.join(
    PUBLIC_DIR,
    url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname)
  );
  if (!filePath.startsWith(PUBLIC_DIR)) return send(res, 403, "Forbidden");
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(PUBLIC_DIR, "index.html");
  }
  const ext = path.extname(filePath).toLowerCase();
  send(res, 200, fs.readFileSync(filePath), MIME[ext] || "application/octet-stream");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Kantor 3D jalan di http://localhost:${PORT}`);
  console.log("Tekan Ctrl+C untuk berhenti.");
});
