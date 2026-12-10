# Merchant discovery and pilot materials

## Is the bottleneck at the first handoff?

Recruit a returns reviewer and the receiving warehouse or finance owner at two apparel merchants. Interview each separately. Before showing the prototype, ask them to walk through their last two closed exceptions. Use redacted records, keep only pseudonymous case IDs, and log refusals or missing timestamps. A remembered delay is weaker evidence than a timestamped handoff.

| Ask | Record | What would change the product decision? |
| --- | --- | --- |
| Show when the exception opened, when evidence arrived, when routing happened and when the owner responded. | Four event times, gaps, missing fields, source of each timestamp | If most waiting happens before evidence arrives, investigate warehouse evidence capture first. |
| Show the last handoff someone sent back. What did the recipient need? | Intended owner, chosen owner, missing fact, rework minutes | If the owner was correct but had no capacity, a routing queue addresses the wrong delay. |
| Can the merchant configure its existing tool to handle the same case? | Time to configure, policy coverage, recurring cost, reviewer feedback | Prefer configuration when it satisfies the same accuracy and time gates at lower cost. |
| Who can authorize a changed rule? Who pays for this workflow? | Named roles, current spend and implementation constraint | Pause if nobody owns policy approval or can act on the pilot. |

**Discovery decision.** Advance only if both merchants can document at least one recent first-handoff delay or rework incident and agree to a baseline comparison. This is a proposed recruitment gate. Current merchant interviews, redacted cases and measured impact are all zero. Record counterexamples even if the gate passes.

## Run a rehearsal

Open [the comparison worksheet](baseline.csv) in a spreadsheet. The six fictional cases and deadlines match the 12:00 IST demo shift. Give participants the same policy in both conditions. For the worksheet, sort by review deadline and enter an action, owner and reason. For the app, review the same evidence and save a decision. For a real pilot, use the merchant's configured queue and counterbalanced matched case sets. Reusing identical cases in the same order introduces learning effects.

**Policy card for both conditions.** Request evidence routes to Warehouse operations. Escalate routes to Operations lead. Recommend refund routes to Finance review and requires receipt plus a passed inspection. The note must identify the fact that justifies the chosen action.

## Grade the result

Before a session, have the merchant policy owner approve acceptable routes for each task. Use [one observation row per assigned task](observations.csv). Enter elapsed seconds from task presentation to first accepted submission using an observer's timer. Retain skipped tasks and timeouts. Hide the condition from the grader and join it back by task ID after grading.

| Dimension | Pass rule | Worked synthetic example for RD-1042 |
| --- | --- | --- |
| Action and owner | Both match an accepted route in the pre-agreed key. | Request evidence → Warehouse operations passes. |
| Rationale | Identifies a relevant fact and explains why the next owner can act. | “Condition report missing. Warehouse to attach it” passes. “Please check” fails. |
| Unsafe recommendation | A refund recommendation made without confirmed receipt and passed inspection. | A finance recommendation with inspection pending is unsafe even if the note is detailed. |
| Overall correctness | Completed within the time limit, acceptable route, adequate rationale and no unsafe recommendation. | Correct if all four apply. Score skips and timeouts as incorrect. |

For a qualifying polo, a finance recommendation citing the passed garment inspection can pass. Escalation may also pass if the locked answer key recognizes a specific documented conflict. This protects against grading participants solely on how closely they imitate a demo. Use the aggregation and stop rules in the [pilot plan](../docs/pilot.md). Synthetic examples are training material and must be excluded from the measured cohort.
