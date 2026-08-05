---
description: "Analyze changes, generate commit message, and push to feature branch"
tools: ['read', 'execute', 'todo']
---

Commit all staged changes and push to a feature branch.

Reference Git workflow conventions from: [copilot-instructions.md](../copilot-instructions.md)

## Required Input

Branch name: ${input:branch-name:Enter the target feature branch name (e.g. feature/add-delete-endpoint)}

If no branch name was provided above, stop and ask the user for it before proceeding.

## Pre-Commit Check

If the current step includes required UI workflow, confirm that either:
- `npm run test:ui` has been run successfully in this session, **or**
- `/run-ui-tests` was completed successfully in the current chat

Do not commit if required UI tests have not been run and passed.

## Commit Workflow

1. **Analyze changes**
   ```
   git diff --staged
   git diff
   git status
   ```

2. **Generate a commit message** following conventional commit format:
   - `feat:` for new features
   - `fix:` for bug fixes
   - `chore:` for tooling, config, or non-functional changes
   - `docs:` for documentation changes
   - `test:` for test additions or changes
   - Message should be concise and describe *what* changed and *why*

3. **Create or switch to the branch** (use the branch name provided above — never commit to `main`):
   ```
   git checkout -b <branch-name>   # if branch does not exist
   git checkout <branch-name>      # if branch already exists
   ```

4. **Stage all changes:**
   ```
   git add .
   ```

5. **Commit with the generated message:**
   ```
   git commit -m "<conventional-commit-message>"
   ```

6. **Push to the specified branch:**
   ```
   git push origin <branch-name>
   ```

## Safety Rules

- **ONLY** push to the user-provided branch name
- **NEVER** push to `main` or any other branch
- **NEVER** use `--force` or `--no-verify`
- If `git push` is rejected due to diverged history, stop and report — do not rebase or reset without explicit user approval
