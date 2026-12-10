# Acceptance and release record

**Build:** Return Desk 1.0, 10 December 2026. **Scope:** Fictional data and one reviewer. **Result:** 19 policy and storage checks passed. Nine additional browser checks passed against the published GitHub Pages build. Merchant acceptance remains open.

## Executed checks

Run `node --test tests/rules.test.cjs` from the project folder. The suite parses both shipped scripts and executes the policy functions and storage reader extracted from the application. Storage tests use a simulated browser-storage interface.

| Requirement | Evidence from this build | Result |
| --- | --- | --- |
| R1 · Prioritization | Unique cases, seed counts, exact case order, overdue and due-now boundary | Pass |
| R2 · Retrieval | ID, item, exception, case folding, trimming, empty results and selected view | Pass |
| R3 · Gate | All six receipt × inspection combinations including contradictory evidence | Pass |
| R4 · Decision | Action-to-owner mapping, unknown action, trimmed reason at 9/10/240/241 characters, timestamp | Pass |
| R5 · Decision state | Open/decided membership, repeated decision rejection, serialized record, corrupted and policy-incompatible records | Pass |
| R6 · Degraded storage | Blocked read warns, session copy is retrievable | Pass for storage logic |

## Browser acceptance script

Run with a fresh workspace. The [browser acceptance harness](../tests/browser.html) ran on the published build. It passed nine assertions covering initial counts, refund gating, warehouse handoff, queue ordering, finance handoff, persistence after reload, empty search, cancelled reset and confirmed reset. This exercises U01–U06. U07–U09 remain manual scenarios.

| Case | Steps | Expected observation |
| --- | --- | --- |
| U01 · Blocked recommendation | Select RD-1042. Read the evidence. Open the action menu. | Refund option disabled, missing inspection explained. |
| U02 · Handoff | Request evidence on RD-1042 with a valid note. | Decided view opens with Warehouse operations, entered text and a timestamp. Counts are 5 open, 1 overdue and 1 decided. |
| U03 · Eligible path | Select Awaiting review, RD-1047, Recommend refund. Enter a valid rationale and save. | Next owner is Finance review. Counts become 4, 0 and 2. No financial transaction occurs. |
| U04 · Empty search | Search for a nonexistent ID. Clear search. | No matching rows and no detail action while empty. Entries reappear when cleared. |
| U05 · Persistence | Reload on the same origin with browser storage enabled. Select Decided. | Both prior decisions and their original reasons remain visible. |
| U06 · Reset controls | Select Reset demo and cancel. Repeat and confirm. | Cancel preserves both records. Confirm restores 6 / 2 / 0 and the default view. |
| U07 · Small screen and keyboard | At 375 px width, traverse search, filter, case, action and note by keyboard. | No horizontal clipping. Visible focus. Selected case heading receives focus. |
| U08 · Storage failure | Deny browser storage and record a valid decision. Reload. | Session-only warning appears. The decision is readable before reload. |
| U09 · Escalation | Reset. Open RD-1053, select Escalate and describe the SKU discrepancy. | Operations lead receives the recorded destination. |

## Known limits and disposition

The live browser run confirmed both handoff paths and persistence. Mobile layout, keyboard-only navigation, screen-reader behavior and storage-denial behavior in a real browser still need manual review before a facilitated user study. Release is suitable as a portfolio prototype. Shared merchant deployment needs authoritative evidence, transactional writes, access controls and a downstream delivery audit as described in the [handoff](workflow.md).
