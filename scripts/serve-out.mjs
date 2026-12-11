// Serve the static export in out/ for a local preview: node scripts/serve-out.mjs [port]
// Honours NEXT_PUBLIC_BASE_PATH so a Pages-style build can be checked at /<repo>/.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("out");
const port = Number(process.argv[2] ?? 3000);
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".ico": "image/x-icon", ".txt": "text/plain" };

http
  .createServer((req, res) => {
    let url = decodeURIComponent((req.url ?? "/").split("?")[0]);
    if (base && url.startsWith(base)) url = url.slice(base.length) || "/";
    let file = path.join(root, url);
    if (!file.startsWith(root)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) file = path.join(root, "404.html");
    const ok = fs.existsSync(file);
    res.writeHead(ok ? (file.endsWith("404.html") ? 404 : 200) : 404, {
      "content-type": types[path.extname(file)] ?? "application/octet-stream",
      "access-control-allow-origin": "*",
    });
    if (ok) fs.createReadStream(file).pipe(res);
    else res.end("not found");
  })
  .listen(port, () => console.log(`out/ on http://localhost:${port}${base}/`));
