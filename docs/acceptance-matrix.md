# QA-001 — Acceptance Matrix

V.44 | v2.0.0 | All cases NOT RUN; test plan only.

| Test ID | Requirement | Scenario / expected result | Phase |
|---|---|---|---|
| QA01 | FR-01,19 | Open each of 12 URLs directly; proper HTML lang, title and real links, 404 correct | DEV01/06/07 |
| QA02 | FR-02,03 | Each theme on all six pages; single swatch 5 named choices/check; outside/Escape close | DEV02/07 |
| QA03 | FR-04 | Reload restored theme without wrong-color flash; invalid/blocked storage defaults Pop Circuit | DEV02/07 |
| QA04 | FR-05,06 | EN/TH same section, no custom transition; bold active, Thai readable, correct URL and lang | DEV06/07 |
| QA05 | FR-05,06,14,15 | Meter/CRT state retained on explicit locale switch; handoff consumed once; storage blocked safe fallback | DEV06/07 |
| QA06 | FR-07,08 | 767 vs 768 breakpoints; no top six-button grid/mobile sidebar; desktop sidebar remains | DEV03/07 |
| QA07 | FR-08 | Floating dock at 16px+safe area, 16px sides, stays fixed on scroll; last CTA/footer reachable, focus visible | DEV03/07 |
| QA08 | FR-08,18 | More contains Skills/Resume/Contact; parent active, selected child semantic; select closes, outside/Escape/Tab/resize | DEV03/07 |
| QA09 | FR-09 | Open photo by keyboard/touch; Escape/close, focus restore; approved alt/asset or omission | DEV04/07 |
| QA10 | FR-10,11 | Mouse tilt bounded ±4°, reset leave/scroll/theme; touch no tilt; button press/hover | DEV04/07 |
| QA11 | FR-12 | Rapid route changes no stale animation; no initial/theme/locale enter transition; heading focus | DEV04/06/07 |
| QA12 | FR-13 | Scroll top/middle/end, zero overflow=100; resize/font/meter update; no scroll hijack | DEV04/07 |
| QA13 | FR-14 | Cycle 4 CRT screens with click/Enter/Space, no autoplay; route/theme retain; announcement | DEV04/07 |
| QA14 | FR-15 | Default tags, VT.05 no icon/View Mode, 200ms, switch accessible; no score label | DEV05/07 |
| QA15 | FR-15 | Meter 15% effective viewport, stagger, one shot, theme no replay; leave/reenter resets reveal, reduced motion final fill | DEV05/07 |
| QA16 | FR-15,16 | No unverified public ratings; complete history/skills/projects/education in both locales, facts match | DEV05/07 |
| QA17 | FR-17 | Approved actual PDF opens/downloads; missing asset has no broken link; metadata/privacy reviewed | DEV05/07 |
| QA18 | FR-18 | keyboard, Escape, visible focus, zoom, VoiceOver/NVDA, reduced motion; no hidden focusables | DEV07 |
| QA19 | FR-19 | Canonicals/hreflang reciprocal, sitemap 12, OG, robots, preview no unwanted indexing | DEV06/07 |
| QA20 | FR-20 | Email, GitHub, LinkedIn, approved source/demo resolve; unavailable link removed | DEV05/07 |
| QA21 | NFR-01 | Lighthouse and build size; record field metrics if available, targets not claimed until measured | DEV07 |
| QA22 | NFR-02 | All theme/state contrast and axe + manual WCAG checks; no invisible text (especially 6+/heading) | DEV02/07 |
| QA23 | NFR-03,06 | 320–1440, iOS Safari, Android Chrome, desktop browsers, landscape/zoom/keyboard | DEV07 |
| QA24 | NFR-04 | frozen lockfile, type/lint/format/test/build CI pass; content parity and dependency boundaries | DEV01–08 |
| QA25 | NFR-05 | inspect static HTML/assets/Git for secrets, confidential content, unnecessary PII; HTTPS | DEV07/08 |
| QA26 | NFR-07 | Disable JS → static content and real links usable, no broken controls trap; storage failure fallback | DEV07 |
| QA27 | FR-01,04,05 | Back/Forward and resize preserve correct route/theme/locale, no stale menu; native history scroll practical | DEV06/07 |
| QA28 | NFR-03, FR-18 | iOS safe area, dynamic browser chrome, focused last link, More constrained to available height | DEV07 |


Record evidence in PR or test report: test ID, commit hash, browser/device/version, width, theme, locale, expected/observed, pass/fail/not-run, screenshot/log, defect link. Do not mark pass from V.44 preview alone. Release blocker = navigation/content access broken, sensitive data, false content, unreadable text, focus trap/obscured focus, build/deploy failure; resolve or owner explicitly approves noncritical deviations only. 
