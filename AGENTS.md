# Working on tool-hire

## Tickets

Tickets are in Linear, team OPT, project "Tool hire". Not GitHub issues.
Claim a ticket by assigning it to yourself in Linear and setting it to In Progress.
An agent working a ticket from the shared backlog claims it instead by pushing a
commit called `Claim OPT-12` to the branch `agent/OPT-12`.

## Branches and commits

- Branch names look like `feat/opt-12-short-name`. An agent working a ticket
  from the shared backlog uses `agent/OPT-12` instead.
- Commit subjects start with the ticket id: `OPT-12 charge for late returns`.
  The exception is an agent's claim commit, which is called `Claim OPT-12`.

## Tests

Name tests in given/when/then style, and lay the body out the same way.
`npm test` must pass before you push.

## Pricing

Do not touch `src/legacy-pricing.js` without asking Priya first. The counter's
printed price sheet and the monthly reconciliation both depend on how it rounds.

Money is in pence everywhere. Dates are `YYYY-MM-DD` strings.

## Agent skills

### Issue tracker

Issues are tracked in Linear, team OPT, project "Tool hire", using the Linear tools; code, pull requests and CI are on GitHub. See `docs/agents/issue-tracker.md`.

### Triage labels

The default five triage labels, unchanged. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
