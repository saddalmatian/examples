//! sorting.rs — Sorting Algorithms in Rust
//!
//! Demonstrates: bubble sort, merge sort, and Rust's standard library
//! slice::sort / sort_by / sort_by_key / sort_unstable.

use std::time::Instant;

// --- Bubble Sort ---
// O(n²). Returns a sorted clone; the original is not modified.
fn bubble_sort<T: Ord + Clone>(arr: &[T]) -> Vec<T> {
    let mut a = arr.to_vec();
    let n = a.len();
    for i in 0..n {
        let mut swapped = false;
        for j in 0..n - 1 - i {
            if a[j] > a[j + 1] {
                a.swap(j, j + 1); // safe, bounds-checked swap
                swapped = true;
            }
        }
        if !swapped {
            break; // already sorted — early exit
        }
    }
    a
}

// --- Merge Sort ---
// Stable, O(n log n). Works on any Ord type via generics.
fn merge_sort<T: Ord + Clone>(arr: &[T]) -> Vec<T> {
    if arr.len() <= 1 {
        return arr.to_vec();
    }
    let mid = arr.len() / 2;
    let left  = merge_sort(&arr[..mid]);
    let right = merge_sort(&arr[mid..]);
    merge(&left, &right)
}

fn merge<T: Ord + Clone>(left: &[T], right: &[T]) -> Vec<T> {
    let mut result = Vec::with_capacity(left.len() + right.len());
    let (mut i, mut j) = (0, 0);
    while i < left.len() && j < right.len() {
        if left[i] <= right[j] {
            result.push(left[i].clone());
            i += 1;
        } else {
            result.push(right[j].clone());
            j += 1;
        }
    }
    result.extend_from_slice(&left[i..]);
    result.extend_from_slice(&right[j..]);
    result
}

// --- Standard Library Sort ---
// slice::sort      — stable, Timsort-based, O(n log n)
// slice::sort_unstable — may reorder equal elements, but faster in practice
fn stdlib_sort_examples() {
    println!("\n=== Standard Library Sort ===");

    let mut nums = vec![5, 2, 8, 1, 9, 3, 7];

    // Stable sort — preserves relative order of equal elements
    nums.sort();
    println!("sort() asc           : {:?}", nums);

    nums.sort_by(|a, b| b.cmp(a));
    println!("sort_by desc         : {:?}", nums);

    // sort_by_key — sort by a derived value
    let mut words = vec!["banana", "apple", "cherry", "fig", "date"];
    words.sort_by_key(|s| s.len());
    println!("sort_by_key(len)     : {:?}", words);

    // sort_unstable — same API, faster for types that implement Copy
    let mut nums2 = vec![5, 2, 8, 1, 9, 3, 7];
    nums2.sort_unstable();
    println!("sort_unstable asc    : {:?}", nums2);

    // Sorting structs
    #[derive(Debug, Clone)]
    struct Product { name: &'static str, price: f64 }

    let mut products = vec![
        Product { name: "Widget",    price: 9.99  },
        Product { name: "Gadget",    price: 24.99 },
        Product { name: "Doohickey", price: 4.99  },
    ];
    // sort_by with partial_cmp for f64 (which doesn't implement Ord)
    products.sort_by(|a, b| a.price.partial_cmp(&b.price).unwrap());
    println!("products by price    : {:?}", products.iter().map(|p| p.name).collect::<Vec<_>>());

    // Check if sorted
    let sorted = [1, 2, 3, 4, 5];
    println!("is_sorted            : {}", sorted.is_sorted());
}

fn benchmark<T: Ord + Clone>(label: &str, f: impl Fn(&[T]) -> Vec<T>, data: &[T]) {
    let start = Instant::now();
    let _ = f(data);
    println!("{:<20}: {:?}", label, start.elapsed());
}

fn main() {
    let sample: Vec<i32> = {
        use std::collections::hash_map::DefaultHasher;
        use std::hash::{Hash, Hasher};
        // Deterministic pseudo-random sample for reproducibility
        (0..10).map(|i: i32| {
            let mut h = DefaultHasher::new();
            i.hash(&mut h);
            (h.finish() % 100) as i32
        }).collect()
    };

    println!("Original   : {:?}", sample);
    println!("Bubble sort: {:?}", bubble_sort(&sample));
    println!("Merge sort : {:?}", merge_sort(&sample));

    let mut builtin = sample.clone();
    builtin.sort();
    println!("Built-in   : {:?}", builtin);

    stdlib_sort_examples();

    // Perf test with 5 000 elements
    let big: Vec<i32> = (0..5000).rev().collect(); // worst case for bubble sort
    println!("\n=== Performance (5 000 elements) ===");
    benchmark("bubble_sort", bubble_sort, &big);
    benchmark("merge_sort",  merge_sort,  &big);
    benchmark("slice::sort", |s| { let mut v = s.to_vec(); v.sort(); v }, &big);
}
