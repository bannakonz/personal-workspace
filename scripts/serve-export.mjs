import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
};

export function createExportServer(directory = 'out') {
  const root = resolve(directory);
  return createServer(async (req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const path = resolve(root, `.${pathname}`);
      if (path !== root && !path.startsWith(root + sep)) {
        res.writeHead(400).end('Invalid path');
        return;
      }
      const candidates =
        pathname === '/'
          ? [resolve(root, 'index.html')]
          : [path, `${path}.html`, resolve(path, 'index.html')];
      let file;
      for (const candidate of candidates) {
        if (candidate !== root && !candidate.startsWith(root + sep)) continue;
        if (
          await stat(candidate)
            .then((s) => s.isFile())
            .catch(() => false)
        ) {
          file = candidate;
          break;
        }
      }
      const status = file ? 200 : 404;
      file ??= resolve(root, '404.html');
      const data = await readFile(file);
      res.writeHead(status, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch {
      res.writeHead(500).end('Unable to serve static export. Run pnpm build first.');
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT ?? 3000);
  createExportServer().listen(port, '127.0.0.1', () => {
    console.log(`Static export: http://127.0.0.1:${port}`);
  });
}
