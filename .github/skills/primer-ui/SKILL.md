---
name: primer-ui
description: Build or review this landing page using only GitHub Primer Brand. Use for any change to TSX, layout, theming or wording.
---

# Primer Brand only

Every visible element comes from `@primer/react-brand`, icons from `@primer/octicons-react`.

- Import only `@primer/react-brand/lib/css/main.css`. The one exception is `app/theme.css`, which may only set `--brand-*` variables keep the header sticky stop white showing when overscrolling and keep the drawings at full size. No `className`, `style` or `sx`. `npm run check` enforces this.
- Brand colors go only through component props: `backgroundColor` on `Section` and `CTABanner`, `color="pink"` on icons. The primary button's pink comes from `app/theme.css`.
- Fonts are the system fallback: Mona Sans has no Greek letters.
- Lay out with `Section`, `Grid` and `Stack`. The page must work at 375px wide.
- One `h1`. One primary action (call). Sentence case. Buttons name the action.
- Never use GitHub logos or name as this business's identity.

Take screenshots at 375px and 1440px and check keyboard focus before you finish.

Docs: https://primer.style/brand/
