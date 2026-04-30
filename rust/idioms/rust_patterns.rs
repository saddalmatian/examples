//! rust_patterns.rs — Rust Idioms and Best Practices
//!
//! Demonstrates: ownership & borrowing, iterators, Result/Option,
//! traits, pattern matching, and the builder pattern.

use std::fmt;

// =============================================================================
// Ownership and Borrowing
// - Each value has a single owner.
// - Borrowing (&T) allows multiple readers OR one writer (&mut T).
// - The compiler enforces these rules at compile time — no runtime overhead.
// =============================================================================

fn demo_ownership() {
    println!("=== Ownership & Borrowing ===");

    // Move semantics — ownership transfers on assignment
    let s1 = String::from("hello");
    let s2 = s1;               // s1 is moved into s2
    // println!("{}", s1);     // ← compile error: s1 was moved
    println!("s2 = {s2}");

    // Clone for an explicit deep copy
    let s3 = s2.clone();
    println!("s2={s2}, s3={s3} (independent copies)");

    // Borrowing — pass a reference without transferring ownership
    let len = compute_length(&s2); // s2 is still valid after this call
    println!("Length of s2: {len}");

    // Mutable borrow — only one at a time
    let mut text = String::from("hello");
    append_world(&mut text);
    println!("After mutation: {text}");

    // Slices — borrow a contiguous portion of a collection
    let words = String::from("hello world");
    let first = first_word(&words);
    println!("First word: {first}");
}

fn compute_length(s: &String) -> usize { s.len() }
fn append_world(s: &mut String)        { s.push_str(", world"); }

fn first_word(s: &str) -> &str {
    // Return a slice — the borrow checker ensures `s` outlives the slice
    s.split_whitespace().next().unwrap_or("")
}


// =============================================================================
// Iterators — lazy, composable, zero-cost abstractions
// The compiler inlines and optimises iterator chains to tight loops.
// =============================================================================

fn demo_iterators() {
    println!("\n=== Iterators ===");

    let nums = vec![1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    // Chain iterator adapters — evaluated lazily
    let result: Vec<i32> = nums.iter()
        .filter(|&&x| x % 2 == 0)  // keep evens
        .map(|&x| x * x)            // square
        .take(3)                    // first three
        .collect();
    println!("filter/map/take: {:?}", result); // [4, 16, 36]

    // fold — general reduction (like reduce)
    let sum: i32 = nums.iter().fold(0, |acc, &x| acc + x);
    println!("fold (sum): {sum}");

    // flat_map — map then flatten
    let pairs: Vec<(i32, i32)> = (1..=3)
        .flat_map(|x| (1..=3).map(move |y| (x, y)))
        .collect();
    println!("flat_map pairs: {pairs:?}");

    // zip and unzip
    let keys   = vec!["a", "b", "c"];
    let values = vec![1, 2, 3];
    let zipped: Vec<_> = keys.iter().zip(values.iter()).collect();
    println!("zip: {zipped:?}");

    // Collect into a HashMap
    let map: std::collections::HashMap<_, _> =
        keys.into_iter().zip(values.into_iter()).collect();
    println!("HashMap: {map:?}");

    // scan — like fold but yields intermediate state
    let running_totals: Vec<i32> = nums.iter()
        .scan(0, |state, &x| { *state += x; Some(*state) })
        .collect();
    println!("running totals: {running_totals:?}");
}


// =============================================================================
// Result and Option — Rust's error-handling types
// No exceptions — errors are explicit, forcing callers to handle them.
// =============================================================================

#[derive(Debug)]
enum AppError {
    ParseError(std::num::ParseIntError),
    DomainError(String),
}

impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AppError::ParseError(e)   => write!(f, "parse error: {e}"),
            AppError::DomainError(msg) => write!(f, "domain error: {msg}"),
        }
    }
}

// Implement From to enable the ? operator for ParseIntError
impl From<std::num::ParseIntError> for AppError {
    fn from(e: std::num::ParseIntError) -> Self { AppError::ParseError(e) }
}

fn parse_positive(s: &str) -> Result<u32, AppError> {
    let n: i32 = s.parse()?;            // ? propagates ParseIntError via From
    if n < 0 {
        return Err(AppError::DomainError(format!("{n} is negative")));
    }
    Ok(n as u32)
}

fn demo_result_option() {
    println!("\n=== Result & Option ===");

    // Pattern match on Result
    for input in ["42", "-5", "abc", "0"] {
        match parse_positive(input) {
            Ok(n)  => println!("  {:>4} → Ok({})", input, n),
            Err(e) => println!("  {:>4} → Err({})", input, e),
        }
    }

    // Option combinators — avoid explicit None checks
    let values: Vec<Option<i32>> = vec![Some(1), None, Some(3), None, Some(5)];
    let sum: i32 = values.iter()
        .flatten()          // removes None, unwraps Some
        .sum();
    println!("sum of Some values: {sum}");

    // and_then chains operations that may fail
    let result = "10"
        .parse::<i32>()
        .ok()                           // convert Result to Option
        .and_then(|n| if n > 0 { Some(n * 2) } else { None })
        .unwrap_or(0);
    println!("and_then result: {result}");

    // unwrap_or_else — provide a fallback via closure
    let safe: i32 = "oops".parse().unwrap_or_else(|_| -1);
    println!("unwrap_or_else: {safe}");
}


// =============================================================================
// Traits — Rust's abstraction mechanism (like interfaces + generics)
// =============================================================================

trait Summary {
    fn summarize(&self) -> String;

    // Default implementation
    fn preview(&self) -> String {
        format!("{}...", &self.summarize()[..self.summarize().len().min(50)])
    }
}

struct Article { title: String, author: String, content: String }
struct Tweet   { username: String, content: String }

impl Summary for Article {
    fn summarize(&self) -> String {
        format!("{}, by {} — {}", self.title, self.author, &self.content[..20.min(self.content.len())])
    }
}

impl Summary for Tweet {
    fn summarize(&self) -> String {
        format!("{}: {}", self.username, self.content)
    }
}

// Generic function constrained by a trait bound
fn notify(item: &impl Summary) {
    println!("  Breaking news! {}", item.summarize());
}

// Same with explicit generic syntax (more flexible for multi-param bounds)
fn notify_generic<T: Summary>(item: &T) {
    println!("  [generic] {}", item.preview());
}

fn demo_traits() {
    println!("\n=== Traits ===");
    let article = Article {
        title:   "Rust is great".to_string(),
        author:  "Alice".to_string(),
        content: "Rust combines performance with safety.".to_string(),
    };
    let tweet = Tweet {
        username: "rustlang".to_string(),
        content:  "exciting new release!".to_string(),
    };
    notify(&article);
    notify(&tweet);
    notify_generic(&article);
}


// =============================================================================
// Builder Pattern — construct complex objects step by step
// =============================================================================

#[derive(Debug)]
#[allow(dead_code)] // fields read via Debug fmt in the demo
struct HttpRequest {
    method:  String,
    url:     String,
    headers: Vec<(String, String)>,
    body:    Option<String>,
    timeout: std::time::Duration,
}

#[derive(Default)]
struct HttpRequestBuilder {
    method:  String,
    url:     String,
    headers: Vec<(String, String)>,
    body:    Option<String>,
    timeout: std::time::Duration,
}

impl HttpRequestBuilder {
    fn new(method: &str, url: &str) -> Self {
        HttpRequestBuilder {
            method: method.to_string(),
            url:    url.to_string(),
            timeout: std::time::Duration::from_secs(30),
            ..Default::default()
        }
    }
    fn header(mut self, k: &str, v: &str) -> Self {
        self.headers.push((k.to_string(), v.to_string()));
        self
    }
    fn body(mut self, b: &str) -> Self {
        self.body = Some(b.to_string());
        self
    }
    fn timeout(mut self, d: std::time::Duration) -> Self {
        self.timeout = d;
        self
    }
    fn build(self) -> HttpRequest {
        HttpRequest {
            method:  self.method,
            url:     self.url,
            headers: self.headers,
            body:    self.body,
            timeout: self.timeout,
        }
    }
}

fn demo_builder() {
    println!("\n=== Builder Pattern ===");
    let req = HttpRequestBuilder::new("POST", "https://api.example.com/data")
        .header("Content-Type", "application/json")
        .header("Authorization", "Bearer <token>")
        .body(r#"{"key": "value"}"#)
        .timeout(std::time::Duration::from_secs(10))
        .build();
    println!("  {:?}", req);
}


fn main() {
    demo_ownership();
    demo_iterators();
    demo_result_option();
    demo_traits();
    demo_builder();
}
