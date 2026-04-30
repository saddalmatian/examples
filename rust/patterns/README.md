# Rust — Design Patterns

Design pattern implementations in Rust.

## Examples

| File | Description |
|------|-------------|
| [singleton.rs](./singleton.rs) | Singleton/shared-state pattern using `OnceLock` and `Arc<Mutex<T>>` |

## How to Run

```bash
rustc singleton.rs -o singleton && ./singleton
# or with Cargo:
cargo run
```

Requires Rust 1.70+. No external dependencies.
