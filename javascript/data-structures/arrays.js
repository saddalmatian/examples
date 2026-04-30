/**
 * arrays.js — JavaScript Array Examples
 *
 * Demonstrates: creation, traversal, map/filter/reduce,
 * spread/rest, destructuring, and useful array methods.
 */

"use strict";

// --- Creation ---
const numbers   = [1, 2, 3, 4, 5];
const mixed     = [42, "hello", true, null];        // JS arrays are heterogeneous
const fromRange = Array.from({ length: 5 }, (_, i) => i + 1); // [1,2,3,4,5]
const filled    = new Array(3).fill(0);              // [0, 0, 0]

console.log("fromRange:", fromRange);
console.log("filled   :", filled);

// --- Traversal ---
console.log("\n=== Traversal ===");
numbers.forEach((n, i) => console.log(`  [${i}] = ${n}`));

// for...of — cleaner when you don't need the index
for (const n of numbers) process.stdout.write(`${n} `);
console.log();

// --- map: transform every element ---
console.log("\n=== map ===");
const squares = numbers.map(n => n ** 2);
console.log("Squares:", squares);   // [1, 4, 9, 16, 25]

// --- filter: keep elements matching a predicate ---
console.log("\n=== filter ===");
const evens = numbers.filter(n => n % 2 === 0);
console.log("Evens:", evens);       // [2, 4]

// --- reduce: fold into a single value ---
console.log("\n=== reduce ===");
const sum     = numbers.reduce((acc, n) => acc + n, 0);
const product = numbers.reduce((acc, n) => acc * n, 1);
console.log("Sum    :", sum);       // 15
console.log("Product:", product);   // 120

// Group strings by first letter using reduce
const words   = ["apple", "banana", "avocado", "blueberry", "cherry"];
const grouped = words.reduce((acc, word) => {
  const key = word[0];
  (acc[key] ??= []).push(word);     // nullish assignment — create array if absent
  return acc;
}, {});
console.log("Grouped:", grouped);

// --- Spread and Rest ---
console.log("\n=== Spread / Rest ===");
const copy    = [...numbers];                    // shallow copy
const merged  = [...numbers, ...evens];          // concatenate
const [first, second, ...rest] = numbers;        // destructuring with rest
console.log("Merged :", merged);
console.log("first=%d, second=%d, rest=%o", first, second, rest);

// --- Chaining map/filter/reduce ---
console.log("\n=== Method Chaining ===");
const result = numbers
  .filter(n => n % 2 !== 0)    // keep odds: [1, 3, 5]
  .map(n => n * 10)             // multiply:  [10, 30, 50]
  .reduce((a, b) => a + b, 0); // sum:        90
console.log("Chain result:", result);

// --- Useful array methods ---
console.log("\n=== Useful Methods ===");
console.log("find    :", numbers.find(n => n > 3));          // 4
console.log("findIndex:", numbers.findIndex(n => n > 3));    // 3
console.log("includes:", numbers.includes(3));               // true
console.log("some    :", numbers.some(n => n > 4));          // true
console.log("every   :", numbers.every(n => n > 0));         // true
console.log("flat    :", [[1, 2], [3, [4, 5]]].flat(2));     // [1,2,3,4,5]
console.log("flatMap :", numbers.flatMap(n => [n, n * 2]));  // [1,2,2,4,3,6,4,8,5,10]

// --- Sorting ---
console.log("\n=== Sorting ===");
const nums   = [10, 1, 5, 2, 8];
// NOTE: default sort is lexicographic — always provide a comparator for numbers
console.log("Default (wrong for nums):", [...nums].sort());
console.log("Numeric ascending       :", [...nums].sort((a, b) => a - b));
console.log("Numeric descending      :", [...nums].sort((a, b) => b - a));
