# DEMO-13: Sign up with email and password

Status: APPROVED (approved by Dragos Ifrim, 2026-12-03)
Ticket: https://demo-portal.atlassian.net/browse/DEMO-13 Design: https://claude.ai/artifact/Nr3sVUyoDYuJH4uQVRK3bf

Artboards: `01 Sign up – default`, `02 Sign up – errors`, `03 Welcome` (deep link: design link + `#artboard-<Name>`).
Related: DEMO-14 (end-to-end tests for this story), DEMO-15 (session expiry, follow-up).

## Acceptance criteria

| ID    | Criterion (verbatim strings)                                                                                                                                          | In scope                          |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| AC-1  | The `/signup` page shows a first name field, an email field, a password field and a primary button labelled "Create account" (ticket said "Sign up"; see decision 1). | Yes                               |
| AC-2  | With valid input the account is saved, the user is signed in and lands on `/welcome`, which shows the heading "Welcome, {first name}".                                | Yes                               |
| AC-3  | Accounts are stored in `localStorage` under the key `demoPortal.users`. The session is stored under the key `demoPortal.session`.                                     | Yes                               |
| AC-4  | If the email is already registered, the user stays on `/signup` and sees exactly: "An account with this email already exists."                                        | Yes                               |
| AC-5a | On submit, an empty first name shows "Enter your first name".                                                                                                         | Yes                               |
| AC-5b | On submit, an empty email shows "Enter your email address".                                                                                                           | Yes                               |
| AC-5c | On submit, a malformed email shows "Enter a valid email address".                                                                                                     | Yes                               |
| AC-5d | On submit, a password shorter than 8 characters shows "Use at least 8 characters".                                                                                    | Yes                               |
| AC-6  | The session survives a page reload.                                                                                                                                   | Yes                               |
| AC-7  | Opening `/welcome` without a session redirects to `/signup`.                                                                                                          | Yes                               |
| AC-8  | The welcome page has a "Sign out" control that clears the session and returns the user to `/signup`. The account stays registered.                                    | Yes                               |
| AC-9  | The session should expire after a period of inactivity.                                                                                                               | No, moved to DEMO-15 (decision 2) |

Test data: first name `Ana`, email `ana.popescu@example.test`, password `Demo-2026!`.

## Design details not in the ticket

Values read from computed styles in the design. The page background is taken from each artboard's outermost "Page" element, not the viewer.

| Artboard | Element              | Value                                                                                                                                                                                                   |
| -------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| All      | Font family          | `Inter, system-ui, sans-serif`                                                                                                                                                                          |
| All      | Page background      | `#F4F5F7`                                                                                                                                                                                               |
| All      | Text colour          | `#172B4D`                                                                                                                                                                                               |
| All      | Muted text colour    | `#5E6C84`                                                                                                                                                                                               |
| All      | Border colour        | `#DFE1E6`                                                                                                                                                                                               |
| All      | Primary colour       | `#0E7C66`                                                                                                                                                                                               |
| All      | Surface              | `#FFFFFF`                                                                                                                                                                                               |
| 01       | Page layout          | Card centred horizontally and vertically                                                                                                                                                                |
| 01       | Card                 | `<form>`, width 400px, background `#FFFFFF`, padding 32px, flex column, gap 16px, radius 8px, no border, no shadow                                                                                      |
| 01       | Card header          | Flex column, gap 8px; order: product name, heading                                                                                                                                                      |
| 01       | Product name         | Text "Demo Portal"; 14px / 20px, weight 400, `#5E6C84`                                                                                                                                                  |
| 01       | Heading              | h1 "Create your account"; 24px / 32px, weight 600, `#172B4D`                                                                                                                                            |
| 01       | Field order          | First name, Email, Password, then button                                                                                                                                                                |
| 01       | Field group          | Flex column, gap 8px (label → input → helper)                                                                                                                                                           |
| 01       | Labels               | "First name", "Email", "Password"; 14px / 20px, weight 500, `#172B4D`                                                                                                                                   |
| 01       | Inputs               | Height 44px, padding 0 12px, radius 8px, border 1px solid `#DFE1E6`, background `#FFFFFF`, 14px, `#172B4D`                                                                                              |
| 01       | Input attributes     | First name `type="text"` `autocomplete="given-name"`; Email `type="email"` `autocomplete="email"`; Password `type="password"` `autocomplete="new-password"`                                             |
| 01       | Email placeholder    | "name@example.test"                                                                                                                                                                                     |
| 01       | Password helper text | "At least 8 characters"; 12px / 16px, `#5E6C84`; linked to the input with `aria-describedby`                                                                                                            |
| 01       | Primary button       | Text "Create account"; full width, height 44px, margin-top 8px, background `#0E7C66`, text `#FFFFFF`, 14px, weight 600, radius 8px, no border                                                           |
| 02       | Error banner         | `role="alert"`, placed after the card header and before the first field; text "An account with this email already exists."; background `#FBEBEA`, text `#C9372C`, 14px / 20px, padding 12px, radius 8px |
| 02       | Invalid input        | Border 1px solid `#C9372C`, `aria-invalid="true"`, `aria-describedby` → field error                                                                                                                     |
| 02       | Field error          | Replaces the helper text; e.g. "Use at least 8 characters"; 12px / 16px, `#C9372C`                                                                                                                      |
| 03       | Page layout          | Flex column: top bar, then content                                                                                                                                                                      |
| 03       | Top bar              | `<header>`, height 64px, background `#FFFFFF`, padding 0 32px, border-bottom 1px solid `#DFE1E6`, items centred, space-between                                                                          |
| 03       | Top bar product name | Text "Demo Portal"; 14px / 20px, weight 600, `#172B4D`                                                                                                                                                  |
| 03       | Sign out             | `<button>` "Sign out"; transparent background, no border, text `#0E7C66`, 14px, weight 500, height 44px, padding 0 12px, margin-right −12px                                                             |
| 03       | Content              | `<main>`, padding 32px, flex column, gap 8px                                                                                                                                                            |
| 03       | Heading              | h1 "Welcome, Ana" (first name); 24px / 32px, weight 600, `#172B4D`                                                                                                                                      |
| 03       | Body text            | "Your account is ready."; 14px / 20px, `#5E6C84`                                                                                                                                                        |

## Questions and decisions

| #   | Question (quoting both sources)                                                                                                                                          | Developer's answer                                                   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| 1   | Ticket AC-1: primary button labelled "Sign up". Design (artboards 01, 02): button reads "Create account". Which label?                                                   | The design is the source of truth for wording: use "Create account". |
| 2   | Ticket AC-9: "The session should expire after a period of inactivity." No period, no definition of activity, no expiry behaviour; nothing in the design. Build or defer? | Out of scope for this ticket. Follow-up ticket created: DEMO-15.     |

## Assumptions (accepted or corrected by the developer)

1. Accepted. Font: use the design's stack `Inter, system-ui, sans-serif` without loading Inter (no new dependency, no external request).
2. Accepted. Design values live as CSS custom properties in `src/styles/tokens.css`.
3. Accepted. Validation runs on submit and shows every field's error at once. An empty email shows only the "empty" message. First name and email are trimmed, so a whitespace-only first name counts as empty. "Malformed" means the email does not match `something@something.something`.
4. Accepted. The duplicate-email check runs only after the form passes validation. Emails are compared trimmed and case-insensitively. The banner clears on the next submit.
5. Accepted. First name and email errors use the same style as the password error in artboard 02 (red border, red 12px text under the input, `aria-invalid`, `aria-describedby`).
6. Accepted. On a failed submit, focus moves to the first invalid field. The banner is announced through `role="alert"`.
7. Accepted. `demoPortal.users` holds a JSON array of `{ firstName, email, passwordHash }`. The password is stored as a SHA-256 hex hash via Web Crypto (`crypto.subtle`, no new dependency). `demoPortal.session` holds `{ email }`. Only `src/auth/storage.ts` reads or writes `localStorage`.
8. Accepted. Opening `/signup` while signed in still shows the form. `/` stays the existing placeholder page.
9. Accepted. Focus style (not in the design): visible 2px outline in `#0E7C66` on inputs and buttons.
10. Accepted. On narrow screens the card is at most 400px wide and shrinks to fit, with a 16px margin.
11. Corrected. The Playwright tests for this story (DEMO-14) are written on this story's branch, as `/write-tests` says, not on a separate branch.

## Out of scope / follow-ups

- AC-9, session expiry after inactivity: DEMO-15 (Relates to DEMO-13).

## Implementation steps

1. `src/styles/tokens.css`: design values as custom properties (colours, font, radius, sizes). Import from `src/styles/global.css` and apply the font family, text colour and page background to `body`.
2. `src/auth/storage.ts`: the only module touching `localStorage`. Constants `USERS_KEY = 'demoPortal.users'` and `SESSION_KEY = 'demoPortal.session'`, plus typed `readUsers`, `addUser`, `readSession`, `writeSession` and `clearSession`. Unreadable JSON is treated as empty.
3. `src/auth/validation.ts`: `validateSignUp({ firstName, email, password })` returns per-field errors with the exact AC-5 strings.
4. `src/auth/account.ts`: `signUp()` (duplicate check → `"An account with this email already exists."`, password hash, save the user, write the session), `signOut()` (clears the session only) and `currentUser()` (session email → stored user).
5. `src/pages/SignUpPage.tsx` and `SignUpPage.css`: artboards 01 and 02. Labelled fields, helper and error text, banner, focus on the first invalid field, navigate to `/welcome` on success.
6. `src/pages/WelcomePage.tsx` and `WelcomePage.css`: artboard 03. Redirects to `/signup` with `<Navigate replace>` when there is no current user. "Sign out" calls `signOut()` and navigates to `/signup`.
7. `src/App.tsx`: add the `/signup` and `/welcome` routes.
8. Tests (DEMO-14), on this branch via `/write-tests`: page objects in `tests/pages/` and specs in `tests/` covering AC-1 to AC-8.
