# Defensive Programming — TypeScript / JavaScript

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-Standard-green)](https://agentskills.io)

**Tiger Style defensive programming for TypeScript and JavaScript.**

Inspired by [Tiger Style](https://github.com/tigerbeetle/tigerbeetle/blob/main/docs/TIGER_STYLE.md).

## Install

```bash
npx skills add yinchuangsum/defensive-programming-ts
```

Then tell your agent: "review this code using defensive programming principles" or "add assertions to this function."

## The Four Categories

1. **Assertions** — invariants at every boundary, pair assertions, `asserts` type guards
2. **Readability** — 70-line functions, camelCase, positive invariants, split compound conditions
3. **Error Handling** — Result types, crash on programmer errors, exhaustive error discrimination
4. **Exhaustiveness** — discriminated unions + `never`, `assertNever()` helpers

## License

MIT
