/**
 * js_patterns.js — JavaScript Idioms and Modern Patterns
 *
 * Demonstrates: destructuring, optional chaining, nullish coalescing,
 * async/await, Promises, closures, modules pattern, and error handling.
 */

"use strict";

// =============================================================================
// Destructuring — extract values from arrays and objects concisely
// =============================================================================
console.log("=== Destructuring ===");

// Array destructuring
const [x, y, ...rest] = [1, 2, 3, 4, 5];
console.log(`x=${x}, y=${y}, rest=${rest}`);

// Object destructuring with rename and default
const user = { name: "Alice", age: 30, role: "admin" };
const { name: userName, age, role = "viewer" } = user;
console.log(`userName=${userName}, age=${age}, role=${role}`);

// Nested destructuring
const { address: { city = "Unknown" } = {} } = { address: { city: "Seattle" } };
console.log("city:", city);

// Destructuring in function parameters
function greet({ name, greeting = "Hello" }) {
  return `${greeting}, ${name}!`;
}
console.log(greet({ name: "Bob" }));


// =============================================================================
// Optional Chaining (?.) — safely access deep properties
// =============================================================================
console.log("\n=== Optional Chaining ===");

const config = { db: { host: "localhost", port: 5432 } };
console.log(config?.db?.host);           // "localhost"
console.log(config?.cache?.host);        // undefined — no error
console.log(config?.db?.connect?.());    // undefined — method doesn't exist


// =============================================================================
// Nullish Coalescing (??) — default only for null/undefined (not 0 or "")
// =============================================================================
console.log("\n=== Nullish Coalescing ===");

const port    = null ?? 3000;          // 3000
const timeout = 0    ?? 5000;          // 0  (0 is not nullish)
const label   = ""   ?? "default";    // "" (empty string is not nullish)
console.log(`port=${port}, timeout=${timeout}, label=${JSON.stringify(label)}`);

// Logical OR (||) for comparison — use ?? when 0 and "" are valid values
const portOr = 0 || 3000;             // 3000 — probably not what you want
console.log("|| with 0:", portOr, " vs ?? with 0:", 0 ?? 3000);


// =============================================================================
// Async/Await and Promises
// =============================================================================
console.log("\n=== Async/Await ===");

// Simulate async operations with Promises
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchUser(id) {
  await delay(10);                    // simulates network call
  if (id <= 0) throw new Error("Invalid user ID");
  return { id, name: `User ${id}`, email: `user${id}@example.com` };
}

// Run multiple async operations in parallel with Promise.all
async function main() {
  // Sequential — total time = sum of each delay
  const userA = await fetchUser(1);
  const userB = await fetchUser(2);
  console.log("Sequential:", userA.name, userB.name);

  // Parallel — total time = max delay (much faster)
  const [u1, u2, u3] = await Promise.all([fetchUser(1), fetchUser(2), fetchUser(3)]);
  console.log("Parallel  :", u1.name, u2.name, u3.name);

  // Promise.allSettled — doesn't short-circuit on rejection
  const results = await Promise.allSettled([fetchUser(1), fetchUser(-1), fetchUser(3)]);
  results.forEach((r, i) => {
    if (r.status === "fulfilled") console.log(`  [${i}] OK:    ${r.value.name}`);
    else                          console.log(`  [${i}] Error: ${r.reason.message}`);
  });
}


// =============================================================================
// Closures — functions that capture their surrounding scope
// =============================================================================
console.log("\n=== Closures ===");

function makeCounter(start = 0) {
  let count = start;   // `count` is captured in the closure

  return {
    increment: ()  => ++count,
    decrement: ()  => --count,
    reset:     ()  => { count = start; },
    valueOf:   ()  => count,
  };
}

const counter = makeCounter(10);
console.log(counter.increment()); // 11
console.log(counter.increment()); // 12
console.log(counter.decrement()); // 11
counter.reset();
console.log(+counter);            // 10 (uses valueOf)


// =============================================================================
// Short-circuit evaluation — concise conditional expressions
// =============================================================================
console.log("\n=== Short-circuit ===");

const isAdmin = true;
isAdmin && console.log("User has admin access");   // runs only if truthy

const displayName = null || undefined || "" || "Anonymous";
console.log("Display name:", displayName);         // "Anonymous"


// =============================================================================
// Tagged template literals — powerful string processing
// =============================================================================
console.log("\n=== Tagged Templates ===");

function highlight(strings, ...values) {
  // Interleave static strings and interpolated values
  return strings.reduce((result, str, i) =>
    result + str + (values[i] !== undefined ? `[${values[i]}]` : ""), "");
}

const item  = "coffee";
const price = 4.5;
console.log(highlight`Your ${item} costs $${price}`);


// =============================================================================
// Run the async example
// =============================================================================
main().catch(console.error);
