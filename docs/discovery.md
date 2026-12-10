# Discovery brief · Returns that need review

## Decision

Build a prototype for the first operational handoff after a return is flagged. Existing platforms establish that merchants review exceptions and inspect returned goods. The commercial case depends on an unanswered question: can a focused queue improve handoffs for a merchant that already owns returns software?

## Evidence register

Desk review completed 10 December 2026. Sources were selected for direct descriptions of return workflows, an India-relevant operations system, and published market context. This is a purposive sample. Vendor instructions establish supported capabilities. They cannot measure how often staff use them or how much time they take.

| Source | Observation | Product implication | Limit |
| --- | --- | --- | --- |
| [Shopify Help · Returns and exchanges](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns) and [processing returns](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/processing-returns) | Receipt, inspection, and issuing a refund can be separate actions. | Show receipt and inspection separately. Send a recommendation to finance. | Merchants can choose different refund policies. |
| [Loop · Managing returns](https://help.loopreturns.com/en/articles/1909569) and [processing errors](https://help.loopreturns.com/en/articles/1910657) | Staff and workflows can flag returns. Processing failures can also require manual attention. | Start at a flagged case. Give the reviewer an explicit reason and a next action. | Loop already has a review queue. Queue existence alone provides little differentiation. |
| [Unicommerce · Inbound QC](https://support.unicommerce.com/index.php/knowledge-base/image-scan-based-inbound-qc-for-return-management/) | Warehouse staff can use scans during return intake and record a reason when marking an item bad. | Treat inspection as a warehouse-owned input. Include an SKU mismatch case. | Optional configurations affect which evidence is available. |
| [NRF / Happy Returns · 2024 study](https://nrf.com/media-center/press-releases/nrf-and-happy-returns-report-2024-retail-returns-total-890-billion) | A survey including 249 professionals at large US retailers estimated that 16.9% of annual sales would be returned. | Returns merit operational attention. Exception frequency still requires merchant-level evidence. | US large-retailer estimate. Applying it to Indian apparel sellers or to exception volume would be unjustified. |

## Alternatives considered

| Candidate | Existing alternative | Decision |
| --- | --- | --- |
| Shopper self-service return portal | Shopify already documents this flow. | Defer. A convincing test would need shopper acquisition and merchant policies. |
| Executive returns dashboard | An export can show counts by reason. | Defer. A count alone leaves the reviewer to decide what to do next. |
| Configure an existing platform | Loop already supports a Needs Review workflow. | Strongest baseline. Use it if configuration solves handoffs at lower cost. |
| Evidence-guided handoff | A spreadsheet can approximate it with columns and validation. | Prototype. Compare to the merchant's actual queue with the same policy and case mix. |

## What we can conclude

The sources support the sequence from flagged item to inspection and review. They also show meaningful competition. They justify prototyping the decision rule and testing whether it adds value. They do not establish a gap across the market, an Indian market size, willingness to pay, or a reduction in cycle time.

The initial segment is a hypothesis: an apparel retailer with distinct warehouse and finance responsibilities and enough flagged returns to justify a daily review queue. INR examples make the scenarios concrete. The refund rule, team names, deadlines, product values and six case histories are design inputs created for this exercise.

## Questions for field validation

Recruit a returns reviewer, warehouse operator and finance approver from two distinct merchants. Ask each to reconstruct the last two exceptions using redacted records. Capture the signal that opened the case, the first owner, missing evidence, transfers, times and eventual disposition. Seek a counterexample where refund-before-receipt is intentional. Ask the lead to configure the existing tool for the same two cases before discussing a new product.

Stop discovery if teams already resolve these cases reliably in their current queue. If the costly delay occurs at carrier pickup or refund settlement, investigate that step before expanding this prototype. The [pilot plan](pilot.md) defines the test if the handoff problem survives discovery.

[Merchant interview guide](../research/field-study.md) includes disconfirming questions, required observations and an advance-or-stop decision for two merchants.
