---
name: team-orchestration
description: Lead playbook for running the dev-team agents: sequencing, briefing, quality gates and safe parallel work. Use when coordinating more than one agent.
---

# Team orchestration

The lead coordinates, checks and decides. Only the lead starts agents.

## Brief each agent completely
They begin with no memory. Include the task text itself, owned paths, stack and versions, relevant interfaces, commands, constraints and the report you want back.

## Developer status
| Status | Lead response |
|---|---|
| COMPLETE | verify, then review |
| COMPLETE-WITH-RISKS | resolve correctness risks first |
| NEED-INPUT | supply it to the same agent |
| STUCK | change something: more context, smaller task, stronger model, or ask the user |

## Gates per task
1. Lead reads the diff and reruns the key command.
2. Reviewer: does it match the requirement, nothing missing or extra?
3. Reviewer: is it well built?
Gate 2 and 3 in that order; open Critical or Important findings block the next task. After three rounds, ask the user. Review the whole change once at the end.

## Parallel work
Run agents together only when they share no files, no unfinished contract and probably no common cause of failure. Typical splits: web, mobile and backend behind a frozen API contract; independent failing modules; read-only investigations. Give each its own paths or worktree (`isolated-workspaces`), start them in one message, then check for conflicts and run the full suite on the combined result.
