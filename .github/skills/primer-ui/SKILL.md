---
name: primer-ui
description: Build or review this landing page using only GitHub Primer. Use for any change to TSX, layout, theming or wording.
---

# Primer only

Every visible element comes from `@primer/react`, icons from `@primer/octicons-react`.

- Import only the token stylesheets of `@primer/primitives` (`primitives.css`, `functional/themes/light.css`).
- Light theme, Primer colors and fonts. No brand colors, no custom fonts.
- No CSS files, `className`, `style` or `sx`. `npm run check` enforces this. If Primer cannot express a design, ask first.
- Do not use `@primer/react-brand` without the owner's approval: it is a different look and ships a global reset.
- Layout with `PageLayout` and `Stack` props. The page must work at 375px wide.
- One `h1`. One primary action (call), repeated. Sentence case. Buttons name the action.
- Never use GitHub logos or name as this business's identity.

Take screenshots at 375px and 1440px and check keyboard focus before you finish.

Docs: https://primer.style/product/
