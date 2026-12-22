// Serves the built site the way GitHub Pages does: under /Portfolio/, with 404.html for missing pages.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { createGzip } from "node:zlib";

const BASE = "/Portfolio";
const ROOT = join(import.meta.dirname, "../out");
const PORT = Number(process.env.PORT ?? 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};
const COMPRESSED = new Set([".html", ".css", ".js", ".json", ".txt", ".xml", ".svg"]);

createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  if (pathname === "/" || pathname === BASE) {
    response.writeHead(302, { location: `${BASE}/` }).end();
    return;
  }

  let file = "";
  try {
    if (pathname.startsWith(`${BASE}/`)) file = join(ROOT, normalize(decodeURIComponent(pathname.slice(BASE.length))));
  } catch {
    // A malformed address such as /Portfolio/%E0 shows the 404 page.
  }
  if (file && existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");

  const found = file.startsWith(ROOT) && existsSync(file);
  if (!found) file = join(ROOT, "404.html");

  const type = extname(file);
  const headers = { "content-type": TYPES[type] ?? "application/octet-stream", "cache-control": type === ".html" ? "no-cache" : "max-age=600" };
  if (COMPRESSED.has(type) && request.headers["accept-encoding"]?.includes("gzip")) {
    response.writeHead(found ? 200 : 404, { ...headers, "content-encoding": "gzip" });
    createReadStream(file).pipe(createGzip()).pipe(response);
  } else {
    response.writeHead(found ? 200 : 404, headers);
    createReadStream(file).pipe(response);
  }
}).listen(PORT, () => console.log(`Preview: http://localhost:${PORT}${BASE}/`));
