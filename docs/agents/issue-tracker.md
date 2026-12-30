# Issue tracker: Linear

Issues and specs live in Linear, team `OPT`. Use the Linear tools you have for every operation. Code, pull requests and CI are on GitHub.

This repo's issues are the ones in the project "Tool hire". Search only there, and create issues in it.

## Conventions

- **Id**: `OPT-12`. `Closes OPT-12` in a pull request body links it to the issue and closes the issue on merge.
- **Create**: in the team.
- **Read**: the issue with its description, labels, assignee, relations and sub-issues, and every comment. Comments may need a separate call.
- **Who can write**: every member of the workspace.
- **Labels**: the triage roles are issue labels. Changing one keeps the issue's other labels.
- **Status**: set "In Progress", or the team's own name for it, when you claim an issue. Linear's GitHub integration moves it from there as the pull request moves.
- **Parent**: the native sub-issue relation.
- **Blocking**: the native "blocked by" relation. A blocker is open until its status is completed or canceled.
- **Close**: comment, then set a completed status, or canceled for `wontfix`.

**PRs as a request surface: no.**

## Wayfinding operations

The map is an issue labelled `wayfinder:map`. Its tickets are sub-issues labelled `wayfinder:<type>`.

- **Frontier**: the map's open sub-issues with no assignee and no open blocker, in order.
- **Claim**: assign the issue to yourself.
- **Resolve**: comment the answer, close the issue, then add a link under the map's `## Decisions so far`.
