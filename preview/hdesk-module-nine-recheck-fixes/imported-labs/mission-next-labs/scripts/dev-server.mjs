// Standalone dev server for the imported labs (npm run dev), added 2026-12-09.
// Serves this folder at http://127.0.0.1:5173, like `python3 -m http.server` did,
// plus /vendor/* from portal/vendor. The page loads React, Babel and Motion from
// ../../vendor/; from this folder's root the browser resolves that to /vendor/.
// Nothing else from the portal is served. Local only; no caching.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const labsRoot = path.resolve(here, '..');
const vendorRoot = path.resolve(labsRoot, '../../vendor');
const port = Number(process.env.PORT || 5173);
const host = '127.0.0.1';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.jsx': 'text/babel; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8',
};

// Resolve a URL path inside one root; null if it would leave that root.
function inside(root, urlPath) {
  const file = path.resolve(root, '.' + urlPath);
  return file === root || file.startsWith(root + path.sep) ? file : null;
}

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, `http://${host}`).pathname); } catch { res.writeHead(400).end(); return; }
  let file = urlPath.startsWith('/vendor/') ? inside(vendorRoot, urlPath.slice('/vendor'.length)) : inside(labsRoot, urlPath);
  if (file && fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}).listen(port, host, () => console.log(`Imported labs: http://${host}:${port}/#/tracks`));
