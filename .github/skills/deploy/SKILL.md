---
name: deploy
description: How the site reaches GitHub Pages. Use whenever asked to deploy or to change the workflows.
---

# Deploy

- Merging to `main` runs `.github/workflows/deploy.yml`, which publishes `out/` to GitHub Pages.
- Never push built files or edit the published site by hand.
- Watch the run with `gh run watch`, then check https://myekat.github.io/myekat-web/ loads.
