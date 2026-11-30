# Personal Workspace — Project Context

Snapshot 2026-11-29. Handoff from UX/UI conversation, not a verbatim chat export. Approved baseline: V.44. Current stage: DEV01 scaffold, verification pending.

## Purpose
Personal resume and portfolio for a software engineer with approximately 6 years of experience. Audience HR, recruiters, engineering managers; discover career history, skills, projects, resume and contact. Encourage exploration without sacrificing clarity. Modern Retro OS, not a game or player. About merged into Home. Static-first, no backend or database. GitHub + Vercel planned, .com domain later (not purchased).

## Design evolution
- UX strategy → IA → user flow → visual direction → wireframe → design system → interaction → high-fidelity prototype → development.
- Chosen Retro OS > Modern Retro OS; L2 File Explorer + L4 Bento Dashboard, H.03 Command Center. Desktop sidebar left, hero spans two columns/two rows, Experience/Skills stacked right, Projects spans two, Contact right. CRT centered below hero CTA.
- Five visual themes developed with semantic tokens; Pop Circuit is the owner-approved default as of 2026-11-30. Fixes in earlier versions ensured explicit foreground on greeting and 6+; do not allow host text-fill/blend to hide text.
- V.27: first master with sidebar photo viewer, CRT, all motion, skill Tags/Meter (Tag default; no visible proficiency labels/numbers). Theme persistence approved. V.28: expanded resume content, five employers/eight projects/six skill categories. V.29–33: bilingual, Thai copy natural not literal; Bai Jamjuree selected for all Thai themes; English default. V.37: VT.05 minimal 48×26 switch with label outside, no icons inside. V.39: TS.02 single swatch replaces five buttons, keeps all five themes. V.41: LS.02 borderless EN / TH replaces segmented control. V.42–43 explored mobile navigation, selected floating nav. V.44 approved MN.03.1 fixed bottom 16px + safe area, 16px side margins, 4 items and More. Six top mobile buttons removed. Desktop sidebar retained.
- V.44 final freeze approved; SDS-001 v2.0.0 and design/interaction/architecture/QA docs authored. DEV01 scaffold later created; dependency installation blocked by DNS in original authoring environment; no actual Next build, CI or Vercel deploy.

## Current source of truth
V.44 original interactive prototype lives in original UX/UI chat. This repository contains frozen docs copied from DEV01 plus a reconstructed standalone visual/content reference, not the original AppBlock or a tested production implementation. `DESIGN_DECISIONS.md` summarizes final choices. `docs/` is authoritative for detailed tokens and contracts. Current source is neutral route stubs, not V.44 UI. `DEVELOPMENT_STATUS.md` is living development log. Do not interpret the reconstructed reference as a new design revision.

## Content and launch review
Profile name Bannakon Phangatunat, Software Engineer, Bangkok, Thailand. Career history: Revones Oct 2020–Sep 2021; Touch Technology Oct 2021–May 2022; TBN Jun 2022–May 2025; Odd-e Jun 2025–May 2026; TCS Jun 2026–present as of snapshot. B.Eng. Computer Engineering, Suranaree University of Technology. Full bilingual draft is in prototype/content-reference.json. No real portrait or downloadable resume PDF supplied. Skill levels are demo only; verify or omit before publishing. Do not include public phone. Verify employment dates at release, fund history responsibilities, project links, exact client/company names and authorization to disclose descriptions. No private client screenshots/source code.

## Technical decisions pending verification
Next.js 16.x, React 19.x, strict TypeScript, Tailwind 4.x, pnpm, GitHub Actions. Static export explicit EN/TH roots, URL locale authoritative, localStorage theme and language preference, one-shot sessionStorage cross-root handoff proposed by ADR. English `/` and Thai `/th`. Tablet 176px sidebar proposed; document scroll on mobile vs desktop content scroll; real fixed viewport nav. Production IBM Plex Sans/Mono vs demo system fonts is a documented typography refinement. Verify real dependencies and build, and obtain approval for meaningful technical changes. No lockfile yet, no remote repo configured by prior assistant, no deployment or domain purchase.
