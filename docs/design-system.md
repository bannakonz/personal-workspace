# DS-001 — Design System

V.44 | v2.0.0 | Approved visual baseline; production tokens to verify

## 1. Principles

Modern Retro OS, readable and useful first; subtle material/OS cues, restrained motion, semantic colors. Use one theme token interface across components. All five themes are first-class; never use hard-coded per-component colors except explicit theme-specific mappings. Isolate application color scheme from browser/host; light for Analog/Digital/Mono/Pop, dark for Terminal. Use color plus shape/weight/check/state, not color alone.

## 2. Theme tokens

| Token | Analog | Digital | Terminal | Monochrome | Pop |
|---|---|---|---|---|---|
| background | #E4E0D2 | #DFE6F0 | #171D18 | #D4D4D0 | #C7ADFF |
| surface | #F3EFE3 | #F9FAFC | #202923 | #F5F5F3 | #F9F3FF |
| chrome | #E2DECE | #E8EDF6 | #303B30 | #E5E5E3 | #E5D6FF |
| foreground | #30352A | #243252 | #E3EAD7 | #111111 | #241536 |
| muted | #575B4C | #52617A | #A6B59C | #555555 | #514260 |
| border | #A9AE99 | #9DAECB | #556850 | #777777 | #241536 |
| border-strong | #747962 | #6E7E9A | #8B9E85 | #666666 | #241536 |
| accent | #A83F24 | #3158C9 | #BCE48B | #111111 | #6424D6 |
| on-accent | #FFFFFF | #FFFFFF | #202923 | #FFFFFF | #FFFFFF |
| tile | #D5D9BF | #DDE6F8 | #344238 | #DDDDDD | #FFDA44 |
| screen | #293B2E | #1E3476 | #101B12 | #111111 | #241536 |
| screen-glow | #D5DFA7 | #DAE7FF | #BCE48B | #FFFFFF | #4DDDD0 |
| radius | 5px | 7px | 3px | 0px | 5px |
| shadow color | #30352A26 | #344D8628 | #00000066 | #111111 | #241536 |
| display EN | Georgia | IBM Plex Sans | IBM Plex Mono | IBM Plex Sans | IBM Plex Sans |

IDs: analog, digital, terminal, mono, pop. Pop Circuit is the owner-approved default as of 2026-11-30. Analog dotted stage, Digital grid/gradient titlebar, Terminal dark understated, Mono checker + striped titlebar, Pop purple dotted stage and purple titlebar. Pop tiles: Experience #FFDA44, Skills #4DDDD0, Projects #FF65B3 with #241536 text; Contact #6424D6 with #FFFFFF text. Pop meter fills: Languages #6424D6, Frontend #B51C6D, Backend #087A73, Mobile #956000, Testing purple, Tools pink (repeat cycle as V.44). Mono and Pop hard offset shadows; other themes soft. Contrast audit all text/state pairs; adjust token minimally if required and document change. Explicit foreground on headings/6+ and SVG CRT fills; no host blend/text-fill leakage. V.44 used Arial/system monospace in demo; production IBM Plex Sans/Mono is inherited proposed typography, verify visual parity before merge.

## 3. Typography

| Role | Desktop | Mobile | Weight / line-height |
|---|---|---|---|
| Display | 48px | 36px | 700 / 1.1–1.2 EN |
| H1 | 36px | 28px | 700 / 1.2 |
| H2 | 28px | 24px | 600–700 / 1.3 |
| H3 | 22px | 20px | 600 / 1.4 |
| Body | 16px | 16px | 400 / 1.6–1.75 |
| Small | 14px | 14px | 400–600 / 1.5 |
| Caption / metadata | 12px | 12px | 400–500 / 1.5 |

English body IBM Plex Sans, metadata IBM Plex Mono; Analog display Georgia, Terminal display mono; Digital/Mono/Pop display Sans. Fallback Arial/system mono. Thai all roles Bai Jamjuree (400,500,600,700), headings line height 1.35–1.4, body 1.6–1.8; use Tahoma/sans fallback; no negative Thai tracking. Preserve Latin technical names; font applies to all text in Thai mode, CRT artwork intentionally monospace. Use licensed self-hosted WOFF2 or next/font local, include OFL licenses where applicable. Confirm loading/Thai glyph coverage and CLS; do not redistribute font files in docs bundle. V.44 demo contains smaller body/metadata and flexible heading sizes; use design system scale as production target, verify via visual review.

## 4. Spacing, sizing and elevation

4px base, scale 4/8/12/16/24/32/40/48/64/80. Icon gap 8; card gap 16 desktop and 12 mobile; cards padding 24 desktop, 16 mobile; shell content 32/24/16; sidebar padding 16; sections 48–64. Controls min 44×44px; icons 20–24px, stroke 1.5–2px, text labels for navigation. Desktop sidebar 224px, portrait 146px (narrow 112px); compact mobile portrait 48px in V.44. Standard focus outline 2px with 3px offset, contrast tested, never clipped. Elevation: soft 0 6px 12px hover, floating nav 0 6px 18px theme shadow; Mono/Pop 3px offset hard shadows. Modals above popovers, popovers above fixed nav, fixed nav above content; no accidental stacking contexts. Minimum border contrast on interactive boundaries 3:1 if needed to identify control.

## 5. Component contracts

| ID / component | Anatomy and variants |
|---|---|
| C01 Button | primary accent/on-accent, secondary chrome, external arrow; hover/press/focus/disabled |
| C02 Navigation | shared route descriptors, sidebar item / mobile item / more item; current page semantic state |
| C03 Bento Card | stationary hit surface + inner transform, label/value/description/arrow, 4 tile variants |
| C04 Tag | compact label, wraps, not interactive unless link |
| C05 Experience Item | date, employer, role, client/context, project bullets, stack |
| C06 Window Frame | titlebar, breadcrumb/path, workspace, status; chrome follows theme |
| C07 Project Card | category, title, summary, contributions, stack, approved links |
| C08 Timeline | ordered reverse chronological entries, decorative markers |
| C09 Tooltip | supplementary, keyboard accessible; not sole label |
| C10 Status/Progress | scroll ratio, active theme/locale desktop; mobile progress bar |
| C11 Header | brand + TS.02 + LS.02; no excess controls |
| C12 Sidebar/Profile | desktop explorer with image button; compact mobile equivalent |
| TS.02 | 44×44 trigger, 27px split swatch (Pop 4 colors), 224px popover; five rows ≥44px, check mark |
| LS.02 | EN / TH, 13px, 700 active, 400 inactive, 44×44 each, transparent borderless, 150ms color |
| VT.05 | 48×26 track, 18px thumb, 44px hit target, text Skill Meter outside; 200ms slide, off Tags |
| SM.02 | 12px track, continuous fill, 5 internal levels, rounded except Mono 0 / Terminal 2px, subtle tip |
| MN.03.1 | 66px floating nav, 21px icon + label, four equal targets, theme surface, active tint, More popover |
| PP.02 Dialog | accessible modal, close 44px, enlarged image max 240px, Escape, return focus |
| SI.01 CRT | themed SVG with 4 states; accessible text and user-triggered cycle |

Controls: default, hover (pointer only where appropriate), active/pressed, focus-visible, selected/current, disabled (only genuine unavailable state). Reduced motion makes transitions instantaneous while preserving states. Font sizes, exact radius and shadows as above; visual review against V.44, with documented differences where required by accessibility.
