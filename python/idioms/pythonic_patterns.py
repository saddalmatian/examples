"""
pythonic_patterns.py — Pythonic Patterns and Idioms

Demonstrates Python-specific best practices:
  - List, dict, and set comprehensions
  - Generator expressions and generator functions
  - Context managers (with statement)
  - Decorators (function and class-based)
  - Unpacking and starred expressions
  - Walrus operator (:=)
  - dataclasses
  - Type hints
"""

from __future__ import annotations
import contextlib
import functools
import time
from dataclasses import dataclass, field
from typing import Generator, Iterable


# =============================================================================
# Comprehensions — concise collection construction
# =============================================================================
print("=== Comprehensions ===")

# List comprehension
squares = [x ** 2 for x in range(10) if x % 2 == 0]
print("Even squares:", squares)

# Dict comprehension
word_lengths = {word: len(word) for word in ["python", "is", "great"]}
print("Word lengths:", word_lengths)

# Set comprehension — automatically deduplicates
unique_mods = {x % 5 for x in range(20)}
print("Unique mod-5 values:", sorted(unique_mods))


# =============================================================================
# Generators — lazy evaluation, memory-efficient
# =============================================================================
print("\n=== Generators ===")

# Generator expression (like a list comprehension but lazy)
gen = (x ** 2 for x in range(1_000_000))   # nothing computed yet
print("First 5 from generator:", [next(gen) for _ in range(5)])


def fibonacci() -> Generator[int, None, None]:
    """Infinite Fibonacci sequence using yield."""
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b


fib = fibonacci()
first_ten_fib = [next(fib) for _ in range(10)]
print("First 10 Fibonacci:", first_ten_fib)


# =============================================================================
# Context Managers — guaranteed resource cleanup
# =============================================================================
print("\n=== Context Managers ===")

# Built-in: file handling — file is closed even if an exception is raised
with open("/dev/null", "w") as f:
    f.write("demo")
    print("File written (and auto-closed by context manager)")


# Custom context manager using contextlib.contextmanager
@contextlib.contextmanager
def timer(label: str):
    """Measures and prints wall-clock time for a code block."""
    start = time.perf_counter()
    try:
        yield                           # code inside `with` block runs here
    finally:
        elapsed = time.perf_counter() - start
        print(f"{label}: {elapsed*1000:.2f} ms")


with timer("List creation"):
    _ = list(range(100_000))


# =============================================================================
# Decorators — modify or wrap function behaviour
# =============================================================================
print("\n=== Decorators ===")


def retry(times: int = 3):
    """Decorator factory: retry a function up to `times` on exception."""
    def decorator(func):
        @functools.wraps(func)          # preserve original __name__, __doc__
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as exc:
                    print(f"  Attempt {attempt} failed: {exc}")
            raise RuntimeError(f"All {times} attempts failed")
        return wrapper
    return decorator


@retry(times=3)
def flaky_operation(fail_count: list):
    """Fails the first two calls, succeeds on the third."""
    if fail_count[0] < 2:
        fail_count[0] += 1
        raise ValueError("transient error")
    return "success"


counter = [0]
result = flaky_operation(counter)
print("flaky_operation result:", result)


# =============================================================================
# Unpacking and starred expressions
# =============================================================================
print("\n=== Unpacking ===")

first, *middle, last = [1, 2, 3, 4, 5]
print(f"first={first}, middle={middle}, last={last}")

# Swap without a temporary variable
a, b = 10, 20
a, b = b, a
print(f"After swap: a={a}, b={b}")

# Merge dicts (Python 3.9+)
defaults = {"color": "blue", "size": "medium"}
overrides = {"size": "large", "weight": "heavy"}
merged = {**defaults, **overrides}   # rightmost keys win
print("Merged dict:", merged)


# =============================================================================
# Walrus operator (:=) — assign and test in one expression (Python 3.8+)
# =============================================================================
print("\n=== Walrus Operator ===")

data = [1, 5, 3, 9, 2, 7]
if (n := len(data)) > 5:
    print(f"List is long ({n} items) — consider chunking")


# =============================================================================
# Dataclasses — boilerplate-free value objects
# =============================================================================
print("\n=== Dataclasses ===")


@dataclass(order=True)               # auto-generates __lt__, __le__, etc.
class Point:
    x: float
    y: float
    label: str = field(default="", compare=False)   # excluded from ordering

    def distance_from_origin(self) -> float:
        return (self.x ** 2 + self.y ** 2) ** 0.5


points = [Point(3, 4, "A"), Point(1, 1, "B"), Point(0, 5, "C")]
print("Points:", points)
print("Sorted:", sorted(points))
print("Distance A from origin:", points[0].distance_from_origin())


# =============================================================================
# Type hints — improve readability and enable static analysis
# =============================================================================
def greet_all(names: Iterable[str], greeting: str = "Hello") -> list[str]:
    """Return a list of greeting strings — types are checked by mypy/pyright."""
    return [f"{greeting}, {name}!" for name in names]


print("\n=== Type Hints ===")
print(greet_all(["Alice", "Bob", "Carol"]))
