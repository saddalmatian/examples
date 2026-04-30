/**
 * arrays.ts — TypeScript Array Examples
 *
 * Demonstrates: typed arrays, generics, tuples, readonly arrays,
 * array utility functions, and type narrowing with arrays.
 */

// --- Typed Arrays ---
// TypeScript enforces element types at compile time
const numbers: number[]      = [1, 2, 3, 4, 5];
const names: Array<string>   = ["Alice", "Bob", "Carol"]; // generic form
const flags: readonly boolean[] = [true, false, true];     // immutable

// Tuple — fixed-length array with known types per position
type Coordinate = [number, number];
type NamedPoint = [string, number, number]; // name, x, y

const origin: Coordinate = [0, 0];
const point:  NamedPoint  = ["P1", 3, 4];
const [label, px, py] = point;              // destructuring with inferred types
console.log(`${label} = (${px}, ${py})`);

// --- Generic utility functions ---
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

function last<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}

function chunk<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

function unique<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

function zip<A, B>(a: A[], b: B[]): [A, B][] {
  const len = Math.min(a.length, b.length);
  return Array.from({ length: len }, (_, i) => [a[i], b[i]]);
}

console.log("\n=== Generic Utilities ===");
console.log("first:", first(numbers));
console.log("last :", last(names));
console.log("chunk:", chunk([1, 2, 3, 4, 5, 6], 2));
console.log("unique:", unique([1, 2, 2, 3, 3, 3]));
console.log("zip  :", zip([1, 2, 3], ["a", "b", "c"]));

// --- Typed map / filter / reduce ---
console.log("\n=== map / filter / reduce ===");

const doubled: number[] = numbers.map((n): number => n * 2);
const evens:   number[] = numbers.filter((n): n is number => n % 2 === 0);
const sum:     number   = numbers.reduce((acc, n) => acc + n, 0);

console.log("doubled:", doubled);
console.log("evens  :", evens);
console.log("sum    :", sum);

// --- Record and object arrays ---
interface User {
  id:    number;
  name:  string;
  email: string;
  active: boolean;
}

const users: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com", active: true  },
  { id: 2, name: "Bob",   email: "bob@example.com",   active: false },
  { id: 3, name: "Carol", email: "carol@example.com", active: true  },
];

// TypeScript knows the return type of map/filter from the element type
const activeNames: string[] = users
  .filter(u => u.active)
  .map(u => u.name);
console.log("\nActive users:", activeNames);

// Index by id using reduce — result type is inferred as Record<number, User>
const userById = users.reduce<Record<number, User>>((acc, u) => {
  acc[u.id] = u;
  return acc;
}, {});
console.log("User #2:", userById[2]);

// --- Readonly and immutability ---
console.log("\n=== Readonly Arrays ===");

function processFlags(arr: ReadonlyArray<boolean>): number {
  // arr.push(true); // ← compile error: Property 'push' does not exist
  return arr.filter(Boolean).length;
}
console.log("True count:", processFlags(flags));

// --- Type guards with arrays ---
function isStringArray(arr: unknown[]): arr is string[] {
  return arr.every(item => typeof item === "string");
}

const mixed: unknown[] = ["hello", "world"];
if (isStringArray(mixed)) {
  // TypeScript now knows mixed is string[] inside this block
  console.log("\nUpper:", mixed.map(s => s.toUpperCase()));
}
