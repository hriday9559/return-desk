# Workflow and implementation handoff

## Process boundary

**Current-state hypothesis.** A reviewer opens a flagged return in the order system, checks warehouse evidence, interprets the merchant policy and passes the decision to a colleague. The mechanism and cost of each transfer remain unobserved. The [source review](discovery.md) supports the operational steps.

**Proposed flow.** The queue opens with the earliest deadline selected. The reviewer reads the receipt, inspection and exception evidence on the same screen. A saved choice removes that item from the active queue and produces a record for its next owner.

```mermaid
flowchart TD
    A["Open flagged item"] --> B{"Received and inspection passed?"}
    B -->|Yes| C["Finance recommendation available"]
    B -->|No| D["Show missing prerequisite"]
    C --> E["Choose an eligible action"]
    D --> E
    E --> F{"Valid reason?"}
    F -->|No| E
    F -->|Yes| G["Record handoff and close review"]
```

## Decision table · Fictional merchant policy

| Receipt | Inspection | Request evidence | Escalate | Recommend refund |
| --- | --- | --- | --- | --- |
| Received | Passed | Warehouse operations | Operations lead | Finance review |
| Received | Pending or Failed | Warehouse operations | Operations lead | Unavailable |
| In transit | Any value | Warehouse operations | Operations lead | Unavailable |

Receipt and inspection are independent inputs. A contradictory pair such as In transit / Passed still fails the refund gate. Item value is context only. A failed inspection does not automatically deny a return. An exception owner can examine conflicting evidence.

## State and data

| Object | Fields | Source or lifetime |
| --- | --- | --- |
| Case | Stable case ID, item, exception reason, value in whole INR, due instant, receipt, inspection, evidence summary | Immutable fictional fixtures in the app |
| Decision | Action, trimmed reason, ISO decision time | Browser storage key per case under `return-desk.v1.` |
| Destination | Fixed mapping from action to team | Derived on display from the v1 policy |
| Queue status | Awaiting review or Decided | Derived from a readable, valid decision |
| Urgency | Difference between case due time and fixed shift snapshot | Derived on display, frozen for a repeatable demo |

There is one decision per item in the single-reviewer flow. The same policy checks run when writing and reading saved decisions. Invalid stored data produces a warning. A storage write error falls back to memory for the open session. A reset removes the six case keys and restores the default filters. Search and queue filters apply only to the list. Summary counts always describe the whole workspace.

## Implementation notes

The application is one HTML file with two scripts. The first contains fixtures and pure policy functions. The second links them to native controls and browser storage. The test runner loads the actual policy script from the HTML. User-entered notes are rendered as text. There are no outbound requests or credentials.

A single-browser demo has limits. Clearing browser storage loses records. The clock does not advance. Switching cases before saving discards a draft reason. Two simultaneous writers cannot obtain a transactional lock across devices. The recorded owner is a destination role and receives no notification. A production record would need the reviewer identity, policy version and the destination at the time of decision.

## Production handoff proposal

Ingest one item-level exception with a stable upstream ID and version. Reject duplicate events by source event ID. Keep receipt and inspection provenance. Expose a versioned write that checks role, policy version and current case state in one transaction. Return a conflict if a stale case is submitted. Atomically commit the decision and a delivery record. Retry downstream handoffs with the same idempotency key and surface failed deliveries to a lead.

The warehouse system owns inspection. Finance owns authorization and payment. A correction would append a superseding event with actor and reason. Retention, access policy and connector scopes need merchant approval before processing real cases.
