// Defensive Programming — Correct Patterns

// --- Assertions ---

function invariant(condition: boolean, msg: string): asserts condition {
  if (!condition) throw new Error(`Invariant: ${msg}`);
}

function processOrder(order: { items: { price: number }[] }): number {
  assert(order.items.length > 0, "order must have items");

  const total = order.items.reduce((sum, item) => {
    assert(item.price > 0, "price must be positive");
    return sum + item.price;
  }, 0);

  assert(total > 0, "total must be positive");
  return total;
}

// --- Readability ---

// 70-line limit, camelCase, units in names
function computeLatencyStats(timestampsMs: number[]): {
  maxMs: number;
  minMs: number;
} {
  assert(timestampsMs.length > 0);

  let maxMs = timestampsMs[0];
  let minMs = timestampsMs[0];

  for (const t of timestampsMs) {
    if (t > maxMs) maxMs = t;
    if (t < minMs) minMs = t;
  }

  return { maxMs, minMs };
}

// --- Error Handling ---

type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function divide(a: number, b: number): Result<number, string> {
  if (b === 0) return { ok: false, error: "division by zero" };
  return { ok: true, value: a / b };
}

// --- Exhaustiveness ---

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

function assertNever(x: never): never {
  throw new Error(`unreachable: ${x}`);
}

function methodColor(method: HttpMethod): string {
  switch (method) {
    case "GET": return "blue";
    case "POST": return "green";
    case "PUT": return "orange";
    case "DELETE": return "red";
    default: return assertNever(method);
  }
}
