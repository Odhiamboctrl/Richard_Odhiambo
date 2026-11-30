// Zero-dependency static server for `out/` that mimics GitHub Pages:
// serves the export under NEXT_PUBLIC_BASE_PATH, resolves `dir/` to `dir/index.html`,
// redirects `dir` to `dir/`, falls back to `404.html` with status 404, gzips text and caches 10 min.
// Usage: node scripts/serve-out.mjs [port]
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { createGzip } from "node:zlib";

const ROOT = resolve("out");
const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const PORT = Number(process.argv[2] || process.env.PORT || 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

async function fileAt(path) {
  try {
    const s = await stat(path);
    return s.isFile() ? path : null;
  } catch {
    return null;
  }
}

// Like GitHub Pages: gzip text responses and cache for 10 minutes.
const COMPRESSIBLE = /^(text\/|application\/(json|xml)|image\/svg)/;

function send(res, status, path) {
  const type = TYPES[extname(path)] || "application/octet-stream";
  const gzip = COMPRESSIBLE.test(type) && /\bgzip\b/.test(res.req.headers["accept-encoding"] || "");
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "max-age=600",
    Vary: "Accept-Encoding",
    ...(gzip ? { "Content-Encoding": "gzip" } : {}),
  });
  const stream = createReadStream(path);
  (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
}

createServer((req, res) => {
  handle(req, res).catch(() => {
    if (!res.headersSent) res.writeHead(400);
    res.end();
  });
}).listen(PORT, () => {
  console.log(`Serving ${ROOT} at http://localhost:${PORT}${BASE}/`);
});

async function handle(req, res) {
  const url = new URL(req.url, "http://localhost");
  let pathname = decodeURIComponent(url.pathname); // throws on malformed input -> 400

  if (BASE && !(pathname === BASE || pathname.startsWith(`${BASE}/`))) {
    const notFound = join(ROOT, "404.html");
    return (await fileAt(notFound)) ? send(res, 404, notFound) : res.writeHead(404).end();
  }
  pathname = pathname.slice(BASE.length) || "/";

  const target = normalize(join(ROOT, pathname));
  if (target !== ROOT && !target.startsWith(ROOT + sep)) return res.writeHead(403).end();

  const direct = pathname.endsWith("/") ? null : await fileAt(target);
  if (direct) return send(res, 200, direct);

  const index = await fileAt(join(target, "index.html"));
  if (index) {
    if (!pathname.endsWith("/")) {
      res.writeHead(301, { Location: `${BASE}${encodeURI(pathname)}/${url.search}` });
      return res.end();
    }
    return send(res, 200, index);
  }

  const notFound = join(ROOT, "404.html");
  return (await fileAt(notFound)) ? send(res, 404, notFound) : res.writeHead(404).end();
}
