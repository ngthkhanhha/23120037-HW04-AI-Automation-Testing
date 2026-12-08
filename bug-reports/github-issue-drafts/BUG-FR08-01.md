# BUG-FR08-01: Checkout total is directly editable

**Feature:** FR-08 — Checkout  
**Severity:** Medium  
**Browsers:** Chromium, Google Chrome, Microsoft Edge

## Preconditions

Sign in and navigate to checkout with at least one product in the cart.

## Steps to reproduce

1. Read the calculated total on the checkout page.
2. Enter a different amount in the total field.

## Expected result

The total is calculated from the cart contents and cannot be edited directly.

## Actual result

The checkout input accepts a modified total. The data-driven case changes 100,000 to 99,999 and observes the edited value in all three browsers.

**Scope note:** This UI test mocks the checkout API. It demonstrates the editable total in the client but does not establish whether the real backend recalculates the amount.

**Evidence screenshot:** `FR08-editable-checkout-total.png` (attached to this issue).
