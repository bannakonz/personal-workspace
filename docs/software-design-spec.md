# SDS-001 — Software Design Specification

Revision 2.0.0 | Design V.44 | 2026-11-29 | Design approved; implementation not started

## 1. Product and scope

Personal Workspace is a personal portfolio and resume site for HR, recruiters and technical hiring managers. Present professional qualifications immediately, make work examples easy to discover, and allow playful exploration without hiding essential information. Use Modern Retro OS (not a game/player concept), H.03 Command Center (L2 File Explorer + L4 Bento Dashboard). Home absorbs About. Static-first, no authentication or data collection. CTA paths: Home → Experience, Resume; Skills/Projects/Contact via navigation and cards; personal project links to source/demo. Contact via email, GitHub and LinkedIn. No fabricated impact metrics, confidential client code or screenshots.

## 2. Frozen baseline

| ID | Decision |
|---|---|
| H.03 | Desktop File Explorer sidebar + Bento Command Center |
| EXP.01–05 | Pop Circuit (default), Analog Studio, Digital Classic, Terminal Studio, Monochrome Studio |
| TS.02 | Single Swatch trigger, five-option popover, persisted theme |
| LS.02 | Borderless EN / TH text; English default; persisted language choice |
| CL.01 / TF.02 / TD.01 | Native Thai copy, Bai Jamjuree single font in all Thai themes |
| PP.02 | Sidebar portrait, expandable image viewer; compact mobile profile strip |
| MN.03.1 | Fixed floating mobile bottom nav: 16px + safe area bottom; 16px sides; 4 main buttons |
| ME.03 | Magnetic Bento, mouse only |
| MI.02 | Soft Motion |
| PT.02 | Fade & Slide content transition |
| SA.04 | Scroll progress indicator |
| SI.01 | Interactive CRT, four click-driven screens |
| VT.05 / SK.01 | Minimal Switch, Tag View default |
| SM.02 | Continuous Skill Meter, internal 5-level model, viewport animation; no visible levels/percentages |

## 3. Functional requirements

| ID | Requirement | Acceptance contract |
|---|---|---|
| FR-01 | Six sections | Home, Experience, Skills, Projects, Resume, Contact; all navigable, direct URLs |
| FR-02 | Five themes | Every section usable with five token sets, no invisible labels or accidental host colors |
| FR-03 | Single Swatch | 44px trigger, selected sample, five named options, dismiss after selection/outside/Escape |
| FR-04 | Theme persistence | Valid stored theme restored pre-paint; missing/invalid/blocked storage → Analog; no OS override |
| FR-05 | EN/TH selector | No border, fill or icon; bold active language; keyboard/focus; same section |
| FR-06 | Native localization | Paired content, consistent facts, Thai Bai Jamjuree; English technical terms may remain; html lang correct |
| FR-07 | Responsive navigation | Desktop/sidebar, mobile floating; no duplicate visible navigation or hidden tabbable elements |
| FR-08 | Fixed mobile nav | Home, Experience, Projects, More; More contains Skills, Resume, Contact; active parent; no content overlap |
| FR-09 | Image viewer | Profile opens enlarged photo, Escape/close, return focus; placeholder until owner supplies asset |
| FR-10 | Magnetic Bento | ±4° mouse tilt, reset on exit/cancel/scroll/navigation/theme, no touch tilt |
| FR-11 | Soft Motion | 150ms hover/press effects, theme-specific shadows, focus and reduced-motion states |
| FR-12 | Page transition | Content-only 240ms fade/slide on section change; no initial/locale/theme animation |
| FR-13 | Reading progress | 4px bar, actual scroll ratio, nonoverflow 100%, never claim actual reading |
| FR-14 | Interactive CRT | Four screens, explicit input only, keyboard, live announcement, preserve index |
| FR-15 | Skill display | Tags by default, VT.05 switch to animated continuous meters; no visible score labels |
| FR-16 | Bilingual resume | Complete five-employer history, summary, skills, personal project, education and contact |
| FR-17 | Resume PDF | Local PDF only when approved asset supplied; no broken download or fake PDF |
| FR-18 | Accessibility | Semantic elements, focus, keyboard, no motion preference violations; test both languages |
| FR-19 | Locale URL/SEO | 12 static routes, canonical/hreflang/metadata/sitemap, explicit URL language wins |
| FR-20 | External links | Verify mailto, GitHub, LinkedIn and personal project source/demo; no fake or private links |

## 4. Content inventory

Home: introduction, role, CTA Experience and Resume, CRT, four bento tiles (Experience 6+, Skills Dev., Projects, Contact Hello.), professional profile, education. Experience: TCS (Jun 2026–present at design date), Odd-e (Jun 2025–May 2026), TBN (Jun 2022–May 2025), Touch Technology (Oct 2021–May 2022), Revones (Oct 2020–Sep 2021). Use V.44 bilingual copy as working content, verify against owner's resume before publish. Date labels Gregorian in both locales, store ISO dates separately; current role/date and total experience must be updated as of launch. Validate TCS fund-history responsibility and organization/client naming; no assumption of future employment status. Skills: Languages, Frontend, Backend & Database, Mobile, Testing & UI Development, Tools & Delivery. Projects (8): Digital Investment Platform, Account Closure System, Motor & Travel Insurance Platform, MSIG Website, SUB A CAR Web & Mobile, Roddonjai.com, Thai Life Insurance Mobile, Go RESTful API. Resume: full summary, skills without ratings, all experience, personal Go API project, education (Computer Engineering, Suranaree University of Technology). Contact: approved email, GitHub, LinkedIn, Bangkok Thailand; no phone/public address unless owner approves. Personal Go project source and Railway demo links from V.44 need live verification; if unavailable omit demo or mark unavailable, do not invent.

Content data must preserve facts and stable identifiers across locales. Thai text should be conversational and professional, first person ผม; avoid literal translation, boastful metrics, artificial jargon. Keep technical terminology, brand/company names, filenames and CRT screen words intentionally English. Provide Thai CRT caption/accessible announcement. No resume source document or personal phone included in this docs-only package. No invented translations of legal name. Review published email and all employer details with owner. Do not publish sample proficiency as actual assessment; require owner values or disable unapproved meter entries/feature until reviewed, with owner-approved fallback.

## 5. Nonfunctional requirements

- NFR-01 Performance: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75 of real visits (mobile and desktop separately where data exists). Lab Lighthouse mobile ≥90 aspirational, not equivalent to field measurement; collect actual field metrics only if privacy-approved. No performance result claimed. Avoid unnecessary packages and JS, preload required fonts judiciously, stable asset dimensions.
- NFR-02 Accessibility: WCAG 2.2 AA target, normal text 4.5:1, large text 3:1, required non-text controls/focus indicators 3:1; verify all five themes and both locales, keyboard, VoiceOver/NVDA, 200% zoom/reflow at 320 CSS px. 44×44px control targets project standard (not WCAG AA minimum). Screen-reader current page/locale, meaningful alt text, focus not obscured, no autoplay or forced scrolling. Respect prefers-reduced-motion.
- NFR-03 Responsiveness: 320 CSS px minimum, portrait/landscape, tablet and desktop; no horizontal scroll of real page; text wraps gracefully; fixed nav safe-area and keyboard/browser chrome tested.
- NFR-04 Maintainability: strict TypeScript, semantic tokens, typed content, feature modules, stable IDs, single source of truth; lint/format/type/build/tests in CI; no duplication of page content by route.
- NFR-05 Security & privacy: HTTPS, no credentials/tokens in client/static export or Git, allowlisted theme/locale/state, no unsafe HTML injection, external links safe, no confidential assets, no tracking by default. Self-host licensed fonts; approve public assets and metadata; check PDF metadata and image EXIF.
- NFR-06 Compatibility: latest supported Chrome/Edge/Firefox/Safari at DEV07; actual iOS Safari and Android Chrome, desktop keyboard, reduced motion. Pin tested versions in report, not implied blanket compatibility.
- NFR-07 Reliability: usable content/navigation if JS fails (static pages/anchors); degrade interactions and storage gracefully. 404 links home. Static HTML has locale-specific content, no runtime backend dependence.

## 6. Out of scope & release gates

No login, CMS, database, contact form backend, blog, analytics, custom domain purchase, or paid hosting activation. Custom .com optional after verified preview and user selection. Release requires owner-reviewed bilingual copy, proficiency values, portrait (or explicit omission), PDF (or remove download CTA), all links verified, confidentiality review, technical acceptance and security audit. No real build, accessibility audit, live tests or domain actions completed by this specification. V.44 design freeze does not certify content correctness.
