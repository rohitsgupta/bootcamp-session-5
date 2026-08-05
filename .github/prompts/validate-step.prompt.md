---
description: "Validate that all success criteria for the current step are met"
agent: code-reviewer
tools: ['search', 'read', 'execute', 'web', 'todo']
---

Validate success criteria for a specific exercise step.

Reference workflow utilities from: [copilot-instructions.md](../copilot-instructions.md)

## Required Input

Step number: ${input:step-number:Enter the step number to validate (e.g. 5-0, 5-1, 5-2)}

The step number is required. If not provided, stop and ask the user for it.

## Issue Lookup

1. Use the gh CLI to find the main exercise issue:
   ```
   gh issue list --state open
   ```
   Find the issue with "Exercise:" in the title.

2. Get the full issue content with comments:
   ```
   gh issue view <issue-number> --comments
   ```

## Step Validation

1. Search through the issue body and comments for `# Step {step-number}:`
2. Extract the **Success Criteria** section from that step
3. For each criterion, check the current workspace state:
   - Read relevant source files
   - Run tests if needed to confirm behavior: `npm test`
   - Run lint if needed: `npm run lint`
4. Report a clear pass/fail status per criterion

## Output Format

Produce a checklist with status for each criterion:

```
Step {step-number} Validation

✅ Criterion 1 — [brief confirmation]
✅ Criterion 2 — [brief confirmation]
❌ Criterion 3 — [what is missing and how to fix it]
```

If all criteria pass: confirm the step is complete and suggest running `/commit-and-push`.

If any criteria fail: list specific, actionable guidance for each failing item. Do not suggest committing until all criteria pass.
