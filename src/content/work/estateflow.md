---
title: EstateFlow
summary: A Windows app for following rental properties, from a newly signed lease to the last outstanding payment.
category: Desktop software
repository: https://github.com/Tarang06go/EstateFlow
order: 4
stack: [Java, JavaFX, MySQL, JDBC, Maven]
---

## Following the money through a lease

A signed lease creates a schedule of monthly charges. In EstateFlow, you can open one of those charges and follow the receipts attached to it, including partial payments and voids. That same ledger feeds the portfolio view, where billed rent, collected rent and occupancy sit side by side.

## Two payments, one balance

When someone records a payment, the service locks the charge before it checks the remaining balance. Two people entering receipts at the same time each see the balance left by the previous transaction. Creating a lease and its monthly charges also happens in one transaction.

The JavaFX desktop client connects to MySQL over JDBC. Alongside the financial views, it keeps the everyday property work in reach, including inspections, maintenance requests and work orders.

[See the desktop screenshot tour](https://github.com/Tarang06go/EstateFlow#desktop-tour)
