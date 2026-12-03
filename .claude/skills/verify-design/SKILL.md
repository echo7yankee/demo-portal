---
name: verify-design
description: Check the running app against the design and report every match and difference. Changes nothing.
argument-hint: <TICKET-KEY>
disable-model-invocation: true
---

# /verify-design $ARGUMENTS

Read-only: report, never fix. Fixes go through the developer.

1. Read `docs/plans/$ARGUMENTS.md` for the design link and the artboards that apply.
2. Start the app with `npm run dev` in the background (port 5173) unless it is already running.
3. For each artboard, bring the app into the same state with the Playwright browser (viewport 1440×900), take a screenshot named `app-<artboard>.png`, and read the visible text in order and the computed styles of the main elements. If the app cannot show an artboard's exact combination of states at once, check each state separately and say so.
4. Read the matching artboard (see "Reading the design").
5. Compare: text (exact), colours (exact hex), font size and weight, element sizes, radius, spacing, order of elements.
6. Report one table: `Artboard | Element | Design | App | Match`. Then a one-line summary. Report honestly: a clean result is fine, an invented difference is not. Write `NOT READ` for anything you could not read.
7. Close the browser and stop the dev server you started.

## Reading the design

- Open the design link from the ticket in the Playwright browser. Each artboard has a deep link: the design link followed by `#artboard-<Name>`. No sign-in is needed.
- Read text, headings, labels, placeholders and order from the page snapshot (`browser_snapshot`); it includes the artboards' content.
- Read exact colours, font sizes, weights, sizes and radius with `browser_evaluate` on the element's snapshot `ref`, using `getComputedStyle(element)`. Script on the top page cannot see inside the artboards.
- The colour around the artboards belongs to the viewer, not to the design: use the artboard's outermost element for the page background.
- Do not use screenshots of the design for values; they can render partly. Never guess a value that can be read exactly.
