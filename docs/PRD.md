# Return Desk · Product requirements

**Version 1.1 · 10 December 2026 · Independent portfolio release for Hriday Patel**  
**Delivery state:** Working, single-reviewer browser prototype. **Decision sought:** Is the workflow ready for a moderated merchant comparison?

## Problem and audience

At the start of a shift, a reviewer opens two overdue returns. One bag has arrived without its condition report. One polo arrived in a torn wrapper, but the garment passed inspection. Both need attention. Only the polo has the evidence required by this demo merchant's refund policy. The product should help the reviewer make that distinction and record who acts next.

The primary user is a retail returns reviewer. Warehouse operations supplies receipt and inspection evidence. Finance reviews eligible refund recommendations. An operations lead handles conflicts and policy exceptions. The proposed buyer is the head of operations. These roles model a merchant workflow and await field validation.

## Outcome and boundaries

For each flagged item, produce one legible first decision with a reason, owner and time. A decision completes the review step. The customer's return may still be open. Prioritize earliest review deadline so a reviewer can explain which case came first.

The prototype begins with six seeded item-level exceptions. It ends when the destination team is identified. Intake integrations, editing warehouse evidence, team notifications, money movement, multiple reviewers, and case reopening belong to later releases. A human can request evidence or escalate even when an item would qualify for a recommendation.

## User stories and release contract

| ID | User story | Acceptance criterion |
| --- | --- | --- |
| R1 | As a reviewer, I want the most time-sensitive open case first. | Sort by due time ascending with case ID as the tie-breaker. At the seeded shift start show six open, two overdue and zero decisions. A deadline equal to the snapshot is due now. |
| R2 | As a reviewer handling an enquiry, I want to locate an item quickly. | Search ID, item and exception text without case sensitivity. Intersect with the active queue view. An empty result clears the detail panel. |
| R3 | As a reviewer, I want to understand why a recommendation is unavailable. | Display receipt, inspection and evidence. Offer a refund recommendation only when receipt is Received and inspection Passed. Enforce the same rule on submission. |
| R4 | As the next owner, I need the proposed action and rationale together. | Require a trimmed reason of 10–240 characters. Map each of the three actions to exactly one team. Require an explicit action. Capture the owner, policy and evidence with the decision. Preserve drafts when switching cases in the tab. |
| R5 | As a lead, I want consistent queue counts and a retrievable decision. | Saving moves the item to Decided, updates global totals, shows the handoff, and blocks a second decision. Offer the next open case by deadline. Reloading with storage enabled preserves the record. Label earlier records whose evidence was never captured. |
| R6 | As a reviewer evaluating a demo, I need a repeatable starting state. | Reset asks for confirmation. Confirming removes this demo's six decision keys and restores the initial view. When storage is unavailable, display a session-only notice. |

## Priority and trade-offs

| Priority | Investment | Rationale |
| --- | --- | --- |
| P0 · shipped | R1–R6, one queue, three destinations, local persistence | Together they support a complete first decision and a repeatable demonstration. Removing the evidence gate would undermine the core hypothesis. |
| P1 · conditional | Read-only intake adapter and a downstream acknowledgement | A pilot with real teams needs trusted input and evidence that a handoff reached its recipient. |
| P2 · deferred | Configurable policies, coverage calendars and multi-site routing | Requires observed policy variation and named policy owners. |
| Outside scope | Automated refunds and shopper-facing claims | These require financial authority, reconciliation and a different release decision. |

**Ordering choice.** A ₹4,290 pair of sneakers due in one hour appears below an overdue ₹2,190 polo. An earliest-deadline queue is predictable and testable. Reviewers may need a different policy for high-value or vulnerable cases. Track overrides in a pilot before adding scoring weights.

**Control choice.** The app allows escalation when evidence conflicts and always permits an evidence request. The gate only limits the positive recommendation. Finance remains responsible for authorization.

## Experience and operation

The list and detail view share a screen. The reviewer can compare the exception reason with the evidence before selecting an action. Desktop presents both panes side by side. On narrow screens the detail follows a scrollable list. Labels and explicit deadline text accompany color. The interface uses native inputs, keyboard focus indicators and a live save confirmation.

An operator opens Decided to inspect the handoff. The action is immutable through the review form. A reviewer can advance directly to the next open case. Reset or reload discards unsaved drafts. The clock in queue labels is a fixed simulation. The saved timestamp is the actual decision time. These clocks serve different purposes and must never be subtracted to estimate handling time.

## Release decision

Release the fictional-data prototype for portfolio review. Advance to merchant testing only after confirming the merchant policy and identifying a baseline workflow. The primary proposed outcome is time to a **correct first handoff**, with unsafe recommendations as a stop condition. Definitions, thresholds and trade-offs are in the [pilot plan](pilot.md). The [acceptance matrix](acceptance.md) records verification scope. At an assumed ₹3,000 monthly cost and ₹300/hour, a merchant handling 600 exceptions/month would need to save 60 seconds per case to break even on staff capacity.

## Dependencies and open decisions

| Dependency or question | Owner in a pilot | Resolution gate |
| --- | --- | --- |
| What constitutes acceptable proof of receipt and inspection? | Warehouse lead | Sign off on the evidence vocabulary before selecting cases. |
| Which refunds permit advance credit or require manager review? | Finance lead | Approve a written decision table before any live trial. |
| Do decision deadlines include weekends and shift changes? | Operations lead | Use the merchant calendar before reporting overdue rates. |
| Does the merchant's current software already deliver this handoff? | Product lead | Run the baseline configuration test before integration work. |
