---
name: open-pr
description: Push the ticket branch, open a draft pull request from the template, and update the ticket. Never merges.
argument-hint: <TICKET-KEY>
disable-model-invocation: true
---

# /open-pr $ARGUMENTS

1. Check you are on `feature/$ARGUMENTS-…`. Run `npm run lint`, `npm run typecheck` and `npm run build`; stop and report if any fails.
2. Push the branch: `git push -u origin <branch>`.
3. Open a **draft** pull request with `gh pr create --draft`, filling `.github/pull_request_template.md`:
   - Ticket: key and link.
   - Acceptance criteria table from the plan: `ID | Criterion | Implemented (file) | Test` (`pending QA task` until tests exist).
   - Decisions made with the developer: each question and answer from the plan.
   - Out of scope / follow-ups: the follow-up ticket keys.
   - Screenshots (vs design): the result of `/verify-design`, if it was run.
4. Comment on the ticket (`tracker` skill): two or three sentences on what was built, and the PR link.
5. Move the ticket to the review status (list the transitions first).
6. Never merge. Report the PR link.

Every pull request description and comment ends with: `— written by the AI assistant, reviewed by <developer>` (name from `git config user.name`).
