//! singleton.rs — Singleton / Global Shared State in Rust
//!
//! Rust's ownership model means "true" singletons (mutable global state)
//! require explicit synchronization. This file shows three idiomatic patterns:
//!
//! 1. OnceLock<T>     — read-only config initialized once (std, Rust 1.70+)
//! 2. OnceLock<Mutex<T>> — mutable singleton with interior mutability
//! 3. Arc<Mutex<T>>   — reference-counted shared ownership (for async/threads)

use std::collections::HashMap;
use std::sync::{Arc, Mutex, OnceLock};
use std::thread;

// =============================================================================
// Approach 1: OnceLock<T> — initialize once, read many times
// Perfect for read-only configuration loaded at startup.
// =============================================================================

#[derive(Debug)]
#[allow(dead_code)] // fields read via Debug fmt in the demo
struct AppConfig {
    version: &'static str,
    debug:   bool,
    max_connections: usize,
}

// Static variable — lives for the entire program duration
static CONFIG: OnceLock<AppConfig> = OnceLock::new();

fn get_config() -> &'static AppConfig {
    CONFIG.get_or_init(|| {
        // Initialization happens exactly once, even under concurrent access
        println!("AppConfig initialized");
        AppConfig {
            version: "1.0.0",
            debug: false,
            max_connections: 100,
        }
    })
}


// =============================================================================
// Approach 2: OnceLock<Mutex<T>> — mutable global singleton
// Wrap in Mutex to allow mutation after initialization.
// =============================================================================

static CACHE: OnceLock<Mutex<HashMap<String, String>>> = OnceLock::new();

fn get_cache() -> &'static Mutex<HashMap<String, String>> {
    CACHE.get_or_init(|| {
        println!("Cache initialized");
        Mutex::new(HashMap::new())
    })
}

fn cache_set(key: &str, value: &str) {
    let mut map = get_cache().lock().unwrap();
    map.insert(key.to_string(), value.to_string());
}

fn cache_get(key: &str) -> Option<String> {
    let map = get_cache().lock().unwrap();
    map.get(key).cloned()
}


// =============================================================================
// Approach 3: Arc<Mutex<T>> — reference-counted shared state
// Suitable for sharing across threads where ownership is dynamic.
// Arc provides shared ownership; Mutex provides mutual exclusion.
// =============================================================================

#[derive(Debug)]
struct Counter {
    value: u64,
}

impl Counter {
    fn new() -> Self { Counter { value: 0 } }
    fn increment(&mut self) { self.value += 1; }
    fn get(&self) -> u64 { self.value }
}

fn demo_arc_mutex() {
    println!("\n=== Arc<Mutex<Counter>> ===");

    // Create a shared counter
    let counter = Arc::new(Mutex::new(Counter::new()));

    let mut handles = vec![];
    for _ in 0..5 {
        let c = Arc::clone(&counter); // cheap reference count bump
        handles.push(thread::spawn(move || {
            let mut guard = c.lock().unwrap(); // blocks until lock is acquired
            guard.increment();
            // lock released automatically when `guard` drops here
        }));
    }

    for h in handles {
        h.join().unwrap();
    }

    println!("Counter after 5 threads: {}", counter.lock().unwrap().get()); // 5
}


// =============================================================================
// Demo
// =============================================================================

fn main() {
    println!("=== OnceLock (read-only config) ===");
    let cfg1 = get_config();
    let cfg2 = get_config(); // returns the cached value — init runs only once
    println!("Same reference: {}", std::ptr::eq(cfg1, cfg2)); // true
    println!("version={}, debug={}", cfg1.version, cfg1.debug);

    println!("\n=== OnceLock<Mutex<HashMap>> ===");
    cache_set("user:1", "Alice");
    cache_set("user:2", "Bob");
    println!("user:1 = {:?}", cache_get("user:1"));
    println!("user:2 = {:?}", cache_get("user:2"));
    println!("user:3 = {:?}", cache_get("user:3")); // None

    demo_arc_mutex();
}
