---
name: qa-standards
description: This team's rules for automated end-to-end tests. Use whenever writing or changing Playwright tests in this repository.
---

# QA standards

1. Tests come from the acceptance criteria, not from the implementation.
2. At least one test per criterion. The title starts with the criterion ID: `AC-4: shows an error when the email is already registered`.
3. Page Object Model: locators and actions in `tests/pages/`, assertions in the spec files.
4. Locate by role and label first; `data-testid` only when there is no accessible name; never CSS or XPath.
5. Web-first assertions only. No fixed waits.
6. Every test is independent and sets up its own state, including `localStorage`.
7. Assert the exact user-facing text from the plan.
8. Include negative cases where the criterion implies them.
9. If a test fails, never change the assertion to make it pass. Report a defect: criterion, expected, actual, trace.
10. If a criterion cannot be tested as written, say why instead of skipping it.
