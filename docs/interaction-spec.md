# IX-001 — Interaction Specification

V.44 | v2.0.0

| Interaction | Trigger → response | Timing / state |
|---|---|---|
| TS.02 Single Swatch | Click/tap, Enter/Space; open five options; sample reflects current theme; click option applies immediately and closes | 150ms popover; theme persists; retain page/locale/skills/CRT; no page transition |
| LS.02 Minimal Text | EN / TH links, switch matching localized route; update bold active state | 150ms color; no section-enter animation; preserve theme/skill/CRT and reasonable scroll position via locale handoff |
| MN.03.1 More | Tap/Enter opens above fixed bar; select item navigates | 150ms; close outside/Escape/selection/resize/focus out |
| PP.02 | Profile image button opens modal, close/Escape returns focus | 150ms hover, -3px lift, .98 press; use native dialog or accessible equivalent |
| ME.03 | Mouse pointer on stable outer hit area; rotate inner bento based on normalized pointer | ±4° per axis, perspective 650px, 170ms ease-out; reset on leave/cancel/scroll/route/theme |
| MI.02 | Hover/lift CTA, photo; press; arrow motion | -3px, .98 press, 150ms; arrow (3,-3) 160ms; Pop hard shadow retained |
| PT.02 | Section route change | opacity 0→1, Y 12→0, 240ms cubic-bezier(.2,.75,.25,1); persistent shell; cancel stale animation; no initial/theme/locale entrance |
| SA.04 | Scroll / resize / content update | 4px bar; clamp 0–100; scrollTop/(scrollHeight-clientHeight), nonoverflow 100%; rAF batching |
| SI.01 | CRT click/keyboard | cycle 4 states, no autoplay, 01/04…04/04, announce with aria-live; persist in app session |
| VT.05 | Click/tap label or switch; keyboard Enter/Space | 200ms ease-out; role switch + aria-checked; off Tags on fresh session |
| SM.02 | Meter visible at least 15% in effective scroll viewport | 800ms cubic-bezier(.2,.75,.25,1), 75ms per skill +35ms per group stagger; one animation per entry to meter view |

## State machine / edge cases

- Popover trigger aria-expanded/controls, appropriate accessible name. Theme uses menu radio options with check + aria-checked, ArrowUp/Down, Home/End, Enter/Space, Escape; Tab dismisses and advances naturally (verify no focus trap). More uses disclosure with ordinary links, Tab, Escape. Only one transient popover at once; open modal closes both, restore focus on dismissal. Native dialog focus containment; on route change focus new H1 for keyboard/content/nav actions as appropriate. Hidden desktop/mobile nav is not tabbable.
- Theme and language change preserve active route/section (language maps path), skill mode, CRT index; theme must not rebuild page or replay meter animation. Same-section locale switch uses best-effort scroll anchor/ratio, not exact pixels across text lengths; see ADR. Same locale/selected theme is safe no-op. New section scroll to top, browser Back/Forward restore position where practical; test.
- Skill level scale internal 1 Familiar, 2 Developing, 3 Intermediate, 4 Advanced, 5 Expert (5 is not objectively certified). No visible score, level label or percentage, no proficiency sidebar/legend. Group counts permitted. Role meter min=0 max=5 now=validated level and meaningful accessible name/value text; use only owner-verified levels. Tags default, keep mode through in-site navigation, reset on independent reload; meter view reentry starts new reveal, theme no replay. Locale switch preserves completed IDs; in-flight meter should settle without replay. Unseen rows may animate when visible. IntersectionObserver root document/mobile or desktop scroller, account for nav obstruction; unobserve after trigger; cleanup route/unmount. If observer absent or reduced motion, show final values immediately. Switch off cancels pending animations. No loops. V.44 sample values must not be mistaken for assessments.
- CRT screens: hello. / WELCOME TO MY OS; 6+ years / SOFTWARE ENGINEERING; React · Go / FRONTEND / BACKEND; build. / RELIABLE SOFTWARE. Screen words remain English (artwork), caption/live announcement localized. Preserve index across route/theme/locale change. No automatic screen advance. If experience headline changes at launch update CRT too.
- Reading progress only indicates scroll position, not reading completion. Desktop status SCROLL N% or ALL CONTENT VISIBLE, localized; mobile progress stays, footer in flow. Use aria-valuenow on bar without continuous live announcements. Recompute on font load, viewport resize, content/mode changes. No scroll-jacking.
- Reduced motion disables tilt, hover lift/transforms, scroll animations, page transitions, switch/popup animation and meter reveal. All states still visible; support preference changes during session. Touch has no tilt or sticky hover; mouse only. No additional sound/animation libraries.

## Acceptance focus

Test rapid repeated route switches, toggle on/off mid-animation, language change during meter animation, blocked/corrupt storage, keyboard-only navigation, Escape priority, popovers near viewport edges, focus visibility, image modal, touch, actual safe area and all five theme contrasts. V.44 demonstrates intended interactions only; no production verification completed.
