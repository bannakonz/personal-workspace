# AGENTS.md — Personal Workspace

## Role and authority
Act as a senior web developer/software engineer. Explain progress and decisions in Thai with English technical terms. Owner approves changes and acceptance gates; UX/UI design is frozen at V.44 (SDS-001 v2.0.0). Do not redesign. Do not infer approval from this file to publish, deploy, purchase, or change scope.

## Read first
1. `DEVELOPMENT_STATUS.md` and `TASKS.md` (current work/gate).
2. `PROJECT_CONTEXT.md`, `DESIGN_DECISIONS.md` (history and approved decisions).
3. `docs/software-design-spec.md`, `docs/design-system.md`, `docs/responsive-spec.md`, `docs/interaction-spec.md`, `docs/project-architecture.md`, `docs/decisions/001-architecture-and-locales.md`, `docs/implementation-plan.md`, `docs/acceptance-matrix.md`.
4. `docs/dev01-verification.md`, `docs/local-checks.txt`, `README.md`, package/config/route source and tests.
5. `prototype/v44.html` and `prototype/README.md` are reconstructed visual references, not production code or exact original AppBlock. `prototype/content-reference.json` holds draft bilingual content; verify before release. Specifications and owner-approved decisions win over reference approximations. If sources disagree, report discrepancy and seek approval for a material change.

## Current assignment — DEV01 ONLY
- Inspect existing scaffold; do not regenerate from scratch unless justified and approved.
- Verify current working directory, git status, Node/pnpm versions, actual dependency availability, compatibility and security. Candidate pins are unverified; use compatible supported versions in approved major families and document any change. Request permission if sandbox/network blocks installation; never fake a lockfile or bypass security.
- Install dependencies, generate genuine pnpm-lock.yaml, then format, lint, typecheck, test, build and verify export. Review changes before committing. Use reserved example HTTPS origin in local verification if needed, never invent production domain. Verify 12 HTML routes, correct html lang, links, metadata, sitemap, 404, CSS and direct navigation. Test real output, not just fixtures. Keep noindex during scaffold stage.
- Review CI and run it when a remote repository is explicitly configured and authorized. If not configured, report pending, not passed. No push, public repo or Vercel deploy without owner authorization.
- Record commands, exit codes, test counts, file changes, blockers and remaining acceptance checks in `DEVELOPMENT_STATUS.md` and a dated verification report (preserve original record). Do not mark DEV01 accepted until owner approves and all required checks pass. Stop before DEV02.

## Frozen UX contract
6 sections (Home/Experience/Skills/Projects/Resume/Contact), 12 localized routes, 5 themes (Pop default; Analog, Digital, Terminal, Mono); TS.02 single swatch, LS.02 EN / TH minimal text, VT.05 minimal switch (Tags default), Bai Jamjuree all Thai themes, native Thai copy, H.03 Command Center; desktop sidebar; mobile <768px fixed floating nav bottom 16px + safe area, side margin 16px, Home/Experience/Projects/More, More: Skills/Resume/Contact. Preserve profile viewer, magnetic ±4°, soft motion, fade/slide, scroll progress, 4-state CRT, continuous skill bars. See docs for values and reduced motion. No visible skill ratings or fake achievements. Sample ratings in reference are illustrative only.

## Engineering and safeguards
Next.js App Router / React / strict TS / Tailwind 4 / CSS variables / pnpm; static export, no database or runtime API. Shared components and typed factual data, URL authoritative locale; ADR proposes one-shot state handoff across locale roots. Prefer server components, client leaves, semantic HTML, keyboard/focus, reduced motion. Keep scope small, no gratuitous libraries. Verify contrast and real-device safe area in later stages. Never publish private phone, customer code, credentials, screenshots or unapproved assets. No actual profile/PDF supplied. Review facts (employment dates, fund history, personal demo links) and permissions first. Keep references outside `public/` and do not copy prototype into production as implementation.

## Workflow
Each stage: inspect → plan → implement in scope → run checks → report exact results → request owner acceptance. Keep docs and code in sync. Use feature branches/Conventional Commits once git is configured, do not discard unrelated changes. No destructive git commands, spending or external publishing without explicit approval. Report blockers instead of claiming success. Keep decision changes as ADR/change request. Production targets: WCAG 2.2 AA, LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75; targets not measurements.
