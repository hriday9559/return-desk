# Hiring review · Return Desk 1.1

**Hiring lens:** Associate Product Manager or Business Analyst working on operational software. The strongest case to discuss in interview is whether better first decisions justify changing an existing merchant workflow.

| # | Weakness in the original release | Change and evidence |
| --- | --- | --- |
| 1 | Published product manuals establish a workflow, but cannot establish that merchants struggle with it. | [Field study](../research/field-study.md) asks reviewers and downstream owners to reconstruct actual cases and defines when to abandon the hypothesis. Fieldwork remains open. |
| 2 | The proposed comparison with a spreadsheet was impossible to reproduce from the repo. | [Baseline CSV](../research/baseline.csv) contains the same six cases, evidence, deadlines and decision fields. A merchant pilot uses the configured incumbent. |
| 3 | One gross savings estimate gave a buyer no decision threshold. | [Pilot economics](pilot.md) shows break-even under three speeds and why the middle scenario loses ₹750/month at the assumed volume. |
| 4 | “Correct first handoff” left room for an evaluator to reward their preferred answer after seeing results. | [Grading rubric](../research/field-study.md) and [observer sheet](../research/observations.csv) specify locking acceptable routes, blinded grading and denominators. |
| 5 | Preselecting the warehouse action encouraged accidental routing. | A neutral required choice blocks submission until a reviewer selects a route. |
| 6 | A reviewer could lose their reason by checking another case. | Per-case drafts preserve both inputs while navigating within the tab. |
| 7 | Each decision forced another filter change and case search. | A saved handoff includes a next-case control. It opens the earliest outstanding deadline and moves keyboard focus. |
| 8 | A handoff could change meaning when its destination or underlying evidence changed. | New decisions store the destination, policy label and evidence at the moment of commitment. Legacy decisions disclose the missing snapshot. |
| 9 | The public test page reset the actual demo workspace. | Each run now has a unique storage prefix and removes only its test records. |
| 10 | Mobile, degraded storage and focus behavior relied on a manual checklist. | [Browser suite](../tests/browser.html) exercises a 375 px viewport, heading focus, storage denial and session recovery. Screen-reader and merchant evaluations remain open. |

**Hiring conclusion:** The repo demonstrates prioritization, workflow analysis, acceptance criteria and release verification. It supports an interview about product judgment. Primary discovery, comparative task outcomes, adoption and economic impact still require field evidence.
