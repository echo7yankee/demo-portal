---
name: write-tests
description: Write Playwright end-to-end tests from a QA ticket and the linked story's approved plan, run them, and report results per criterion.
argument-hint: <QA-TICKET-KEY>
disable-model-invocation: true
---

# /write-tests $ARGUMENTS

1. Read QA ticket `$ARGUMENTS` and find the story it is linked to (`tracker` skill). Take the acceptance criteria from `docs/plans/<STORY-KEY>.md`, in-scope ones only.
2. Switch to the story's branch `feature/<STORY-KEY>-…` and update it.
3. Follow `qa-standards`. Page objects go in `tests/pages/`, specs in `tests/`.
4. Run `npm run test:e2e`. Report `Criterion | Test | Result` from the actual output only.
5. A failing test is a finding, not something to fix by changing the assertion: report criterion, expected, actual and the trace path, and stop for the developer.
6. When all tests pass: commit `$ARGUMENTS: <what>`, push, and post the `Criterion | Test | Result` table on the pull request (`gh pr comment`) and on the QA ticket.

Every comment ends with: `— written by the AI assistant, reviewed by <developer>` (name from `git config user.name`).
