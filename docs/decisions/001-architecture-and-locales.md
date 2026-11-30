# ADR-001 — Static-first routing, persistence, and responsive refinements

Status: Technical decision proposed for DEV01 verification. Design V.44 approved; no implementation yet.

## Context

Six pages, two locales with unprefixed English and `/th` Thai, static-first with GitHub + Vercel, no database. Need correct HTML lang for accessibility/SEO and same-section locale switch with preserved state. Next.js multiple root layouts cause full document navigation across roots (see official route-groups docs). A single common static layout cannot simply set HTML lang per page through client-only state without sacrificing initial HTML correctness. 

## Decision

Use explicit route groups with two locale root layouts and shared shell/components. Same-language section change uses Next Link and persistent shell. Cross-language selection triggers actual navigation to matching URL; no custom enter animation. Save theme separately in localStorage; capture one-shot sessionStorage handoff from explicit switch (key `personal-workspace:locale-handoff:v1`) with version, source/target locale/path, timestamp, skill view, CRT index, completed reveal IDs, optional stable scroll anchor/ratio. Validate schema, target, version, bounded numeric values, allowed IDs, short TTL (proposed 30 seconds); read and delete once immediately. Restore state after hydration and layout stabilization, no replay for completed meter IDs, settle in-flight meters. Anchor by stable section ID if possible, ratio fallback. On failure default Tags/CRT0/normal scroll; URL navigation works. Do not use permanent sessionStorage to persist skill state across independent reloads; fresh reload resets. On bfcache/browser history prefer native restoration, verify no stale handoff. Theme persists via pre-paint script. No storage access exception should break site. No secrets stored. 

URL locale always wins, even `/` (English). Store last explicit language selection in localStorage for preference record; never silently redirect direct links. This changes demo's behavior where stored language determines initial text. Retains shareable canonical links and deterministic SEO. If returning visitors must automatically see last locale at bare root, discuss optional explicit 'continue in Thai' action or redirect policy separately; not in current scope. No cross-root persistent DOM guarantee, potential document-load flash; test in DEV01 and DEV06. If owner requires zero reload, alternative shared layout with server-based locale rendering (drop pure static constraint) or revised locale paths; not chosen. Avoid post-build HTML patch hacks.

## Other handoff decisions

- Proposed exact tablet sidebar 176px and width-sensitive grid, desktop 224px. Tablet uses sidebar per V.44; verify at 768px and 200% zoom. If layout fails, document and seek visual change approval.
- Mobile natural document scroll, desktop content scroll; use real viewport fixed nav, horizontal safe-area safeguards, measured padding and observer root; V.44 demo wrapper transform/size not production behavior.
- Production IBM Plex fonts from inherited design system, Thai Bai Jamjuree across themes; V.44 preview used fallbacks. Verify visual parity and licenses.
- Private repo initially, public only after review. Vercel Hobby conditional personal noncommercial eligibility; verify terms before activation; do not purchase domain or enable paid features without authorization.
- Pending photo, PDF and verified ratings are launch gates or owner-approved omission. No public phone. Verify fund history and job dates, client confidentiality, project links. No content change to V.44 without documented review.

## Verification

DEV01 spike: both locale roots static export, correct html lang, direct URLs and 404, route links, metadata build, Vercel preview build config; confirm version pins. DEV06: preserve theme + skill state + CRT index through actual locale navigation, no stale session restore, test storage failure and scroll, same locale routes keep shell. DEV07: all visual/keyboard/real-device acceptance. If cross-root tradeoff fails user requirement, revise ADR before implementing final navigation, not silently change design.
