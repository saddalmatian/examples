/**
 * sorting.ts — Sorting Algorithms in TypeScript
 *
 * Demonstrates: generic bubble sort and merge sort, typed comparators,
 * and sorting complex objects with TypeScript's type system.
 */

// --- Comparator type alias ---
// A function that returns negative, zero, or positive — same contract as Array.sort
type Comparator<T> = (a: T, b: T) => number;

// Built-in numeric and string comparators
const compareNumbers: Comparator<number> = (a, b) => a - b;
const compareStrings: Comparator<string> = (a, b) => a.localeCompare(b);
const reverseOf = <T>(cmp: Comparator<T>): Comparator<T> => (a, b) => cmp(b, a);


// --- Generic Bubble Sort ---
function bubbleSort<T>(arr: T[], cmp: Comparator<T> = (a, b) => (a > b ? 1 : a < b ? -1 : 0)): T[] {
  const a = [...arr];     // non-mutating — return a sorted copy
  for (let i = 0; i < a.length; i++) {
    let swapped = false;
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (cmp(a[j], a[j + 1]) > 0) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
      }
    }
    if (!swapped) break;  // early exit if already sorted
  }
  return a;
}


// --- Generic Merge Sort ---
function mergeSort<T>(arr: T[], cmp: Comparator<T> = (a, b) => (a > b ? 1 : a < b ? -1 : 0)): T[] {
  if (arr.length <= 1) return arr;
  const mid   = Math.floor(arr.length / 2);
  const left  = mergeSort(arr.slice(0, mid), cmp);
  const right = mergeSort(arr.slice(mid),    cmp);
  return merge(left, right, cmp);
}

function merge<T>(left: T[], right: T[], cmp: Comparator<T>): T[] {
  const result: T[] = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (cmp(left[i], right[j]) <= 0) result.push(left[i++]);
    else                              result.push(right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}


// --- Typed object sorting ---
interface Product {
  name:  string;
  price: number;
  stock: number;
}

// A factory that creates a comparator from a key extractor
function byKey<T, K extends number | string>(
  key: (item: T) => K,
  direction: "asc" | "desc" = "asc"
): Comparator<T> {
  return (a, b) => {
    const ka = key(a), kb = key(b);
    const result = typeof ka === "string"
      ? (ka as string).localeCompare(kb as string)
      : (ka as number) - (kb as number);
    return direction === "asc" ? result : -result;
  };
}


// --- Demo ---
console.log("=== Bubble Sort (numbers) ===");
const nums = [5, 2, 8, 1, 9, 3, 7];
console.log("Sorted asc :", bubbleSort(nums, compareNumbers));
console.log("Sorted desc:", bubbleSort(nums, reverseOf(compareNumbers)));

console.log("\n=== Merge Sort (strings) ===");
const fruits = ["banana", "apple", "cherry", "date", "elderberry"];
console.log("Alphabetical:", mergeSort(fruits, compareStrings));
console.log("By length   :", mergeSort(fruits, (a, b) => a.length - b.length));

console.log("\n=== Sorting Objects ===");
const products: Product[] = [
  { name: "Widget",  price: 9.99,  stock: 100 },
  { name: "Gadget",  price: 24.99, stock: 5   },
  { name: "Doohickey",price: 4.99, stock: 250 },
  { name: "Thingamajig", price: 14.99, stock: 30 },
];

const byPrice    = mergeSort(products, byKey(p => p.price));
const byStock    = mergeSort(products, byKey(p => p.stock, "desc"));
const byName     = mergeSort(products, byKey(p => p.name));

console.log("By price (asc) :", byPrice.map(p => `${p.name}($${p.price})`));
console.log("By stock (desc):", byStock.map(p => `${p.name}(${p.stock})`));
console.log("By name        :", byName.map(p => p.name));

// TypeScript's built-in sort — still requires a typed comparator
console.log("\n=== Typed Array.sort ===");
const sorted: number[] = [...nums].sort(compareNumbers);
console.log("Built-in numeric sort:", sorted);
