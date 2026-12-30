# Working on tool-hire

## Tickets

Tickets are in Linear, team OPT, project "Tool hire". Not GitHub issues.

## Claiming

Before you start on a ticket, claim it:

    scripts/claim.sh OPT-12

This adds your name to `docs/WHO-IS-ON-WHAT.md`. If somebody else is already on
the ticket the script says so and stops: talk to them first. Change your row to
`done` when the work is merged.

## Branches and commits

- Branch names look like `feat/opt-12-short-name`.
- Commit subjects start with the ticket id: `OPT-12 charge for late returns`.

## Tests

Name tests in given/when/then style, and lay the body out the same way.
`npm test` must pass before you push.

## Pricing

Do not touch `src/legacy-pricing.js` without asking Priya first. The counter's
printed price sheet and the monthly reconciliation both depend on how it rounds.

Money is in pence everywhere. Dates are `YYYY-MM-DD` strings.
