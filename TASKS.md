# Development tasks and gates

## DEV01 — current / not accepted

- [x] Inspect files, git status and local environment; review candidate version availability and advisories.
- [x] Resolve dependency/config issues in scope; install pnpm dependencies, generate actual lockfile, verify frozen install.
- [x] Run `pnpm format` then `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`.
- [x] Run `pnpm build` then `pnpm verify:export` against actual out/.
- [x] Verify 12 routes, html lang, reciprocal language links, direct URLs, 404, sitemap/metadata using approved/test origin, CSS and history in browser.
- [ ] Review GitHub Actions; run CI once authorized remote exists. Report pending if no remote.
- [x] Record local results in DEVELOPMENT_STATUS.md and the dated verification report.
- [ ] Owner acceptance after CI or explicit CI exception.

## Later — do not start without acceptance

| Stage | Scope / exit                                                                                                            |
| ----- | ----------------------------------------------------------------------------------------------------------------------- |
| DEV02 | Tokens, licensed fonts, primitives, all 5 themes and TS.02 persistence/no flash; contrast checks                        |
| DEV03 | Workspace shell, sidebar, LS.02, responsive MN.03.1 nav, safe-area and focus checks                                     |
| DEV04 | Home H.03, CRT, magnetic bento, photo viewer, reading progress and motion                                               |
| DEV05 | Full content six pages in EN/TH, tags/meter, resume and approved links/assets                                           |
| DEV06 | Real route integration, locale state handoff, SEO and history                                                           |
| DEV07 | Unit/component/E2E, visual matrix 180 combinations, accessibility, real devices and performance                         |
| DEV08 | GitHub CI, Vercel Preview, owner review, approved production deployment, origin/SEO/HTTPS, domain only on authorization |

See docs/implementation-plan.md and docs/acceptance-matrix.md for detailed exit criteria. No fake pass. No production side effects until approved.
