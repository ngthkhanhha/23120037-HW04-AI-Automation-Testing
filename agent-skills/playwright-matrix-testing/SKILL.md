---
name: playwright-matrix-testing
description: Create, review, and run data-driven Playwright UI suites across multiple browsers with authentic HTML reports. Use for coursework or QA tasks that require repeatable feature coverage, execution evidence, and reviewable AI-generated tests.
---

# Playwright Matrix Testing

Build a small, auditable suite from specified requirements and observed application behavior. Keep test data outside the scripts, run each requested browser/feature combination, and report measured results only.

## Workflow

1. Read the feature requirements and identify observable outcomes, preconditions, state changes, and any ambiguous behavior. Separate explicit requirements from exploratory checks.
2. Inspect the actual UI and relevant backend contract. Choose stable locators; prefer accessible roles/labels when reliable, and use scoped structural locators when the app's labels are unstable. Do not invent selectors or success criteria.
3. Draft test cases before scripting. Include positive, negative, and boundary cases where they apply. Store inputs in JSON or CSV and have each test read its data row.
4. Generate the suite in reviewable increments: one representative case, assertions and setup, additional data rows, then browser configuration and reporting. Review the generated code against the source and requirements before execution.
5. Keep state isolated. Reset only fixture state needed for the test, restore or delete records created by the suite, and avoid shared real accounts if repeated negative cases could lock them. Preserve client-side state by navigating through the app when a full reload would discard in-memory data.
6. Use multiple assertion patterns that cover route/state, visible UI, values or attributes, and captured request data as appropriate. A mocked endpoint proves only the client behavior that the mock exercises; do not claim it verifies the real backend.
7. Run every requested feature/browser pair separately when separate HTML reports are required. Assign each run a stable label and ISO timestamp before launching workers. Include `Run by: {StudentID}` and the timestamp in visible report metadata or test titles; do not rely solely on text injected into a page that a report may not preserve.
8. Inspect failed assertions and traces. Save screenshots for reproducible defects, clean up test data even after failures, and distinguish product defects from test setup, environment, and oracle errors.
9. Record the AI tool, prompt, output summary, human changes, run timestamp, test totals, browser matrix, and known gaps. Never fabricate HTML reports, commits, issue links, video links, or execution results.

## Review checklist

- Test inputs live outside the spec files and each case can be traced to a requirement or marked exploratory.
- Setup is repeatable and cleanup covers both passing and failing paths.
- Locators target the intended control and do not depend on arbitrary delays.
- Assertions check the outcome, not only that a click completed.
- The full matrix ran and report metadata is visible in the generated HTML report.
- Report totals match the actual run; limitations from mocks and unautomated cases are stated.
- Evidence and audit entries are genuine and attributable.
