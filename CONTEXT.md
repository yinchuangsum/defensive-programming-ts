# Context: Defensive Programming — TypeScript / JavaScript

## What This Is

An agent skill that encodes [Tiger Style](https://github.com/tigerbeetle/tigerbeetle/blob/main/docs/TIGER_STYLE.md) defensive programming principles adapted for TypeScript/JavaScript.

## The Four Categories

1. **Assertions** — use `assert`, `asserts` type guards, custom `invariant` functions. Assert preconditions/postconditions at every boundary. Pair assertions. Min 2 assertions per function.

2. **Readability** — 70-line function limit, camelCase, no abbreviations, units in variable names, split compound conditions, state invariants positively, variables at smallest scope, comments say why.

3. **Error Handling** — Result types over exceptions where possible. Never throw in library code without extreme justification. Handle all errors — use discriminated unions for explicit error states. Crash on programmer errors (bugs), handle operational errors.

4. **Exhaustiveness** — use discriminated unions + `never` type to ensure all cases handled. Leverage TypeScript's type narrowing. Use `assertNever()` helpers.

## Language-Specific Conventions

- **camelCase** for variables and functions (not Tiger Style's snake_case)
- **PascalCase** for types and interfaces
- Use TypeScript's type system heavily (no `any`, tight `strict` mode)
- ESLint config should enforce these patterns (but this skill provides principles, not config)

## Decisions Made

- snake_case not enforced — TS/JS convention is camelCase
- "Strict Determinism" excluded — event loop is inherently non-deterministic
- Principles for agent during writing/review, not tooling-enforced

## Canonical Reference

- [TIGER_STYLE.md](https://github.com/tigerbeetle/tigerbeetle/blob/main/docs/TIGER_STYLE.md)
