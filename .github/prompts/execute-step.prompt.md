---
description: "Execute instructions from the current GitHub Issue step"
agent: tdd-developer
tools: ['search', 'read', 'edit', 'execute', 'web', 'todo']
---

Execute the current exercise step from the GitHub Issue.

Reference workflow utilities and Git workflow from: [copilot-instructions.md](../copilot-instructions.md)

## Issue Resolution

Issue number (optional): ${input:issue-number:Leave blank to auto-detect the exercise issue}

If no issue number was provided:
- Run `gh issue list --state open` to list open issues
- Find the issue with "Exercise:" in the title
- Use that issue number for all subsequent steps

Get the full issue content including comments:
```
gh issue view <issue-number> --comments
```

## Step Execution

1. Parse the issue body and comments to identify the **latest step** to execute
2. Find all `:keyboard: Activity:` sections within that step
3. Execute each activity systematically in order

## Scope Constraints

- **DO NOT** create or run Playwright UI tests in this prompt — that is handled by `/create-ui-tests` and `/run-ui-tests` which auto-switch to the `test-engineer` agent
- Follow the testing scope constraints defined in the project instructions:
  - Backend changes: Jest + Supertest only
  - Frontend component changes: React Testing Library only
- **DO NOT** commit or push any changes — that is the job of `/commit-and-push`

## After Completing Activities

Determine whether the current step requires UI test work, then provide next steps in this exact order:

**If the step requires UI workflow:**
1. `/create-ui-tests` — auto-switches to `test-engineer` to author Playwright tests
2. `/run-ui-tests` — auto-switches to `test-engineer` to execute and triage
3. `/validate-step {step-number}` — auto-switches to `code-reviewer` to verify success criteria

**If no UI workflow is required:**
1. `/validate-step {step-number}` — auto-switches to `code-reviewer` to verify success criteria

Never recommend `/validate-step` before the required UI prompts when UI work is part of the step.
