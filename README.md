# Demo Portal

A small demo project that shows how a developer works with an AI assistant, from a ticket to a merged, tested pull request. The developer starts every step, reviews every change, and is the only one who can merge.

> **Important:** any accounts or sessions in this app are a **client-side mock for demonstration**. This is not a security pattern. In a real product, passwords must never be stored in the browser like this.

## Run it

Requires Node (see `.nvmrc`).

```bash
npm ci
npm run dev          # http://localhost:5173
npm run test:e2e     # builds, starts a preview server and runs Playwright
```

Other scripts: `build`, `preview`, `lint`, `typecheck`, `format`.

## How the workflow works

Each step is started by the developer typing a command in Claude Code:

1. `/start-ticket <KEY>`: read the ticket and the design, write a plan, ask questions.
2. `/implement <KEY>`: build the approved plan one small, reviewed change at a time.
3. `/verify-design <KEY>`: open the running app and compare it with the design.
4. `/open-pr <KEY>`: open a draft pull request and update the ticket.
5. `/write-tests <QA-KEY>`: write Playwright tests from the QA ticket.

The team's rules live in `CLAUDE.md`, `.claude/skills/` and `.claude/settings.json`. The `main` branch is protected: changes arrive by pull request, CI must pass, and a person merges.

## Layout

```
src/            app (React, TypeScript, React Router)
tests/          Playwright tests; page objects in tests/pages/
docs/plans/     plans written at the start of each ticket
.claude/        team rules for the AI assistant
.github/        CI and the pull request template
```

## Licence

MIT, see `LICENSE`.
