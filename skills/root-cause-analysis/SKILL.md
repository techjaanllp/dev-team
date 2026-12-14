---
name: root-cause-analysis
description: Diagnose defects, crashes, failing builds and performance problems on any platform before changing code. Use for every bug or unexplained behavior.
---

# Root cause analysis

A change you cannot explain is a gamble, not a fix. Diagnose, then repair.

## Workflow
1. **Capture**: exact error, stack trace, versions, device or OS, and the steps that trigger it.
2. **Reproduce**: shrink to the smallest reliable case. Intermittent? Add logging and collect more runs; look at timing, ordering, caching and shared state.
3. **Localise**: bisect by layer (UI, client logic, network, API, database, build pipeline) or by history (`git log`, `git bisect`). Inspect what crosses each boundary.
4. **Explain**: write "symptom happens because ..." and predict something observable. Run the cheapest experiment that could prove you wrong, changing one thing.
5. **Repair**: add a failing test for the cause, fix it where the bad state starts, rerun the suite and the original steps.
6. **Prevent**: look for the same mistake elsewhere; add validation or monitoring where it is cheap.

## Where to look
| Platform | Evidence sources |
|---|---|
| Web | browser console, network panel, performance profiler |
| Android / iOS | adb logcat, Xcode console and Instruments, crash reports |
| Desktop | main and renderer or UI-thread logs, OS event viewer, crash dumps |
| Server | structured logs, traces, slow-query log, resource metrics |
| Build / CI | first error in the log, tool versions, environment differences, caches |

## Stop rule
Three unsuccessful repairs mean your model of the system is wrong. Stop editing, report what was tried and observed, and ask the lead to reconsider the design.

Report cause as **confirmed** (reproduced and explained) or **suspected**.
