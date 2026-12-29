# Agent guide

Landing page of «Φροντίδα στο σπίτι ΕΚΑΤ».
Stack: Next.js (static export), React, TypeScript, GitHub Primer Brand, GitHub Pages.

## Workflow (always)

1. Branch from an up-to-date `main`: `feature/…`, `fix/…`, `chore/…`, `docs/…`.
2. Commit in small steps with Conventional Commits.
3. Never push to `main`. Open a pull request. A merge to `main` publishes the site.
4. Review the diff with `docs/REVIEW.md`.
5. Merge only when CI is green and no blocker is open.

## Commands

```sh
npm ci
npm run dev     # http://localhost:3000
npm run check   # UI rules and types
npm run build   # static site in out/
```

## Hard rules

- UI is Primer Brand only. See `.github/skills/primer-ui`. No custom CSS.
- Every visible text lives in `content/site.json`.
- No invented claims, testimonials, numbers or prices. Ask the owner.
- Health, nursing and subsidy claims need the owner's confirmation before they are published.
- No secrets or personal data about clients in git. The repository is public.
- No forms, cookies or analytics without a privacy notice and the owner's approval.
- Do not add or upgrade a dependency without saying why in the PR.
- Say what you did not verify.

## Clean code

- Names say what a thing is. No unexplained abbreviations.
- One reason to change per component and function.
- Comments explain why, not what. Delete dead and commented-out code.
- Prefer the simplest code that solves today's need.

Area rules are in `.github/instructions/`. Task skills are in `.github/skills/`.
