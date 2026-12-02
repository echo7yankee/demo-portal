---
name: implement
description: Implement an approved ticket plan one small, reviewed change at a time.
argument-hint: <TICKET-KEY>
disable-model-invocation: true
---

# /implement $ARGUMENTS

1. Read `docs/plans/$ARGUMENTS.md`. If it does not exist, or its status line is not `APPROVED`, **stop**: quote the status line and say the plan needs the developer's approval first.
2. Update `main` (`git pull --ff-only`) and create `feature/$ARGUMENTS-<short-slug>` from it. Commit the plan first: `$ARGUMENTS: add approved plan`.
3. Work through the plan's steps in order. Before each edit, say in one sentence what it does and which `AC-n` it serves. Make one coherent edit at a time so each diff is small enough to read.
4. When the developer rejects an edit, apply their feedback and propose again. Ask at most one clarifying question; do not argue.
5. After each plan step: `npm run lint` and `npm run typecheck`, fix what they report, then commit `$ARGUMENTS: <what changed>`.
6. Follow `dev-standards`. Do not write end-to-end tests here. Do not push.
7. At the end, show a table `AC | where it is implemented` and suggest `/verify-design $ARGUMENTS`.
