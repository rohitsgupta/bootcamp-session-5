# Patterns Discovered

Purpose: Capture accumulated implementation, testing, and debugging patterns that should be reused over time.

## Pattern Template

### Pattern Name
- Context:
- Problem:
- Solution:
- Example:
- Related Files:

---

## Example Pattern

### Service initialization: empty array over null
- Context: Backend service state initialization in request handling and test setup.
- Problem: Initializing collections with null caused repeated defensive checks and brittle test conditions.
- Solution: Initialize collection state with an empty array to guarantee iterable-safe behavior and reduce null-guard logic.
- Example: Use `const todos = []` at service startup instead of `const todos = null`.
- Related Files: `packages/backend/src/app.js`, `packages/backend/__tests__/app.test.js`
