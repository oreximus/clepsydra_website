---
title: "ERP for Small Businesses: An Inventory Rollout Checklist"
excerpt: "Plan an inventory ERP rollout around item codes, opening balances, stock transfers, and a pilot your team can actually test."
author: "Clepsydra Technologies"
tags: ["ERP", "Inventory management", "Business operations"]
links:
  - label: "ERPNext documentation: Stock reconciliation"
    url: "https://docs.frappe.io/erpnext/stock-reconciliation"
  - label: "GS1: Barcodes"
    url: "https://www.gs1.org/standards/barcodes"
---
An inventory ERP rollout succeeds when your team can explain why the system says a shelf has 18 units and the count shows 16. Start with the stock movements your business already makes, then configure the software around clear rules and ownership.

## Map the work before choosing features

Write down who records a purchase receipt, who moves items between locations, who records damaged stock, and who approves adjustments. Include common exceptions like a partial delivery, a return without its original packaging, or a transfer that goes missing in transit.

For each movement, document what starts it, who can approve it, and which quantity changes at each step. An order can reserve stock before goods leave the building. A transfer might have a dispatched stage and a received stage. Those differences affect what staff can promise to a customer.

## Clean up the item list

Give every active item a unique identifier and a base unit of measure. If you buy an item in cases and sell individual pieces, record the conversion explicitly. For example, a receipt of four 12-piece cases should add 48 pieces to stock when pieces are the base unit.

Check duplicate codes, spelling variations, and whether an item needs lot or serial tracking. Use a consistent way to map supplier codes and scanned barcodes to your internal items. GS1 standards are worth reviewing when products need identifiers or barcodes that other trading partners can recognize.

## Set opening stock and pick a pilot

Count stock at an agreed cut-off time. Record location, item, quantity, and when the count took place. Assign someone to reconcile differences between the old records and the physical count. Keep the reconciliation record so you can explain why the starting balance changed.

Choose one location, one team, and a representative set of items for the pilot. Run real examples of the workflows you mapped, including an exception for each one. Useful pass criteria include:

- A partial receipt increases available stock by the quantity accepted.
- A transfer changes both warehouses at the correct stage.
- A return restores sellable stock only after inspection.
- An adjustment records a reason and the approving user.
- The team can trace a final balance back to the movements that produced it.

## Decide when you are ready to expand

At the end of each pilot day, count a sample of items and investigate differences while the events are still fresh. Classify each mismatch as a training issue, a data issue, or a workflow issue. Fix the cause before moving the next team over.

Ask a vendor to demonstrate your own examples using sample stock data. If you need separate inventory and approval rules across locations, bring those scenarios to the demo. You can also [explore Clepsydra’s management software](/management-software) to see how inventory fits alongside your other operations.
