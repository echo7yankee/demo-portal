---
name: dev-standards
description: This team's development rules. Use whenever writing or changing application code in this repository.
---

# Development standards

1. Never commit to `main`. One branch per ticket.
2. TypeScript strict. No `any`.
3. No new dependency unless the developer agrees first.
4. Design values come from the design, as CSS custom properties. No raw colours in components.
5. Accessible by default: every input has a visible label, errors are announced, everything works with the keyboard.
6. Add `data-testid` only where an element has no accessible name, named `<area>-<element>`.
7. User-facing text is copied exactly from the approved plan.
8. Browser storage is read and written in one module only.
9. Small commits, each with the ticket key in the message.
10. Never merge. Never edit CI or `.claude/`.
