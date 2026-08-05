# Development Memory System

## Purpose
The memory system tracks patterns, decisions, and lessons discovered during development so future work can build on what was already learned.

It is designed to improve speed, consistency, and quality in iterative workflows such as TDD, lint-driven cleanup, and debugging.

## Two Types of Memory
### 1. Persistent Memory
Persistent memory lives in [../copilot-instructions.md](../copilot-instructions.md).

Use it for stable, foundational guidance:
- Project context and architecture direction
- Development principles and workflow standards
- Testing strategy and agent responsibilities

This file should change infrequently and only when team-level behavior or expectations change.

### 2. Working Memory
Working memory lives in this directory, [.](.).

Use it for discoveries made while implementing and validating changes:
- Session outcomes and decisions
- Reusable implementation/debugging/testing patterns
- Active notes during current execution

## Directory Structure
- [session-notes.md](session-notes.md): Historical summaries of completed sessions (committed)
- [patterns-discovered.md](patterns-discovered.md): Accumulated reusable patterns (committed)
- [scratch/working-notes.md](scratch/working-notes.md): Active in-progress notes for the current session (not committed)

## When To Use Each File
### During TDD Workflow
- While writing tests and implementing fixes, capture temporary reasoning in [scratch/working-notes.md](scratch/working-notes.md).
- After finishing a cycle (red -> green -> refactor), record reusable findings in [patterns-discovered.md](patterns-discovered.md).
- At session end, add a concise summary to [session-notes.md](session-notes.md).

### During Linting Workflow
- Track issue clusters and triage notes in [scratch/working-notes.md](scratch/working-notes.md).
- If a repeated lint resolution pattern appears, document it in [patterns-discovered.md](patterns-discovered.md).
- Capture completed lint cleanup outcomes in [session-notes.md](session-notes.md).

### During Debugging Workflow
- Log hypotheses, failing scenarios, and checkpoints in [scratch/working-notes.md](scratch/working-notes.md).
- Promote validated root-cause/fix patterns into [patterns-discovered.md](patterns-discovered.md).
- Summarize final diagnosis and outcome in [session-notes.md](session-notes.md).

## How AI Uses This Memory
When these files are maintained, AI can:
- Read historical outcomes to avoid repeating failed approaches
- Reuse proven patterns for faster, context-aware implementation
- Suggest consistent fixes aligned with prior decisions
- Improve debugging speed by comparing current failures to known patterns

## Committed vs Ephemeral Notes
- [session-notes.md](session-notes.md) is for completed session summaries and is committed to git as historical record.
- [scratch/working-notes.md](scratch/working-notes.md) is for active work and is intentionally not committed.

At the end of each session, move the useful findings from [scratch/working-notes.md](scratch/working-notes.md) into [session-notes.md](session-notes.md) and/or [patterns-discovered.md](patterns-discovered.md).