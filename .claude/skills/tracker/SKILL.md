---
name: tracker
description: How to work with this team's ticket tracker (Jira) - read tickets, comment, move tickets, create linked tickets. Use whenever a step involves a ticket.
---

# Ticket tracker (Jira)

Site: `demo-portal.atlassian.net`. Use only the `atlassian` MCP tools. This is the only file that names tracker tools: changing tracker means changing this file.

- **Site id:** call `getAccessibleAtlassianResources` once and use the `cloudId` for this site.
- **Read a ticket:** `getJiraIssue` (description, status, links, issue type). Read comments with `listJiraIssueComments`.
- **Find tickets:** `searchJiraIssuesUsingJql`.
- **Comment:** `addOrEditJiraIssueComment`.
- **Move a ticket:** list the transitions first (`listJiraIssueTransitions`) and pick the one whose target status matches. Never assume a status name or id.
- **Create a ticket:** `createJiraIssue` in the same project as the ticket it relates to.
- **Link tickets:** `createJiraIssueLink` with the "Relates" link type unless told otherwise.
- If a tool is not listed directly, use `discover`, then `executeRead` or `executeWrite`.

Every comment you write ends with this line, using the developer's name from `git config user.name`:
`— written by the AI assistant, reviewed by <developer>`

Never delete tickets. If a tracker call fails, report the exact error; do not work around it.
