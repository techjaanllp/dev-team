---
name: delivery-planning
description: Break an approved design into small verifiable tasks with owners, interfaces and checks, for any stack. Use when producing TASKS.md or an implementation plan.
---

# Delivery planning

The plan carries the decisions a developer joining today could not guess.

## Order the work
Thinnest end-to-end slice first (one screen, one endpoint, one table), then widen. Put risky or unknown items early. Schema and API contract precede their clients.

## Each task records
| Field | Content |
|---|---|
| Outcome | what can be demonstrated when it is finished |
| Owns | files or directories, no overlap with tasks run at the same time |
| Contract | names, signatures, endpoints and data shapes used and provided |
| Checks | tests to write with expected values, and the command that runs them |
| Platforms | targets affected |
| Order and size | dependencies; S, M or L (split L) |

## Plan-wide
Goal, chosen design, stack and versions, rules copied exactly from the spec (naming, limits, supported OS), and the riskiest untested cases with the task that will cover each.

## Check before handing over
Every requirement has a task; no task says "handle errors" without saying which and how; names agree across tasks; the plan describes decisions and does not pre-write the code.
