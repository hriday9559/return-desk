# Validation, measurement and release plan

## Hypothesis

Putting receipt, inspection and a mandatory destination in one view will reduce time to a correct first handoff. The plausible failure is faster routing to the wrong team. A second risk is simply recreating a workflow the merchant already has.

## Baseline and design

First observe the current queue and obtain a policy answer key from the warehouse and finance leads. Use redacted, closed returns, balanced across missing evidence, eligible recommendations and genuine conflicts. Allow multiple correct actions when policy supports them. Lock the answer key before sessions.

For a directional pilot, recruit six reviewers across two merchants. Prepare two matched sets of eight cases. Each reviewer handles one set in their existing tool and one in Return Desk. Rotate both order and set assignment to reduce practice effects. Collect elapsed time from opening a case to its first committed decision, the proposed owner and the cited evidence. Have a policy reviewer grade de-identified outcomes without the tool label. Use consistent clocks. Record training time separately.

## Metrics and decision rule

| Metric | Definition | Proposed gate |
| --- | --- | --- |
| Time to correct handoff | For each reviewer and condition, take the median elapsed seconds among correctly routed cases. Compute the paired percentage reduction from baseline, then the median across reviewers. | At least 20% lower, with improvement for at least four of six reviewers. |
| Correct first handoff | First decisions with acceptable action, owner and evidence rationale divided by all assigned tasks. Count skipped and timed-out tasks as incorrect. | Prototype correctness at least baseline. Report counts as well as rates. |
| Unsafe recommendation | Count refund recommendations without both required facts. Include attempted bypasses separately from committed decisions. | Zero committed unsafe recommendations. Stop and inspect any occurrence. |
| Staff effort shifted downstream | Warehouse or finance sends a first handoff back because evidence or rationale is inadequate, divided by reviewed handoffs. | No increase in the observed return-to-sender rate. Verify in shadow use. |

Predefine a five-minute task timeout. Report missing and timed-out tasks by condition. If a reviewer has no correct cases in either condition, the paired speed result is undefined. Report the failure and withhold a positive speed decision. A small sample can guide iteration. It cannot establish a population-wide lift.

## Measurement contract for a pilot

| Event | Trigger | Required properties |
| --- | --- | --- |
| case_opened | Reviewer starts assigned task | Session, condition, pseudonymous reviewer, case ID, task ID, monotonic start time |
| decision_recorded | First accepted submission | Same task ID, action, destination, receipt and inspection at decision, elapsed seconds, policy version |
| task_graded | Independent reviewer grades the handoff | Task ID, correct flag, unsafe flag, grading reason code |
| handoff_returned | Downstream owner requests rework | Decision ID, reason code, time |

Join by assigned task ID and retain first accepted submission. Exclude practice sessions and duplicate events. Keep the assignment roster so dropped tasks remain in the denominator. The demo sends no telemetry. An observer can capture the same fields during moderated testing without modifying the app.

## Rollout and economics

| Stage | Owner | Exit decision |
| --- | --- | --- |
| Desk study and prototype | Product / BA | Release sample workflow and documented rules for review. Complete. |
| Merchant discovery | Product + returns lead | Verify the bottleneck, policy, exception frequency and existing platform configuration. |
| Moderated comparison | Researcher + finance lead | Apply the proposed gates. Revise or stop if accuracy falls or the baseline performs as well. |
| Read-only shadow pilot | Engineering + operations | Compare recommendations with actual decisions. Confirm receipt freshness, role access, delivery acknowledgement and correction handling. |
| Limited operational release | Merchant lead | Approve policy and rollback. Continue payment execution in the existing system. |

**Illustrative viability check.** At 600 exceptions per month, saving 45 seconds per case releases 7.5 staff hours per month. At an assumed ₹300 per staff hour, gross time value is ₹2,250 per month before integration, training and support. These are sensitivity inputs. A small standalone subscription could be hard to justify on time savings alone. Measure actual volume, time and rework before pricing or proposing a build.

**Rollback.** During shadow use, the existing queue remains authoritative. Pause new recommendations on stale warehouse evidence, incorrect policy mapping or an unsafe recommendation. The operations lead reconciles affected case IDs in the source queue. Resume only after a corrected rule passes regression checks and the merchant policy owner signs off.

## Break-even decision

Monthly break-even volume = monthly incremental cost × 3,600 ÷ (seconds saved per case × loaded hourly staff cost). The table uses an assumed ₹3,000 monthly incremental cost and ₹300/hour. Each row is a scenario, not an observed result.

| Seconds saved per exception | Exceptions/month needed to break even | Gross monthly capacity value at 600 exceptions | Monthly value less assumed cost |
| --- | ---: | ---: | ---: |
| 15 | 2,400 | ₹750 | −₹2,250 |
| 45 | 800 | ₹2,250 | −₹750 |
| 90 | 400 | ₹4,500 | +₹1,500 |

At 600 exceptions per month, the threshold is 60 seconds saved per exception. If the merchant cannot redeploy recovered time, realized cash savings may be zero. Include integration, support and training in incremental cost. Compare with configuring the existing queue. If the merchant's observed volume, handling time and redeployable capacity cannot justify cost, end the standalone build or narrow it to configuration.

[Baseline worksheet](../research/baseline.csv) · [Observation sheet](../research/observations.csv) · [Moderator and grading guide](../research/field-study.md)
