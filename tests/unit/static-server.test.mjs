import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { createExportServer } from '../../scripts/serve-export.mjs';

test('local export server maps extensionless paths and returns HTTP 404', async () => {
  const root = await mkdtemp(join(tmpdir(), 'dev01-fixture-'));
  await mkdir(join(root, 'th'));
  await writeFile(join(root, 'index.html'), 'English');
  await writeFile(join(root, 'th', 'skills.html'), 'Thai skills');
  await writeFile(join(root, '404.html'), '404 fixture');
  await writeFile(join(root, 'style.css'), 'body {}');
  const server = createExportServer(root);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    for (const [path, status, content] of [
      ['/', 200, 'English'],
      ['/th/skills', 200, 'Thai skills'],
      ['/style.css', 200, 'body {}'],
      ['/missing', 404, '404 fixture'],
    ]) {
      const response = await fetch(base + path);
      assert.equal(response.status, status);
      assert.equal(await response.text(), content);
    }
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
    await rm(root, { recursive: true, force: true });
  }
});
