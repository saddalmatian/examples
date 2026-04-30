//! arrays.rs — Rust Arrays, Vecs, and Slices
//!
//! Demonstrates: fixed-size arrays, Vec<T> (growable), slices,
//! iterators, and common collection operations.

fn main() {
    // -------------------------------------------------------------------------
    // Fixed-size arrays — size is part of the type: [T; N]
    // Stored on the stack; very efficient for small, known-size collections.
    // -------------------------------------------------------------------------
    let arr: [i32; 5] = [1, 2, 3, 4, 5];
    let zeros = [0u8; 10];          // repeat expression: [value; length]
    println!("arr     : {:?}", arr);
    println!("zeros   : {:?}", zeros);
    println!("arr[2]  : {}", arr[2]);
    println!("arr.len(): {}", arr.len());

    // -------------------------------------------------------------------------
    // Vec<T> — heap-allocated, growable array
    // The most common sequence type in Rust.
    // -------------------------------------------------------------------------
    let mut v: Vec<i32> = Vec::new();
    v.push(10);
    v.push(20);
    v.push(30);

    // Macro shorthand for creating a Vec with initial values
    let mut nums = vec![1, 2, 3, 4, 5];

    // append / extend
    nums.extend([6, 7, 8]);
    println!("\nnums after extend: {:?}", nums);

    // insert and remove
    nums.insert(0, 0);              // insert 0 at index 0
    let removed = nums.remove(4);   // remove element at index 4
    println!("after insert/remove: {:?} (removed {})", nums, removed);

    // retain keeps only elements for which the predicate is true
    let mut evens = nums.clone();
    evens.retain(|&x| x % 2 == 0);
    println!("evens only: {:?}", evens);

    // -------------------------------------------------------------------------
    // Slices — a borrowed view into a contiguous sequence
    // &[T] for immutable, &mut [T] for mutable.
    // Both arrays and Vecs can be coerced to slices.
    // -------------------------------------------------------------------------
    let slice: &[i32] = &nums[1..4]; // elements at index 1, 2, 3
    println!("\nslice [1..4]: {:?}", slice);

    // Slices support the same iterator methods as Vec
    let sum: i32 = slice.iter().sum();
    println!("slice sum: {}", sum);

    // split_at divides a slice without copying
    let (left, right) = nums.split_at(3);
    println!("split_at(3): left={:?}, right={:?}", left, right);

    // -------------------------------------------------------------------------
    // Iterators — lazy, composable, zero-cost abstractions
    // -------------------------------------------------------------------------
    println!("\n=== Iterators ===");

    let squares: Vec<i32> = (1..=5).map(|x| x * x).collect();
    println!("squares: {:?}", squares);

    let filtered: Vec<i32> = nums.iter().filter(|&&x| x > 3).copied().collect();
    println!("filtered >3: {:?}", filtered);

    let total: i32 = nums.iter().sum();
    let product: i32 = (1..=5).product();
    println!("sum={}, product 1..5={}", total, product);

    // enumerate gives (index, value) pairs
    for (i, &val) in nums.iter().enumerate().take(4) {
        println!("  nums[{}] = {}", i, val);
    }

    // chain, zip, flat_map
    let a = vec![1, 2, 3];
    let b = vec![4, 5, 6];
    let chained: Vec<_> = a.iter().chain(b.iter()).collect();
    let zipped: Vec<_>  = a.iter().zip(b.iter()).collect();
    println!("chained: {:?}", chained);
    println!("zipped : {:?}", zipped);

    // any / all / find / position
    println!("any >4      : {}", nums.iter().any(|&x| x > 4));
    println!("all > 0     : {}", nums.iter().all(|&x| x > 0));
    println!("find >4     : {:?}", nums.iter().find(|&&x| x > 4));
    println!("position >4 : {:?}", nums.iter().position(|&x| x > 4));

    // -------------------------------------------------------------------------
    // Sorting
    // -------------------------------------------------------------------------
    println!("\n=== Sorting ===");
    let mut sortable = vec![3, 1, 4, 1, 5, 9, 2, 6];
    sortable.sort();                                  // stable sort, O(n log n)
    println!("sorted asc : {:?}", sortable);
    sortable.sort_by(|a, b| b.cmp(a));               // reverse
    println!("sorted desc: {:?}", sortable);
    sortable.sort_by_key(|&x| std::cmp::Reverse(x)); // same, using key function
    println!("by key desc: {:?}", sortable);

    // dedup requires the slice to be sorted first
    sortable.sort();
    sortable.dedup();
    println!("deduped    : {:?}", sortable);
}
