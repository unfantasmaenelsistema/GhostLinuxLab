// Servidor de prueba: sirve desktop/_src/web/.output/public bajo un prefijo de subcarpeta, con Range y las
// mismas cabeceras que desktop/htaccess.txt pone en el hosting. node desktop/serve-test.mjs [puerto] [prefijo]
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "_src/web/.output/public");
const port = Number(process.argv[2] || 8103);
const prefix = process.argv[3] || "/11_Recursos/Cursos/GhostLinux/lab/";
const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".wasm": "application/wasm", ".png": "image/png", ".json": "application/json", ".webmanifest": "application/manifest+json", ".md": "text/markdown", ".txt": "text/plain", ".erofs": "application/octet-stream" };
http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (!u.startsWith(prefix)) { res.writeHead(404); return res.end("fuera del prefijo"); }
  let rel = u.slice(prefix.length) || "index.html"; if (rel.endsWith("/")) rel += "index.html";
  const f = path.join(root, rel);
  if (!f.startsWith(root) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404); return res.end("no existe"); }
  const size = fs.statSync(f).size, ext = path.extname(f);
  const h = { "Content-Type": types[ext] || "application/octet-stream", "Accept-Ranges": "bytes", "Cross-Origin-Opener-Policy": "same-origin", "Cross-Origin-Embedder-Policy": "require-corp", "Cross-Origin-Resource-Policy": "same-origin", "Cache-Control": ext === ".html" ? "no-cache" : "no-cache" };
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || "");
  if (m) { const s = m[1] === "" ? size - Number(m[2]) : Number(m[1]); const e = m[1] !== "" && m[2] !== "" ? Math.min(Number(m[2]), size - 1) : size - 1;
    res.writeHead(206, { ...h, "Content-Range": `bytes ${s}-${e}/${size}`, "Content-Length": e - s + 1 }); fs.createReadStream(f, { start: s, end: e }).pipe(res); }
  else { res.writeHead(200, { ...h, "Content-Length": size }); fs.createReadStream(f).pipe(res); }
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}${prefix}`));
