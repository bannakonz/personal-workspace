# DEV01 — Verification record

Baseline V.44 / SDS-001 v2.0.0 | 2026-11-29

Status: **Scaffold delivered; DEV01 not accepted.**

## Authoring environment

Node 22.16.0 and npm 10.9.2 available. pnpm not installed. Attempted direct npm registry connection, proxy-mode connection and Corepack resolution; DNS failed (`EAI_AGAIN` / could not resolve registry.npmjs.org). Cannot install dependencies, resolve exact transitive versions, generate a genuine pnpm lockfile, execute ESLint/Prettier/Next.js typegen/build, or run the export smoke test against actual Next output. No claim of a working Next.js build or CI pass. See local-checks.txt for dependency-free checks that were actually run.

## Decisions / deviations

- Candidate versions: Next.js and eslint-config-next 16.4.6, React and React DOM 19.3.1, Tailwind 4.3.3, TypeScript 5.9.3, ESLint 9.39.4, Prettier 3.10.1, pnpm 10.34.6. Node 22 current supported patch selected; actual compatibility/availability and advisories pending install. Type definitions/PostCSS use ranges until the real lockfile is generated. No fake lockfile.
- Two locale root layouts, explicit static pages, URL authoritative. Neutral route stubs, not frozen design or full content. No fonts/assets, design tokens, theme state, motion, shell or locale handoff implemented in DEV01.
- `global-not-found.tsx` plus experimental.globalNotFound chosen for multiple root layouts; actual export behavior unverified. If unsupported, evaluate built-in static 404 rather than patch output after build.
- No SITE_URL default; canonical/hreflang omitted and sitemap empty without an approved HTTPS origin. All scaffold pages remain noindex; robots disallows crawling. CI reserved example URL exercises metadata only. Update production indexing policy explicitly in DEV08.
- Static HTTP test server is local verification tooling, not a production backend. It serves `out/`, supports extensionless paths, and returns 404 for missing pages. Real Vercel path resolution and status must be smoke-tested separately.
- Initial tests use dependency-free Node test runner; Vitest/RTL/Playwright planned later. CI action versions are major tags, not immutable SHAs yet. No remote repo, deploy, domain, or paid service action taken.

## Acceptance

| Gate | Status |
|---|---|
| Source scaffold, strict TS config, Tailwind/PostCSS, lint/format configs, CI workflow | Authored |
| 12 route source stubs, language counterparts | Authored; pure route tests only |
| Dependency installation and real lockfile | Blocked |
| Prettier, ESLint, Next typegen/tsc | Not run |
| Next static build and generated 12 HTML pages | Not run |
| HTML lang, links, canonical/hreflang, CSS and 404 against generated output | Not run |
| Browser navigation and history, actual hydration | Not run |
| GitHub Actions + Vercel Preview | Not run / not connected |

## References

- https://nextjs.org/docs/app/guides/static-exports
- https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
- https://nextjs.org/docs/app/api-reference/file-conventions/not-found
- https://nextjs.org/docs/app/api-reference/config/eslint
- https://tailwindcss.com/docs/installation/framework-guides/nextjs
- https://github.com/vercel/next.js/releases

Frozen documentation copied unchanged; this record supersedes only its implementation-status statements. Complete DEV01 checks before DEV02.
