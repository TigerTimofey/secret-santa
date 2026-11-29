// Local server: static files from public/ + functions from api/ (like Vercel).
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.PORT) || 3000;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  res.status = (c) => ((res.statusCode = c), res);
  res.json = (d) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(d)); };

  if (url.pathname.startsWith('/api/')) {
    const name = url.pathname.slice(5).replace(/[^a-z-]/g, '');
    let body = '';
    for await (const chunk of req) body += chunk;
    try { req.body = body ? JSON.parse(body) : {}; } catch { req.body = {}; }
    try {
      const mod = await import(`./api/${name}.js`);
      return mod.default(req, res);
    } catch { return res.status(404).json({ error: 'Not found' }); }
  }

  let p = url.pathname === '/' ? '/index.html' : url.pathname;
  if (!path.extname(p)) p += '.html';
  try {
    const file = await readFile(path.join('public', path.normalize(p)));
    res.setHeader('Content-Type', TYPES[path.extname(p)] || 'application/octet-stream');
    res.end(file);
  } catch { res.statusCode = 404; res.end('Not found'); }
}).listen(PORT, () => console.log(`🎄 http://localhost:${PORT}  (admin: /admin, local password: santa)`));
