import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { routes, alternateRoute } from '../src/lib/routes.ts';
import { createExportServer } from './serve-export.mjs';

// Fail if build output is missing: never test source stubs as a substitute for generated HTML.
await readFile('out/index.html');
await readFile('out/404.html');
const server = createExportServer();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const base = `http://127.0.0.1:${server.address().port}`;
const site = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))?.[1];
try {
  for (const { locale, section, path } of routes) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const title = html.match(/<title>([^<]+) \| Personal Workspace<\/title>/)?.[1];
    assert.ok(title && html.includes('<h1'), `${path}: page title and main heading`);
    const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
    assert.equal(attr(htmlTag, 'lang'), locale, `${path}: HTML language`);
    assert.ok(html.includes(`data-workspace-route="${path}"`), `${path}: correct page`);
    const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map(([tag]) => tag);
    const alternate = anchors.find((tag) => tag.includes('data-locale-switch'));
    assert.ok(alternate, `${path}: language link exists`);
    assert.equal(
      attr(alternate, 'href'),
      alternateRoute(locale, section),
      `${path}: language link`,
    );
    for (const same of routes.filter((r) => r.locale === locale)) {
      assert.ok(
        anchors.some((tag) => attr(tag, 'href') === same.path),
        `${path}: link ${same.path}`,
      );
    }
    const current = anchors.filter((tag) => attr(tag, 'aria-current') === 'page');
    assert.ok(
      current.length > 0 && current.every((tag) => attr(tag, 'href') === path),
      `${path}: current page links`,
    );
    assert.equal(attr(current[0], 'href'), path);
    const tags = [...html.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(([tag]) => tag);
    assert.ok(
      tags.some(
        (tag) => attr(tag, 'name') === 'robots' && attr(tag, 'content')?.includes('noindex'),
      ),
      `${path}: noindex`,
    );
    if (site) {
      const canonical = tags.find((tag) => attr(tag, 'rel') === 'canonical');
      assert.ok(canonical, `${path}: canonical`);
      assert.equal(new URL(attr(canonical, 'href')).href, new URL(path, site).href);
      for (const lang of ['en', 'th', 'x-default']) {
        const href = routes.find(
          (r) => r.section === section && r.locale === (lang === 'th' ? 'th' : 'en'),
        ).path;
        assert.ok(
          tags.some(
            (tag) =>
              attr(tag, 'rel') === 'alternate' &&
              attr(tag, 'hreflang') === lang &&
              new URL(attr(tag, 'href')).href === new URL(href, site).href,
          ),
          `${path}: hreflang ${lang}`,
        );
      }
    }
    if (!site) {
      assert.ok(
        !tags.some((tag) => ['canonical', 'alternate'].includes(attr(tag, 'rel'))),
        `${path}: origin-dependent links omitted`,
      );
    }
    // Ensure at least one compiled stylesheet is linked and served.
    const css = tags.find((tag) => attr(tag, 'rel') === 'stylesheet');
    assert.ok(css, `${path}: compiled stylesheet`);
    assert.equal((await fetch(new URL(attr(css, 'href'), base))).status, 200);
    console.log(`PASS ${path} — lang=${locale}, navigation, assets, metadata`);
  }
  for (const path of ['/missing-dev01', '/th/missing-dev01']) {
    const response = await fetch(base + path);
    assert.equal(response.status, 404, path);
    assert.ok((await response.text()).includes('404'));
    console.log(`PASS ${path} — HTTP 404`);
  }
  const robots = await fetch(base + '/robots.txt');
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Disallow:\s*\//i);
  const sitemap = await fetch(base + '/sitemap.xml');
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  assert.equal((xml.match(/<loc>/g) ?? []).length, site ? 12 : 0);
  if (site)
    for (const { path } of routes)
      assert.ok(xml.includes(`<loc>${new URL(path, site).href}</loc>`));
  console.log('PASS robots and sitemap; static HTTP smoke check complete.');
} finally {
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
}
