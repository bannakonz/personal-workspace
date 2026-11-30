# Final Design Decisions — V.44

Owner approved final freeze of V.44. Use detailed contracts in DS-001/RS-001/IX-001; this index is not a replacement.

| ID | Final selection | Superseded / rationale |
|---|---|---|
| Concept | Modern Retro OS | No game/player language; professional personal workspace |
| H.03 | File Explorer + Command Center Bento | Persistent desktop sidebar; clear recruiter pathways |
| EXP.01–05 | Analog, Digital, Terminal, Monochrome, Pop | All five retained; default Pop Circuit; persist theme |
| TS.02 | Single Swatch | Replaces TS.01 five swatches; compact menu, current check, dismiss on selection/outside/Escape |
| LS.02 | Minimal Text EN / TH | Replaces LS.01 segmented; 13px 700/400, 44px targets, no border/background |
| CL.01 | Native localization | Thai natural first-person, English technical terms kept, facts shared |
| TF.02 / TD.01 | Bai Jamjuree single Thai family | All Thai roles and themes; English per DS |
| PP.02 | Sidebar photo + viewer | Small mobile portrait; real asset pending |
| ME.03 | Magnetic Bento | ±4° mouse tilt; stationary hit area; reset on scroll/leave/theme/nav |
| MI.02 | Soft Motion | 3px hover lift, .98 press, 150ms |
| PT.02 | Fade & Slide | 240ms, 12px, content only; no custom language/theme transition |
| SA.04 | Reading Progress | actual scroll ratio, nonoverflow 100%; not reading comprehension |
| SI.01 | Interactive CRT | 4 click states, no autoplay; retain state across route/theme/lang |
| SK.01 | Tags default | Skill Meter opt-in, in-app state preserved, new reload Tags |
| VT.05 | Minimal Switch | 48×26, 18px thumb, 200ms, external Skill Meter text, no icons/extra view label |
| SM.02 | Continuous Bar | 12px track; internal 5 levels, viewport animation 800ms, no visible numbers/labels |
| MN.03.1 | Floating Bottom Navigation | Replaces top 6 mobile buttons; fixed bottom 16px + safe area, 16px sides, 66px nominal height, icons+labels; More opens up |

All motion honors reduced motion. Theme/language changes retain page and UI state. Mobile navigation only below 768px, More active for Skills/Resume/Contact. All pages accessible. Approved design freeze does not mean accessibility, performance or responsiveness passed. See ADR for proposed technical refinements. Record changes after freeze with rationale, owner approval and updated tests.
