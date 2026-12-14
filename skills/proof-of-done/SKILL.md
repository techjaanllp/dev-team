---
name: proof-of-done
description: Back every status claim with a command or observation made in the current task. Use before reporting, committing or handing over work.
---

# Proof of done

A report is only as good as what was actually run.

## Before writing "done"
- [ ] Each acceptance criterion checked one by one, not inferred from a green suite
- [ ] Tests, lint/analyze and build rerun after the last edit; exit codes and counts read
- [ ] The original bug steps repeated, for fixes
- [ ] The app actually launched for UI changes (browser, emulator or desktop), or marked unrun
- [ ] Diff reviewed for stray files, debug output and secrets

## Evidence each claim needs
| Claim | Evidence |
|---|---|
| Passing | this task's test output with counts |
| Builds for a target | build output for that target; one platform does not prove another |
| Fixed | reproduction now behaves correctly, and failed before the change |
| Teammate finished | you inspected their diff and reran the key command |
| Docs accurate | commands and paths tried or read in source |

## Report format
**Verified** (command and result), **Not verified** (what and why), **Failed** (output). Words like "should" or "likely" belong under Not verified.
