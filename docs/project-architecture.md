# ARC-001 — Project Architecture & Component Structure

V.44 | v2.0.0 | Technical handoff decisions (review at DEV01)

## 1. Stack

| Layer | Selection | Rationale |
|---|---|---|
| Framework | Next.js 16.x App Router | Static route HTML, metadata, shared layouts |
| UI | React 19.x, TypeScript strict | Typed component contracts |
| Styles | Tailwind CSS 4.x + CSS custom properties | Semantic tokens and responsive utilities |
| State | React Context + local state + derived state | No heavy store needed |
| Icons | Lucide React | Consistent stroke-based symbols |
| Fonts | IBM Plex Sans/Mono, Georgia, Bai Jamjuree via local fonts | Design system, licensed fonts and fallback |
| Tooling | pnpm, supported Node LTS, ESLint, Prettier | Lockfile, reproducible build |
| Tests | Vitest, React Testing Library, Playwright, axe-core, Lighthouse | Unit/component/E2E/a11y/perf |
| Hosting | GitHub personal repo + Vercel | CI + previews + static hosting |

Pin exact compatible patched versions and Node/pnpm at DEV01 (no claim latest or installed). Next 16/React 19/Tailwind 4 are previously proposed families, not a verified build. Use eslint CLI rather than assuming `next lint`; scripts `lint`, `format:check`, `typecheck`, `test`, `test:e2e`, `build`. No Redux/Zustand/TanStack Query/Axios/Framer Motion/GSAP/CMS/DB/API runtime required. No secrets or external API calls for site content. Vercel plan conditional on terms/eligibility; use personal noncommercial Hobby only if permitted.

## 2. Architecture

```
Recruiter / browser
  ├─ static HTML, CSS, optimized assets, JS ── Vercel CDN
  └─ interaction state (client)
        ├─ ThemeProvider (localStorage)
        ├─ UIPreferencesProvider (in-memory + locale-switch handoff)
        ├─ URL (section + locale)
        └─ component-local state (menu, dialog, observer)
Build time: typed facts + EN/TH dictionaries → shared feature views → 12 static pages
GitHub PR → CI → Vercel preview → owner review → main → production
```

Feature-based modular monolith. Server Components render content at build, Client Components only where events/browser APIs needed. Route modules delegate to feature views; no duplicate translations in components. `output: 'export'` produces `out/`; no runtime Server Actions, cookies(), middleware/proxy or dynamic rewrites/redirects/ISR, no default server image optimization; use optimized local images with explicit dimensions or unoptimized static images. Verify static metadata routes export; static robots/sitemap/OG files fallback at build if framework config requires. No database schema; content modules are source of truth. No public font files shipped in this documentation archive; obtain from licensed source at implementation.

## 3. Routes and i18n

| Section | EN | TH |
|---|---|---|
| Home | / | /th |
| Experience | /experience | /th/experience |
| Skills | /skills | /th/skills |
| Projects | /projects | /th/projects |
| Resume | /resume | /th/resume |
| Contact | /contact | /th/contact |

Use separate locale root layouts `(en)` and `(th)/th` (no common top-level layout), correct server-rendered `<html lang="en|th">`, shared `LocaleRootLayout` helper and WorkspaceShell, same route group persistent shell for same-language nav. Next.js cross-root navigation causes document load; deliberate tradeoff for static locale HTML and exact unprefixed English paths. Preserve state using a one-shot sessionStorage handoff on explicit LS.02 clicks, consume on target and validate (see ADR). No app-driven animation on locale switch, browser load may still be visible. If seamless cross-language shell is strict requirement, revisit architecture rather than falsely claim it works. URL is authoritative; `/` always English, `/th` always Thai, no silent locale redirect overriding links. Persist last selected language for preference record; returning to bookmarked Thai URL stays Thai; direct English URL stays English. This precedence refinement differs from demo automatically reading stored locale; review at DEV01. Locale choices actual links for no-JS fallback. Invalid paths static 404. Use real links, canonical path mapping and route-driven state, no simulated tabs for main pages. Back/Forward supported.

## 4. Proposed directory structure

```
personal-workspace/
├── .github/workflows/ci.yml
├── docs/                           # this handoff
├── public/
│   ├── images/profile.webp         # pending approved asset
│   ├── images/projects/            # approved public assets only
│   ├── documents/resume.pdf        # pending approved asset
│   └── icons/
├── src/
│   ├── app/
│   │   ├── (en)/
│   │   │   ├── layout.tsx          # html lang=en + shared shell
│   │   │   ├── page.tsx
│   │   │   ├── experience/page.tsx
│   │   │   ├── skills/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── resume/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── (th)/th/
│   │   │   ├── layout.tsx          # html lang=th + shared shell
│   │   │   ├── page.tsx
│   │   │   ├── experience/page.tsx
│   │   │   ├── skills/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── resume/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── icon.svg                # static 404 strategy verified DEV01
│   ├── components/
│   │   ├── layout/
│   │   │   ├── locale-root-layout.tsx
│   │   │   ├── workspace-shell.tsx
│   │   │   ├── header.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── mobile-navigation.tsx
│   │   │   ├── more-menu.tsx
│   │   │   ├── navigation-item.tsx
│   │   │   ├── window-frame.tsx
│   │   │   ├── window-titlebar.tsx
│   │   │   ├── breadcrumb.tsx
│   │   │   ├── content-area.tsx
│   │   │   ├── status-bar.tsx
│   │   │   └── footer.tsx
│   │   ├── ui/                    # button, card, tag, tooltip, dialog, switch, popover
│   │   └── interactive/           # theme-switcher, language-switcher, magnetic-card,
│   │                              # page-transition, reading-progress, profile-photo, image-viewer
│   ├── features/
│   │   ├── home/                  # home-section, hero-section, bento-grid, interactive-crt
│   │   ├── experience/            # experience-section, timeline, experience-item
│   │   ├── skills/                # skills-section, skill-view-switcher, skill-group,
│   │   │                          # skill-tag-view, skill-meter-view, skill-meter
│   │   ├── projects/              # projects-section, project-card
│   │   ├── resume/                # resume-section, resume-download
│   │   └── contact/               # contact-section, contact-link
│   ├── content/
│   │   ├── facts.ts               # stable IDs, dates, links, skill facts
│   │   ├── en.ts                  # English dictionary / narratives
│   │   ├── th.ts                  # native Thai equivalent
│   │   └── index.ts               # typed getters / parity checks
│   ├── data/navigation.ts         # route descriptors, locale mapping, mobile priority
│   ├── providers/                 # app, theme, ui-preferences
│   ├── hooks/                     # use-theme, use-magnetic-tilt, use-scroll-progress,
│   │                              # use-intersection-observer, use-reduced-motion, use-nav-height
│   ├── types/                     # theme, locale, portfolio, skill, route types
│   ├── lib/                       # storage, routes, locale-handoff, metadata, constants, utils
│   ├── fonts/                     # licensed local WOFF2 + license notices
│   └── styles/                    # globals, tokens, typography, motion, themes/*.css
├── tests/                         # unit/, components/, e2e/, visual/
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── package.json
├── pnpm-lock.yaml
└── README.md
```

404 across multiple roots/static export must be proven in DEV01; do not assume global-not-found experimental option is required. Use supported static 404 output or dedicated localized error handling if needed; test unknown URLs.

## 5. Component hierarchy and responsibility

```
LocaleRootLayout (Server: html lang, metadata, fonts)
└─ AppProviders (Client: theme + UI preferences)
   └─ WorkspaceShell
      ├─ Header → ThemeSwitcher(TS.02) / LanguageSwitcher(LS.02)
      ├─ WindowFrame → Titlebar / Breadcrumb
      │  ├─ Sidebar → ProfilePhoto / DesktopNavigation
      │  └─ ContentArea → ReadingProgress / MobileProfile / PageTransition
      │     └─ Home | Experience | Skills | Projects | Resume | Contact
      ├─ StatusBar / Footer
      ├─ MobileNavigation → NavigationItem / MoreMenu (MN.03.1)
      └─ ImageViewer (dialog; above popovers)
```

| Component | State/inputs | Responsibility |
|---|---|---|
| ThemeProvider | themeId, validated setter | pre-paint theme attribute, storage, no route rebuild |
| UIPreferencesProvider | skillView, crtIndex, reveal IDs | retain in-app state, locale handoff |
| ThemeSwitcher | themeId + local open | single swatch, radio menu keyboard/focus |
| LanguageSwitcher | locale + route descriptor | real href, active state, save preference + handoff |
| Sidebar / MobileNavigation | route descriptors/current path | shared data, responsive, More state local, no duplicated logic |
| ContentArea | route, scroll root | focus/scroll and reading progress |
| MagneticCard | pointer refs | CSS variables only; avoid setState on every pointer move |
| SkillViewSwitcher | boolean derived from skillView | role switch; no extra label |
| SkillMeter | skill level, reveal ID | validated level, observer/animation, accessible value |
| InteractiveCRT | crtIndex | click cycle, localized announcement |
| ResumeDownload | approved asset availability | real download only, hide/replace unavailable CTA |
| ImageViewer | local open, image asset | modal focus and fallback |

## 6. Data model and state ownership

Type contracts (illustrative, not implementation): `Locale = 'en'|'th'`; `ThemeId = 'analog'|'digital'|'terminal'|'mono'|'pop'`; `Section = 'home'|'experience'|'skills'|'projects'|'resume'|'contact'`; `SkillView = 'tags'|'meter'`; `SkillLevel = 1|2|3|4|5`. Experience: id, employer, role, startDate/endDate nullable, client, projectIds, techIds; localized story/bullets; Project: id, category, name, experienceId optional, approvedLinks, techIds, localized description/contributions; Skill: id, name, groupId, level optional, verified flag; Profile: name, role, region, approved contact links, education, optional asset references. Shared facts once, localized copy keyed by stable IDs, check EN/TH key parity and references in CI. Avoid duplicate bullet arrays in Resume and Experience: derive from shared content. Do not compute rating from years of experience. Public-only facts in repo.

| State | Owner / lifecycle |
|---|---|
| Section + locale | URL, authoritative |
| Theme | ThemeProvider, `localStorage` key `personal-workspace:theme` |
| Preferred language | `personal-workspace:language` localStorage; URL wins |
| Skill view/CRT | in-memory context; fresh independent reload Tags/0; handoff across locale |
| Menu/dialog | local transient state, close on route/locale/resize |
| Tilt/progress | refs/derived, not persisted |
| Meter reveal | per entry/skill view; reset on reentry, no theme replay |

Boot script reads allowlisted theme before paint, try/catch, default Pop Circuit. React provider synchronizes with DOM on mount without visible flicker; test hydration and no-JS default. Use minimal static script and appropriate CSP if adopted, no user-derived code. Storage exceptions never block content or navigation. Locale handoff schema, TTL, consumption in ADR-001.

## 7. SEO / build / privacy

Locale-specific title/description, canonical self and reciprocal hreflang en/th with x-default English equivalent, HTML lang correct, OG locale and approved social image, sitemap 12 canonical URLs, robots production allow; preview environments avoid indexing. Base URL build-time config (temporary Vercel URL then approved domain), no placeholder canonical on launch. Semantic headings and real links, crawlable static content, correct 404. Self-host optimized profile image, explicit dimensions, safe external links (`rel=noopener noreferrer` for new tab). No analytics or cookies by default; inspect public artifacts for PII/confidential data. Build `pnpm build` should produce `out/`, inspect all 12 HTML files and links under static server before deploy. Use Vercel Next preset with static export output verified (override output dir to `out` only if needed after test). No runtime API needed. Git deployment workflow in DEV-001.

## References (checked 2026-11-29)

- Next.js App Router static exports: https://nextjs.org/docs/app/guides/static-exports
- Next.js route groups / multiple root layouts: https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
- Next.js i18n: https://nextjs.org/docs/app/guides/internationalization
- Vercel Git deployments: https://vercel.com/docs/git
- Vercel Hobby terms: https://vercel.com/docs/plans/hobby and https://vercel.com/legal/terms

External documentation supports architecture constraints, not a verified local build or proof of compatibility of pinned versions.
