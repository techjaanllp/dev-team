---
name: test-first-engineering
description: Drive features, fixes and refactors from executable tests on any framework or platform. Use whenever behavior is added or changed.
---

# Test-first engineering

Professionals let a test describe the behavior before the code provides it, because a test that has never been red has not shown it can catch anything.

## The loop
| Step | Do | Exit condition |
|---|---|---|
| Specify | Turn one acceptance criterion into one small test, named for what the user or caller observes | The test compiles and runs |
| Fail | Run it | Red, and the message shows the behavior is absent (not a typo, import or setup fault) |
| Satisfy | Write just enough production code | Green |
| Tidy | Improve names and structure without changing behavior | Still green |
| Guard | Run the project's full test command | Clean; every failure is named in the report, including ones you did not cause |

If implementation slipped in ahead of its test, set it aside and rebuild it from the test so the test shapes the design.

## Pick the right level
- Pure logic: unit test (pytest, Jest/Vitest, JUnit, xUnit, XCTest, go test, cargo test, flutter test).
- Boundaries (database, HTTP, file system): integration test against a real local or in-memory instance.
- UI: component or widget test; a few end-to-end journeys with Playwright, Maestro, Detox, XCUITest, Espresso or the platform's driver.
- Legacy code with no tests: first pin current behavior with characterization tests, then change it.

## Keep tests trustworthy
- Ask "which broken line of product code would turn this red?" If none, delete the test.
- Check outcomes, not how often a stand-in was called. Replace only what you do not control: network, clock, randomness, third parties.
- No sleeps to hide timing; wait on a condition.
- Test helpers live with tests, never inside production types.

Spikes, generated files and pure configuration may skip the loop when the lead or user agrees; say so in the report. See `testing-strategy` for coverage mix.
