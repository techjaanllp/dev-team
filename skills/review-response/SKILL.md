---
name: review-response
description: Handle review, test and security findings as an engineer: check, decide, fix, report. Use whenever feedback arrives.
---

# Review response

Findings are claims about the code. Test them like any other claim.

1. Read the whole list first; items often interact. Ask about anything ambiguous before editing.
2. For each, open the code and decide:

| Verdict | When | Action |
|---|---|---|
| Accept | real problem | fix, with a test if behavior was wrong |
| Decline | incorrect, breaks something, unsupported on a target, or contradicts an agreed decision | explain with code or test evidence |
| Question scope | asks to build what nothing uses | propose removal or leave it out |
| Escalate | changes architecture or the spec | send to the lead |

3. Fix security and breakage first, then quick items, then larger ones, rerunning tests between them.
4. Reply per item: fixed (where), declined (why) or waiting (on what). Keep it factual; no flattery, no defensiveness.
