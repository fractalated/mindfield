# Mindfield

Read PLAN.md first: it holds the architecture and the decisions made so far.
Update PLAN.md when a design decision changes.

- Never commit question sets, rosters, or student data: this repo is public.
- `site/` deploys to GitHub Pages via `.github/workflows/pages.yml`.
- `worker/` deploys to Cloudflare with `npx wrangler deploy` (run in `worker/`).
