# DEV-001 — Implementation Plan

V.44 | v2.0.0 | Stage 09 planning complete, coding not started

## 1. Milestones

| Phase | Scope / deliverables | Exit criteria | Depends on |
|---|---|---|---|
| DEV01 Initialize | private personal GitHub repo, Next App Router/TS/pnpm, exact pins, ESLint/Prettier, CI, static locale-root spike | reproducible build, 12 route stubs and lang/404 verified, ADR reviewed | Design freeze |
| DEV02 Design tokens & themes | five CSS themes, font loaders, semantic tokens, UI primitives, TS.02, storage bootstrap | theme contrast baseline, no flash, storage fallback and keyboard tests | 01 |
| DEV03 Workspace shell | header, sidebar, titlebar, breadcrumb, status, responsive grid, MN.03.1 + More | all widths, fixed real viewport nav, focus + safe-area padding | 02 |
| DEV04 Home & motion | hero bento, profile viewer, magnetic tilt, CRT, progress, soft transitions | Home responsive + all interactions/reduced motion | 03 |
| DEV05 Content features | typed facts, en/th native content, 5 employers, 8 projects, Skills Tags/Meter, Resume, Contact | data parity, full content, owner content/asset review | 02–04 |
| DEV06 Routing & integration | LS.02, URL routing, handoff, history, scroll/focus, metadata, PDF when approved | state retention, 12 pages, deep links, SEO static inspection | 01,03,05 |
| DEV07 Quality | unit, component, E2E, visual regression, accessibility, performance, real devices | QA-001 evidence; resolve release blockers | 06 |
| DEV08 Release | preview review, production deploy, docs, optional custom domain | user sign-off, green CI, HTTPS, smoke tests, rollback target | 07 |

Each phase is one or more small PRs. Prioritize content/navigation over decoration. Indicative effort can be estimated after DEV01; no delivery time promise or asynchronous work. Documentation only now. No live deploy without authorization.

## 2. GitHub workflow

Proposed repo `personal-workspace` under owner's personal account (not organization for Hobby constraints), private first. `main` production branch, `feat/*`, `fix/*`, `docs/*` branches, small PRs; Conventional Commits e.g. `feat(navigation): add floating mobile dock`. Design changes reference ID and change request. Use branch protection if available, require passing CI; solo developer self-review + owner approval as appropriate. No secrets, node_modules, .next, out, personal source resume or unapproved assets in Git. Commit pnpm lockfile, tool versions (`packageManager`, Node engine/.nvmrc), README and docs. PR description: goal, design/FR IDs, screenshots at widths/themes/locales, tests and risks. CI install frozen lockfile, format check, lint, typecheck, unit/component tests, static build, E2E against served export. Visual snapshots approved by owner; no auto-accept. GitHub Actions permissions minimal read-only, pin approved action versions. Build artifacts test-only, no personal secrets.

## 3. Vercel delivery plan

Connect authorized GitHub repository to Vercel when user requests deployment, select production `main`. Configure build `pnpm build`, lockfile/Node version consistent, static export output `out/` confirmed by preview; Next framework preset, override only if necessary. Verify each PR gets preview and production deploy from main (or explicitly promote reviewed deployment if configured). Vercel Hobby only for eligible personal/noncommercial use; review terms/limits before selecting plan, no guarantee free forever. Do not activate paid plan without permission. Preview URL may be public depending on settings: avoid unapproved data and check indexing controls. No environment secrets needed; public base URL build config only. No analytics by default. Build and validate temporary `.vercel.app` first. Optional .com after owner chooses available domain and price; registrar/DNS not purchased, use exact DNS records from Vercel, TLS and canonical host redirects verified, update sitemap/canonical, preserve existing DNS. Smoke test all 12 routes/404/assets, locale/theme persistence, contact links, mobile safe area, production indexing. Record deployment ID/commit, rollback to last known-good deployment if regressions. Document and re-run checks after rollback.

References: https://vercel.com/docs/git ; https://vercel.com/docs/plans/hobby ; https://vercel.com/legal/terms ; https://nextjs.org/docs/app/guides/static-exports

## 4. Quality strategy

- Unit: theme/locale allowlist and fallback, route map, data schema and parity, level validation, scroll progress clamping, locale handoff TTL/invalid/consume-once.
- Component: swatch radio keyboard, LS.02 states, switch semantics, meter reveal lifecycle/reduced motion, CRT cycle, dialog focus, More close and active, no hidden focusables, profile/download availability.
- Integration/E2E: 12 direct paths + links, browser history, same-page language switch, theme persistence after reload, storage blocked, CRT and skills retain across route/locale, no duplicate nav, fixed nav last content visibility, viewport resizing, rapid state changes, external link targets, no hydration errors. Test against static server, not dev server alone.
- Visual baseline: 5 themes × 2 locales × 6 sections × 3 representative widths (390/834/1440) = 180 primary snapshot combinations. Add targeted open menus, meter, photo modal, 320px/767/768/1023/1024 boundary, zoom, reduced motion. Use deterministic fixture data only in tests, disable animation in snapshots, review meaningful diffs.
- Accessibility: axe automated + manual keyboard, VoiceOver and NVDA, contrast all states, Thai text/font, 200% zoom, focus not obscured by floating nav, correct landmarks/lang/links/aria. Automated pass does not prove WCAG conformance.
- Performance: Lighthouse on representative pages and mobile, record build sizes, font/image loading and CLS; Web Vitals field p75 only once real consented/available data exists. Lab goals not measured yet. Manual Safari iOS, Android Chrome, desktop Chrome/Firefox/Edge/Safari. Test safe-area/landscape/dynamic chrome/keyboard.

## 5. Release checklist (all pending)

- [ ] DEV01 exact versions locked; static export 12 routes + 404 valid, no build/type/lint errors.
- [ ] Approved bilingual copy and actual employment dates, total experience, project contributions; confidentiality/privacy review; no unapproved phone or assets.
- [ ] Profile photo supplied/approved or explicit omit; PDF supplied/approved or replace fake download label/omit; skill levels approved or owner-approved fallback; source/demo verified.
- [ ] Theme persistence and first paint, localStorage unavailable fallback, all token contrasts; font glyphs and license notices.
- [ ] All navigation states, 12 routes, history, locale handoff, no duplicated focusables; mobile safe area and last content reachable.
- [ ] All interactions including reduced motion and rapid changes; screen reader and keyboard; responsive screenshots approved.
- [ ] Performance lab evidence and accessibility report (known limitations recorded); no critical defects, no secrets in public output.
- [ ] Vercel preview reviewed, HTTPS and indexing/canonicals correct, owner approves release; rollback documented.
- [ ] Optional domain approved separately; DNS and TLS verified if added.

## 6. Risk register

| Risk | Mitigation / owner |
|---|---|
| Cross-root document load or storage denied | ADR spike + handoff, graceful fallback, owner review if seamless required |
| iOS fixed nav/keyboard/safe area overlap | real-device testing, measured clearance, no transformed ancestor |
| Text invisible in Analog/Pop or weak focus | token contrast audit + regression screenshots |
| Thai font fails or shifts layout | licensed local fonts, fallbacks, glyph/CLS check |
| Unverified skill claims/client details | content gate; no sample scores live, privacy review |
| Missing profile/PDF | explicit placeholder in preview only; owner-approved omission before release |
| Preview/demo external links unavailable | verify, omit unavailable links, no fake success |
| Vercel plan eligibility or costs | personal plan terms review, no paid activation without consent |
| Scope creep | V.44 baseline, change request / ADR log |

## 7. Definition of Done

Feature done = matches approved ID and FR, both locales and all themes, relevant widths, semantic controls and reduced motion, unit/component/E2E as needed, reviewed screenshot, CI green, no secret/public data issue, docs updated. Release done only after all applicable QA-001 checks have evidence and owner accepts remaining noncritical limitations. No test result assumed from prototype.
