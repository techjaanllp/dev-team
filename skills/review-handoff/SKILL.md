---
name: review-handoff
description: Package a change so someone who did not write it can review it quickly and well. Use after each feature or fix and before merge.
---

# Review handoff

## Send
- **Intent**: two or three lines on what changed and why
- **Requirement**: the task or acceptance criteria, quoted
- **Scope**: base and head commits, or the file list without git
- **Proof**: commands and results (see `proof-of-done`)
- **Focus**: where you are least sure, platforms untested

Leave out your working history; the change should stand on its own.

## Expect back
APPROVE or CHANGES REQUIRED, with findings ranked **Critical** (wrong, unsafe, data loss, requirement missed), **Important** (fix before building on it) and **Minor**, each with location and remedy, plus what the reviewer did not check.

Small changes get reviewed too. The lead starts the reviewer.
