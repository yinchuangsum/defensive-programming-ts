// Defensive Programming — Anti-Patterns

// --- Assertions ---

// Missing assertions — no boundary checks
function processOrderBad(order: { items: { price: number }[] }): number {
  return order.items.reduce((sum, item) => sum + item.price, 0);
  // No assertions on empty items, positive prices, or positive total
}

// Compound assertion — loses precision on failure
function processOrderBad2(order: { items: { price: number }[] }): number {
  assert(order.items.length > 0 && order.items.every((i) => i.price > 0));
  // If this fails, which condition was violated?
}

// --- Readability ---

// Abbreviated names, no units
function calc(a: number[], b: number[]) {
  let x = 0;
  for (let i = 0; i < a.length; i++) {
    x += a[i] - b[i];
  }
  return x;
}
// What does this calculate? What are the units? What's "x"?

// Negative invariant
function checkIndexBad(index: number, length: number) {
  if (index >= length) {
    throw new Error("out of bounds");
  }
  // Harder to reason about than `if (index < length)`
}

// --- Error Handling ---

// Catching everything
async function fetchUserBad(id: string) {
  try {
    return await api.getUser(id);
  } catch (e) {
    // Swallows all errors — network, auth, validation, programmer bugs
    return null;
  }
}

// --- Exhaustiveness ---

// No default / assertNever — new variant silently falls through
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number };

function areaBad(shape: Shape): number {
  switch (shape.kind) {
    case "circle": return Math.PI * shape.radius ** 2;
    case "rect": return shape.width * shape.height;
    // Adding "triangle" will compile silently and return undefined
  }
}
