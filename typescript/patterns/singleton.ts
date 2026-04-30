/**
 * singleton.ts — Singleton Pattern in TypeScript
 *
 * Demonstrates:
 * 1. Classic Singleton using private constructor and static accessor
 * 2. Generic Singleton wrapper — reuse for any class
 * 3. Lazy-initialized Singleton with interface abstraction
 */

// =============================================================================
// Approach 1: Classic Singleton — private constructor + static getInstance()
// TypeScript's `private` prevents external `new` calls at compile time.
// =============================================================================
class AppSettings {
  private static instance: AppSettings | null = null;

  // Private constructor — cannot call `new AppSettings()` outside the class
  private constructor(
    public readonly env:     string,
    public readonly version: string,
    private readonly config: Record<string, unknown> = {}
  ) {}

  static getInstance(): AppSettings {
    if (!AppSettings.instance) {
      AppSettings.instance = new AppSettings(
        process.env.NODE_ENV ?? "development",
        "1.0.0",
        { maxRetries: 3, timeout: 5000 }
      );
    }
    return AppSettings.instance;
  }

  get<T>(key: string): T | undefined {
    return this.config[key] as T | undefined;
  }

  // Allow tests to reset the singleton
  static reset(): void {
    AppSettings.instance = null;
  }
}


// =============================================================================
// Approach 2: Generic Singleton wrapper
// Wraps any constructor so you don't have to modify the original class.
// =============================================================================

// Utility type: constructor function signature
type Constructor<T> = new (...args: unknown[]) => T;

function Singleton<T extends object>(BaseClass: Constructor<T>) {
  let instance: T | null = null;

  return class SingletonClass extends (BaseClass as Constructor<object>) {
    constructor(...args: unknown[]) {
      if (instance) return instance as object;
      super(...args);
      instance = this as unknown as T;
    }

    static getInstance(...args: unknown[]): T {
      if (!instance) new SingletonClass(...args);
      return instance!;
    }
  };
}

// Usage: wrap any class
class DatabaseConnection {
  readonly url: string;
  private queries = 0;

  constructor(url: string) {
    this.url = url;
    console.log(`DatabaseConnection initialized → ${url}`);
  }

  query(sql: string): string {
    this.queries++;
    return `[${this.queries}] ${this.url} → ${sql}`;
  }
}

const SingletonDB = Singleton(DatabaseConnection);


// =============================================================================
// Approach 3: Lazy-initialised Singleton with an interface
// Useful when you want to depend on an interface, not a concrete class.
// =============================================================================
interface CacheStore {
  set(key: string, value: unknown): void;
  get<T>(key: string): T | undefined;
  clear(): void;
}

class InMemoryCache implements CacheStore {
  private store = new Map<string, unknown>();

  set(key: string, value: unknown): void   { this.store.set(key, value); }
  get<T>(key: string): T | undefined        { return this.store.get(key) as T; }
  clear(): void                             { this.store.clear(); }
}

// Module-level singleton instance — lazily created on first access
let _cache: CacheStore | null = null;
function getCache(): CacheStore {
  _cache ??= new InMemoryCache();
  return _cache;
}


// =============================================================================
// Demo
// =============================================================================
console.log("=== Classic Singleton ===");
const s1 = AppSettings.getInstance();
const s2 = AppSettings.getInstance();
console.log("Same instance :", s1 === s2);          // true
console.log("env           :", s1.env);
console.log("maxRetries    :", s1.get<number>("maxRetries"));

console.log("\n=== Generic Singleton Wrapper ===");
const db1 = SingletonDB.getInstance("postgres://host:5432/app");
const db2 = SingletonDB.getInstance("ignored-url");
console.log("Same instance :", db1 === db2);         // true
console.log("URL           :", db1.url);             // postgres://host:5432/app
console.log(db1.query("SELECT 1"));

console.log("\n=== Interface-based Singleton ===");
const cacheA = getCache();
cacheA.set("user:1", { name: "Alice" });
const cacheB = getCache();
console.log("Same instance :", cacheA === cacheB);   // true
console.log("user:1        :", cacheB.get("user:1"));
