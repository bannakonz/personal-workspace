# RS-001 — Responsive Specification

V.44 | v2.0.0

## 1. Layout grid

| Width (CSS px) | Shell | Main content | Grid |
|---|---|---|---|
| ≥1024 | persistent 224px sidebar | 32px padding, 16px gap | 12-column; hero 8 cols x 2 rows, experience/skills each 4, projects 8, contact 4 |
| 768–1023 | persistent narrower sidebar (proposed 176px, verify) | 24px padding, 16px gap | 8-column content; hero full, experience/skills half, projects/contact 5/3 if room; wrap to full when narrow |
| 320–767 | no top 6-button grid or desktop sidebar; compact profile + floating navigation | 16px padding, 12px gap | 4-column; hero full, experience/skills half, projects/contact full |

Desktop max shell width 1440px (centered); nav is persistent across sections, content scroll area bounded by viewport rather than fixed demo pixel height. Tablet uses sidebar per V.44 direction; narrower width and content grid are handoff refinements to prevent compression. In very narrow content containers use a single-column fallback for skill groups and bento if labels overflow. Mobile uses normal document scrolling (production decision to avoid nested scroll problems), header/filename/location at top, small profile strip in content, footer in document flow, reading progress remains visible at top of content/sticky where feasible; ensure progress indicator does not obscure focus. At 320 px header can wrap without clipped controls. No horizontal scrolling or simulated desktop min-width in production. Tablet and desktop layout must pass zoom/reflow.

## 2. Floating Mobile Navigation MN.03.1 (approved)

- Width determined by fixed `left:16px; right:16px`; at devices with larger horizontal safe area use `max(16px, env(safe-area-inset-left/right, 0px))` as safety refinement. Fixed to real viewport, not transformed ancestor or scroll container.
- `bottom: calc(16px + env(safe-area-inset-bottom, 0px))`; 66px nominal height, four equal-width 44px+ targets, 21px line icon and short label. Use measured height if text zoom/wrap; no forced clipping. Active tint uses theme tile with strong foreground/weight; More active for Skills/Resume/Contact and when open. Nav displayed throughout scroll; no scroll-hide feature.
- Order Home, Experience, Projects, More. Thai หน้าแรก / การทำงาน / ผลงาน / เพิ่มเติม; overflow Skills ทักษะ, Resume เรซูเม่, Contact ติดต่อ. All six routes remain in navigation tree. More expands above nav, offset nav actual height + 8px gap, same lateral insets, max height constrained to available visual viewport, scrollable if necessary. No background modal overlay; outside click, Escape, selecting route, focus leaving group, resizing to tablet/desktop close it. Focus return for dismissal; on navigation focus heading. Use disclosure semantics (expanded, controls), normal links and Tab order; no inappropriate `aria-current` on More itself when child active (use separate visual state and accessible name including current section).
- Place nav as sibling to content near root, avoid ancestor transform/filter/perspective that changes fixed containing block. Layer above page and below dialogs. Set viewport-fit=cover; use safe-area env values with fallback, test orientation/browser bars/keyboard; no simulated Home indicator in actual site.
- Reserve end padding and scroll-padding equal to measured nav height + bottom offset + safe-area + 16px breathing room (nominal 98px + safe-area; 104px from V.44 also acceptable). Measure on resize/font zoom via ResizeObserver; last CTA/footer must scroll fully above dock; focused controls auto-scroll into unobscured view. Scroll progress includes full scrollable content, not reading claim. For meter observer use unobscured area including dock height.

Illustrative CSS contract (not implemented source):

```css
@media (max-width: 767px) {
  .mobile-nav {
    position: fixed;
    left: max(16px, env(safe-area-inset-left, 0px));
    right: max(16px, env(safe-area-inset-right, 0px));
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
    min-height: 66px;
  }
  .mobile-content {
    padding-bottom: calc(var(--mobile-nav-height, 66px) + 32px + env(safe-area-inset-bottom, 0px));
  }
}
```

Production scrolling element (document on mobile; content on desktop) also needs matching scroll-padding-bottom. Avoid duplicate bottom padding. Browser safe-area values differ by device and orientation; never assume 34px universal.

## 3. Test widths / scenarios

320, 360, 390, 430, 767, 768, 834, 1023, 1024, 1280, 1440; narrow landscape; iOS Safari actual device, Android Chrome actual device, 200% zoom and keyboard. At 767→768 resize close More, switch visibility and focus appropriately; preserve page, theme, locale, skill view and CRT index. Theme popover within viewport, no clipped rows, no conflicting open menu. Hero, 6+ and Thai headings remain readable. Test very long project titles, no hidden content, end scroll and back/forward. V.44's transform-contained fixed nav and preview height are demo only, not production CSS.
