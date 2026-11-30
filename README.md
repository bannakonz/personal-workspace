# Personal Workspace — DEV01

Design baseline: V.44 / SDS-001 v2.0.0. This is the project initialization scaffold, not the final portfolio.

**Local DEV01 checks passed on 2026-11-29. GitHub Actions and owner acceptance are pending.** See [verification results](docs/dev01-2026-11-29.md).

## First run (macOS / Linux)

Use Node 22 (22.16 or newer) and pnpm 10.34.6. The project includes a verified lockfile.

```bash
nvm use 22
corepack pnpm install --frozen-lockfile
SITE_URL=https://personal-workspace.example corepack pnpm check
```

## Run the scaffold

```bash
pnpm dev
```

Open http://localhost:3000 or http://localhost:3000/th. Test all six page links and the alternate-language link from each page. These neutral route stubs intentionally do not implement V.44 visual design, Theme, CRT, or navigation interactions.

## Static build and smoke check

```bash
pnpm build
pnpm verify:export
SITE_URL=https://personal-workspace.example pnpm build
SITE_URL=https://personal-workspace.example pnpm verify:export
pnpm start
```

The second build uses a reserved example domain purely for metadata tests. Do not deploy that output. `pnpm start` serves the generated `out/` on localhost:3000, not `next start`. Stop with Ctrl+C. The smoke check starts its own local static server on an ephemeral port and verifies all 12 paths, HTML lang, locale counterparts, links, active nav, stylesheet delivery, noindex, metadata (if SITE_URL supplied), sitemap and two HTTP 404s. A global bilingual 404 uses the Next.js global-not-found experimental option, which must pass the build/export spike before approval. No real-site HTTP behavior is implied by local checks.

## GitHub

Create a **private** personal repository called `personal-workspace` (or use an existing empty repo). After `pnpm check` passes:

```bash
git init -b main
git add .
git commit -m "chore: initialize portfolio scaffold (DEV01)"
# Replace the URL with the actual private repository.
git remote add origin https://github.com/YOUR_ACCOUNT/personal-workspace.git
git push -u origin main
```

CI (`.github/workflows/ci.yml`) installs frozen dependencies, checks format/lint/types, runs unit tests, builds static output, and verifies it over HTTP. The workflow uses major-version action tags as a bootstrap choice; review and pin action SHAs before production. CI has not been executed. No GitHub repo or remote was created by this package.

## Vercel (later, when authorized)

Connect the private repo to Vercel, select Next.js preset and Node 22, main as production branch. Use `pnpm install --frozen-lockfile` and `pnpm build`; verify static export deployment and all direct routes/404 on Preview. Use actual approved HTTPS origin as SITE_URL when testing canonical metadata. DEV01 is intentionally noindex and disallows robots; do not publish it as the portfolio. Do not purchase a domain or activate paid services during initialization.

## Routing

English: `/`, `/experience`, `/skills`, `/projects`, `/resume`, `/contact`.

Thai: `/th`, `/th/experience`, `/th/skills`, `/th/projects`, `/th/resume`, `/th/contact`.

URL determines locale; cross-root navigation may reload the document. Full locale state handoff is DEV06. See [ADR-001](docs/decisions/001-architecture-and-locales.md).

## Exit gate

See [DEV01 verification](docs/dev01-verification.md), [SDS](docs/software-design-spec.md), [Design system](docs/design-system.md), [Responsive specification](docs/responsive-spec.md), [Interactions](docs/interaction-spec.md), [Architecture](docs/project-architecture.md), [Implementation plan](docs/implementation-plan.md), and [QA matrix](docs/acceptance-matrix.md). DEV02 starts only after actual install, formatting, type/lint/build, static route checks and CI are green or the owner approves an explicit exception.
