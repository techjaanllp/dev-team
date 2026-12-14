---
name: branch-delivery
description: Close out a finished branch safely: final checks, user's choice of integration, cleanup. Use when implementation and review are complete.
---

# Branch delivery

1. Rerun tests, lint and build on the final state. Red means stop and report.
2. Summarise for the user: what changed, commit count, migrations, config or release steps.
3. Ask which they want and wait:

| Choice | Then | Workspace |
|---|---|---|
| Pull request | push, describe what/why, test proof, risks | keep |
| Merge locally | update base, merge, test the merged result, delete branch | remove |
| Park it | report branch and path | keep |
| Drop it | list what will be lost, require explicit confirmation | remove |

Nothing is pushed, merged, tagged, deployed or deleted without that answer. No force-push.
