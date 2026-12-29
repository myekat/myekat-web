---
applyTo: ".github/workflows/**"
---

- Follow `.github/skills/github-actions-hardening`.
- Declare least-privilege `permissions`. Pin third-party actions to a commit SHA.
- Never put untrusted `${{ github.event.* }}` text inside `run:`.
