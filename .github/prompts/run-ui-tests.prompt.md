---
description: "Run UI tests and summarize failures"
agent: test-engineer
tools: ['read', 'execute', 'todo']
---

Run the Playwright UI test suite and summarize results.

Reference triage and environment standards from: [test-engineer.agent.md](../agents/test-engineer.agent.md)

## Step 1: Install Playwright Dependencies (REQUIRED)

**This step is mandatory before every test run, and must be repeated after any container rebuild.**

```
npm run test:ui:install --workspace=frontend
```

This command runs `playwright install --with-deps chromium` and includes automatic bounded remediation for the common Ubuntu/Yarn repository key issue, plus one retry.

**If this install fails:**
- Stop immediately
- Report an environment blocker with the exact failing command and the key error lines
- Do **not** attempt ad-hoc package hunting or broad OS-level troubleshooting beyond what the automated remediation covers
- Do **not** proceed to run Playwright tests after a failed dependency install

## Step 2: Ensure Application Is Running

Before running UI tests, confirm both backend and frontend servers are up. If they are not running, start them from the repo root:

```
npm start
```

Wait for both services to report ready before proceeding.

## Step 3: Run UI Tests

```
cd packages/frontend && npm run test:ui
```

Capture the complete output — do not truncate.

## Step 4: Summarize Results

Report:
- Total tests run
- Pass count
- Fail count
- Skip count (if any)

For each failure, provide:
1. Test name
2. Failure message and relevant stack trace excerpt
3. Likely root cause category:
   - **Application defect** — product code is broken; the test is correct
   - **Test defect** — the test assertion, selector, or wait strategy is wrong
   - **Environment defect** — infrastructure issue (server not running, missing dependency, port conflict)

## Step 5: Next Steps

- For **application defects**: do not modify the test — report to `tdd-developer` via `/execute-step` or note the issue clearly
- For **test defects**: fix the selector, wait, or assertion, then re-run
- For **environment defects**: resolve the infrastructure issue and re-run
- Once all tests pass: suggest running `/validate-step {step-number}` to check success criteria
