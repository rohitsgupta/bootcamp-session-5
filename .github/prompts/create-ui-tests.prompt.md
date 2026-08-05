---
description: "Create UI tests for required critical user journeys"
agent: test-engineer
tools: ['search', 'read', 'edit', 'execute', 'todo']
---

Create Playwright UI tests for critical user journeys.

Reference test standards and POM patterns from: [test-engineer.agent.md](../agents/test-engineer.agent.md)

## Input

Journeys to cover (optional): ${input:journeys:Leave blank to use the default set: create, edit, toggle, delete, error-state}

If no journeys were specified, use the default set:
- Create todo
- Edit todo
- Toggle todo completion
- Delete todo
- At least one core error-state flow (e.g. API failure, empty state)

## Hard Limits

- **Maximum 5 Playwright test cases** (`test(...)` / `it(...)`) for this run
- Target 3–5 total; include at least 1 error-path test within that count
- If more than 5 candidate scenarios exist, select the **highest-risk 5** and list the deferred scenarios — do not exceed the limit
- Before finishing, count the total `test(` / `it(` occurrences in authored/modified files and reduce to ≤ 5 if over the limit
- Do not claim "small scope" if the final authored count exceeds 5

## Authoring Standards

- Use stable selectors: `getByRole` → `getByLabelText` → `getByTestId` — no CSS class selectors
- Use state-based waits (`expect(...).toBeVisible()`, `expect(...).toHaveCount()`) — no `waitForTimeout`
- Each test must be isolated: set up and tear down its own data
- Apply **Page Object Model (POM)**:
  - Place reusable selectors and interaction flows in `packages/frontend/tests/ui/pages/` (create page objects if they don't exist)
  - Keep test files in `packages/frontend/tests/ui/` focused on scenario intent and assertions only
  - Do not duplicate selectors or interaction logic across test files

## Deliverable

After authoring, report:
- Files created or modified
- Total number of Playwright test cases authored
- Scenarios covered
- Any scenarios deferred due to the 5-test limit

Then suggest running `/run-ui-tests` to execute and triage the new tests.
