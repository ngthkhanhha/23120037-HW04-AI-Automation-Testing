# BUG-FR14-01: Empty category name is accepted

**Feature:** FR-14 — Admin category management  
**Severity:** Medium  
**Browsers:** Chromium, Google Chrome, Microsoft Edge

## Preconditions

Sign in to Web Admin using the seeded administrator.

## Steps to reproduce

1. Open the Categories tab.
2. Leave the new category name empty.
3. Submit the form and inspect the category list.

## Expected result

Reject the submission and do not add a category. FR-14 requires a non-empty category name.

## Actual result

The application adds a row with an empty category name. The automated row-count assertion reproduces this issue in all three browsers. The test captures evidence and removes the blank row during cleanup.

**Evidence screenshot:** `FR14-empty-category-accepted.png` (attached to this issue).
