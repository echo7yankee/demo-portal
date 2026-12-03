---
name: start-ticket
description: Start work on a ticket - read the ticket and its design, write a plan with numbered acceptance criteria, and ask the developer about anything unclear.
argument-hint: <TICKET-KEY>
disable-model-invocation: true
---

# /start-ticket $ARGUMENTS

Best started in **plan mode**: part A only reads. Nothing is written until the developer has answered and approved.

## Part A: read and ask (read-only)

1. Read ticket `$ARGUMENTS` with the `tracker` skill: description, comments, links. Read every linked design before writing anything; how to read a design is in the `verify-design` skill, "Reading the design".
2. Rewrite the acceptance criteria as numbered, testable statements: `AC-1`, `AC-2`, … Keep every exact string, key and value verbatim.
3. Never invent a requirement. Anything the sources do not state is a question or a stated assumption (step 7).
4. Compare the ticket with the design. List every difference, quoting both sides. Do not pick a winner.
5. Record what the design specifies that the ticket does not (copy, colours, typography, sizes, spacing, order), with the artboard it comes from.
6. Propose an implementation plan: the files to add or change, in small steps.
7. Split what is open into two lists, then **stop** until the developer answers:
   - **Questions:** only what would change the scope or the user-visible result, such as a conflict between the ticket and the design, or a requirement that cannot be built or tested as written. One question each, quoting the sources.
   - **Assumptions:** smaller gaps, each with the default you propose, so the developer can accept them all in one answer or correct any.

   Then present the plan for approval.

## Part B: write it down (after the developer has answered and approved)

8. Write `docs/plans/$ARGUMENTS.md` using the template below.
9. For anything the developer moved out of scope, create a follow-up ticket linked to `$ARGUMENTS` (`tracker` skill) and record its key in the plan.
10. Set `Status: APPROVED` only if the developer approved the plan in this session, and record who and when. Otherwise `Status: READY`.
11. Do not create a branch or write code. Tell the developer the next step is `/implement $ARGUMENTS`.

## Plan template

```markdown
# <KEY>: <ticket summary>

Status: READY | APPROVED (approved by <developer>, <date>)
Ticket: <link> Design: <link>

## Acceptance criteria

| ID | Criterion (verbatim strings) | In scope |

## Design details not in the ticket

| Artboard | Element | Value |

## Questions and decisions

| # | Question (quoting both sources) | Developer's answer |
## Assumptions (accepted or corrected by the developer)

## Out of scope / follow-ups

## Implementation steps

1. …
```
