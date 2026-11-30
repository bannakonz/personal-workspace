import assert from 'node:assert/strict';
import test from 'node:test';
import { alternateRoute, parseRoute, routeFor, routes, sections } from '../../src/lib/routes.ts';

test('exactly 12 unique canonical paths', () => {
  assert.equal(routes.length, 12);
  assert.equal(new Set(routes.map(({ path }) => path)).size, 12);
});

test('English and Thai homes have no extra segment', () => {
  assert.equal(routeFor('en', 'home'), '/');
  assert.equal(routeFor('th', 'home'), '/th');
});

for (const section of sections) {
  test(`alternate language round trip: ${section}`, () => {
    const thaiPath = alternateRoute('en', section);
    assert.deepEqual(parseRoute(thaiPath), { locale: 'th', section, path: thaiPath });
    assert.equal(alternateRoute('th', section), routeFor('en', section));
  });
}

test('unknown paths are not reinterpreted as valid locales', () => {
  for (const path of ['/en', '/fr', '/th/missing', '/thailand', '/missing']) {
    assert.equal(parseRoute(path), null);
  }
});

test('optional trailing slash normalization', () => {
  assert.equal(parseRoute('/th/skills/')?.section, 'skills');
});
