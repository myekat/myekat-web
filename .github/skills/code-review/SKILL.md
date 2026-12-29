---
name: code-review
description: Review a pull request or diff of this site. Use when asked to review changes and before merging.
---

# Code review

1. Read the PR description and the full diff.
2. Follow `docs/REVIEW.md`.
3. Run `npm run check && npm run build`. Say so when you cannot.
4. End with one verdict: approve, or changes needed with the blockers listed.

Never state that something works unless you ran it or saw it in CI.
