# Return Desk

**A decision queue for retail returns that need a human review.** Open a case, inspect its evidence, and leave the next team a decision they can act on.

Independent BA / product management portfolio case for Hriday Patel · December 2026 · Working browser prototype

[Open the live demo](https://hriday9559.github.io/return-desk/) · [Read the PRD](docs/PRD.md) · [Download the printable PRD](docs/Return-Desk-PRD.pdf)

## Decision for a hiring review

**Recommendation:** proceed to a merchant comparison before investing in integrations. Existing returns products already support review queues. The narrower bet is that a reviewer can identify the right next owner faster when inspection evidence and policy are visible together. A first decision can be faster and still be wrong, so accuracy and unsafe recommendations gate the pilot.

**What could kill the idea:** the merchant can configure the same workflow in its current tool, the delay happens before evidence arrives, or the labor savings cannot cover the cost. At an illustrative ₹3,000 monthly cost and 45 seconds saved per exception, break-even is 800 exceptions per month at ₹300/hour. The six sample cases demonstrate behavior. Business impact awaits fieldwork.

[Compare the same cases in a spreadsheet](research/baseline.csv) · [Merchant interview guide and grading rubric](research/field-study.md) · [Hiring review and changes](docs/hiring-review.md)

## Try it in 90 seconds

For offline use, [download the standalone app](https://raw.githubusercontent.com/hriday9559/return-desk/main/index.html) and open the saved HTML file in a browser. On GitHub, the download button on the [app source](index.html) also saves a copy. No installation, sign-in, build, or sample data import is required.

1. Open **RD-1042, Canvas weekender**. It is three hours overdue. The warehouse received it, but the inspection is still pending. See why the refund recommendation is unavailable.
2. Choose **Request evidence** and enter “Please attach the condition report for the received bag.” Record the decision. The warehouse handoff appears with its reason and timestamp. The overdue count falls from two to one.
3. Select **Review next open case** to open **RD-1047, Merino polo**. Its damaged outer wrap triggered review, but the item passed inspection. Recommend a refund and read the handoff to finance.
4. Reload and select **Decided** to revisit both records. **Reset demo** restores the original shift.

## Read the case

| Reader's question | Artifact |
| --- | --- |
| What did the evidence establish? | [Discovery and source notes](docs/discovery.md) |
| Who needs this, and what must it do? | [PRD](docs/PRD.md) · [Printable PDF](docs/Return-Desk-PRD.pdf) |
| Which rules govern a decision? | [Workflow, decision table and technical handoff](docs/workflow.md) |
| How would we know it helps? | [Pilot, measurement and release plan](docs/pilot.md) |
| What was tested? | [Acceptance matrix](docs/acceptance.md) and [executable checks](tests/rules.test.cjs) |

## Product decision

A pending inspection can justify asking for evidence. A completed inspection can support a finance recommendation. Collapsing both into one “received” status would allow the same action in two materially different situations. The prototype makes those two facts visible and applies the rule again when the reviewer submits.

Six fictional cases exercise the policy. The fixed clock makes queue ordering reproducible. Saved decisions live in one browser. The project models the first handoff only. A merchant retains control of stock and money in its existing systems.

## Reproduce the checks

From this directory, run `node --test tests/rules.test.cjs` with Node.js 22 or later. For a stable browser-storage origin, run `python3 -m http.server 8000` and open `http://localhost:8000`. The HTML also works directly from disk. Browser policies can affect persistence for downloaded files.

Research uses published material. Pilot targets are proposed. No merchant interview, live integration, or measured business impact is claimed. The implementation and documentation were prepared with AI assistance.

For browser acceptance, serve the project on a dedicated test origin, open `/tests/browser.html`, and select **Run browser checks**. Each run uses a separate temporary storage namespace and removes its own records. The suite includes a 375 px layout check.
