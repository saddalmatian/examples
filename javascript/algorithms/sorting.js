/**
 * sorting.js — Sorting Algorithm Examples in JavaScript
 *
 * Demonstrates: bubble sort (O(n²)), quicksort (O(n log n) average),
 * and JavaScript's built-in Array.prototype.sort (Timsort in V8).
 */

"use strict";

// --- Bubble Sort ---
// Repeatedly swaps adjacent out-of-order elements.
// Simple to understand but inefficient for large arrays.
function bubbleSort(arr) {
  const a = [...arr];             // work on a copy
  for (let i = 0; i < a.length; i++) {
    let swapped = false;
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]]; // ES6 destructured swap
        swapped = true;
      }
    }
    if (!swapped) break;          // already sorted — early exit
  }
  return a;
}

// --- Quicksort ---
// Divide-and-conquer using a pivot. Average O(n log n), worst O(n²).
// Lomuto partition scheme with median-of-three pivot for better average perf.
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  // Pick median of first, middle, last as pivot (reduces worst-case likelihood)
  const mid   = Math.floor(arr.length / 2);
  const pivot = [arr[0], arr[mid], arr[arr.length - 1]]
    .sort((a, b) => a - b)[1];

  const left   = arr.filter(x => x <  pivot);
  const center = arr.filter(x => x === pivot);
  const right  = arr.filter(x => x >  pivot);

  return [...quickSort(left), ...center, ...quickSort(right)];
}

// --- Built-in Array.sort ---
// V8 uses Timsort — stable, O(n log n). Always pass a comparator for numbers.
function builtinSortExamples() {
  console.log("\n=== Built-in Array.sort ===");

  // Numbers — provide a numeric comparator
  const nums = [10, 1, 5, 2, 8, 3];
  console.log("Ascending :", [...nums].sort((a, b) => a - b));
  console.log("Descending:", [...nums].sort((a, b) => b - a));

  // Strings — default sort is fine for simple ASCII strings
  const fruits = ["banana", "apple", "cherry", "date"];
  console.log("Strings   :", [...fruits].sort());

  // Objects — sort by a property
  const people = [
    { name: "Charlie", age: 35 },
    { name: "Alice",   age: 28 },
    { name: "Bob",     age: 22 },
  ];
  console.log("By age    :", people.sort((a, b) => a.age - b.age)
    .map(p => `${p.name}(${p.age})`));

  // Stable sort example — items with equal keys keep original relative order
  const tasks = [
    { priority: 1, name: "A" },
    { priority: 2, name: "B" },
    { priority: 1, name: "C" },
  ];
  console.log("Stable by priority:", tasks.sort((a, b) => a.priority - b.priority)
    .map(t => `${t.name}(${t.priority})`));
}

// --- Performance comparison ---
function benchmark(label, fn, arr) {
  const start = performance.now();
  fn(arr);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`${label.padEnd(20)}: ${ms} ms`);
}

// --- Demo ---
const sample = Array.from({ length: 10 }, () => Math.floor(Math.random() * 100));
console.log("Original    :", sample);
console.log("Bubble sort :", bubbleSort(sample));
console.log("Quick sort  :", quickSort(sample));
console.log("Built-in    :", [...sample].sort((a, b) => a - b));

builtinSortExamples();

// Perf test on 5 000 elements
const big = Array.from({ length: 5000 }, () => Math.random());
console.log("\n=== Performance (5 000 elements) ===");
benchmark("bubbleSort",  bubbleSort, big);
benchmark("quickSort",   quickSort,  big);
benchmark("Array.sort",  a => [...a].sort((x, y) => x - y), big);
