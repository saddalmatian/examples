"""
singleton.py — Singleton Pattern in Python

Demonstrates three common ways to implement the Singleton pattern:
1. Module-level instance (Pythonic)
2. Class-level __new__ override
3. Thread-safe implementation using threading.Lock
"""

import threading


# =============================================================================
# Approach 1: Module-level instance (simplest, Pythonic)
# Python modules are imported once and cached — just define a module-level
# object and import it wherever needed.
# =============================================================================
class _AppConfig:
    """Stores application-wide configuration."""
    def __init__(self):
        self.debug = False
        self.db_url = "sqlite:///app.db"

app_config = _AppConfig()   # single instance created at import time


# =============================================================================
# Approach 2: __new__ override
# Overriding __new__ ensures only one instance is ever allocated.
# =============================================================================
class DatabaseConnection:
    _instance = None

    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance._initialized = False
        return cls._instance

    def __init__(self, url: str = "localhost:5432"):
        if self._initialized:
            return                      # skip re-initialization on subsequent calls
        self.url = url
        self._initialized = True
        print(f"DatabaseConnection created → {self.url}")

    def query(self, sql: str) -> str:
        return f"[DB:{self.url}] Running: {sql}"


# =============================================================================
# Approach 3: Thread-safe Singleton using a Lock
# Use when the singleton may be first accessed from multiple threads.
# =============================================================================
class ThreadSafeCache:
    _instance = None
    _lock = threading.Lock()

    def __new__(cls):
        if cls._instance is None:
            with cls._lock:             # double-checked locking
                if cls._instance is None:
                    cls._instance = super().__new__(cls)
                    cls._instance._store = {}
        return cls._instance

    def set(self, key: str, value) -> None:
        self._store[key] = value

    def get(self, key: str):
        return self._store.get(key)


# =============================================================================
# Demo
# =============================================================================
if __name__ == "__main__":
    # Approach 1 — module-level instance
    print("=== Module-level instance ===")
    from __main__ import app_config as cfg1, app_config as cfg2
    cfg1.debug = True
    print(f"cfg2.debug = {cfg2.debug}")  # True — same object
    print(f"Same object: {cfg1 is cfg2}")

    # Approach 2 — __new__
    print("\n=== __new__ Singleton ===")
    db1 = DatabaseConnection("postgres://host:5432/mydb")
    db2 = DatabaseConnection("ignored-because-already-created")
    print(f"Same object: {db1 is db2}")
    print(db1.query("SELECT 1"))

    # Approach 3 — thread-safe
    print("\n=== Thread-safe Singleton ===")
    cache1 = ThreadSafeCache()
    cache1.set("user:1", {"name": "Alice"})
    cache2 = ThreadSafeCache()
    print(f"cache2 sees user:1 → {cache2.get('user:1')}")
    print(f"Same object: {cache1 is cache2}")
