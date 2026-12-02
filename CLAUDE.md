# Demo Portal

Front-end only demo app: Vite, React, TypeScript (strict), React Router, plain CSS. End-to-end tests with Playwright.

- Scripts: `dev`, `build`, `preview`, `lint`, `typecheck`, `test:e2e`.
- Layout: `src/` app, `tests/` Playwright specs, `tests/pages/` page objects, `docs/plans/` ticket plans.
- Work happens through the workflow commands in `.claude/skills/`, started by the developer.
- The developer approves every change. Propose small, readable edits.
- One branch per ticket. Never commit to `main`. Never merge.
- Do not edit `.github/` or `.claude/`.
- Ask when a requirement is unclear; do not guess.
