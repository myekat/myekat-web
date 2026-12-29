---
name: primer-ui
description: Build or review this landing page using only GitHub Primer Brand. Use for any change to TSX, layout, theming or wording.
---

# Primer only

Every visible element comes from `@primer/react-brand` (the owner's choice for this marketing page), icons from `@primer/octicons-react`.

- Import only `@primer/react-brand/lib/css/main.css`, once, in `app/layout.tsx`.
- `ThemeProvider` with `colorMode="light"`. Brand fonts and colors; accent through component color props.
- No CSS files, `className`, `style` or `sx`. `npm run check` enforces this. If Primer Brand cannot express a design, ask first.
- Do not add `@primer/react`.
- Do not use `MinimalFooter` or `SubdomainNavBar`: they carry GitHub's logo and links.
- Layout with `Section`, `Grid` and `Stack` props. The page must work at 375px wide.
- One `h1` (`Hero.Heading`). One primary action (call), repeated. Sentence case.

Take screenshots at 375px and 1440px and check keyboard focus before you finish.

Docs: https://primer.style/brand/
