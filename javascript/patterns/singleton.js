/**
 * singleton.js — Singleton Pattern in JavaScript
 *
 * Demonstrates three common approaches:
 * 1. Module-level instance (ES module cache — simplest)
 * 2. Class with a static instance property
 * 3. Object literal (when you only ever need one instance)
 */

"use strict";

// =============================================================================
// Approach 1: Module-level instance
// Node.js caches module exports — require/import the same module anywhere and
// you always get the same object reference.
// =============================================================================
class AppConfig {
  #settings = { debug: false, version: "1.0.0" };

  get(key)        { return this.#settings[key]; }
  set(key, value) { this.#settings[key] = value; }
}

// Export a single instance — any file that imports this gets the same object
const appConfig = new AppConfig();
// module.exports = appConfig;  // CommonJS
// export default appConfig;    // ESM


// =============================================================================
// Approach 2: Class with static instance (explicit Singleton)
// =============================================================================
class DatabasePool {
  static #instance = null;

  #connections = [];
  #maxSize;

  // Private constructor prevents direct `new DatabasePool()`
  constructor(maxSize = 10) {
    if (DatabasePool.#instance) {
      // Return the existing instance instead of creating a new one
      return DatabasePool.#instance;
    }
    this.#maxSize = maxSize;
    DatabasePool.#instance = this;
    console.log(`DatabasePool created with maxSize=${maxSize}`);
  }

  static getInstance(maxSize = 10) {
    if (!DatabasePool.#instance) {
      new DatabasePool(maxSize);
    }
    return DatabasePool.#instance;
  }

  acquire() {
    if (this.#connections.length < this.#maxSize) {
      const conn = { id: this.#connections.length + 1 };
      this.#connections.push(conn);
      return conn;
    }
    throw new Error("Connection pool exhausted");
  }

  get size() { return this.#connections.length; }
}


// =============================================================================
// Approach 3: Object literal — simplest singleton when inheritance isn't needed
// =============================================================================
const Logger = {
  _prefix: "[APP]",

  log(message)  { console.log(`${this._prefix} LOG:   ${message}`); },
  warn(message) { console.log(`${this._prefix} WARN:  ${message}`); },
  error(message){ console.log(`${this._prefix} ERROR: ${message}`); },
};


// =============================================================================
// Demo
// =============================================================================
console.log("=== Module-level instance ===");
appConfig.set("debug", true);
// Simulating a second import: same reference
const sameConfig = appConfig;
console.log("debug via sameConfig:", sameConfig.get("debug")); // true
console.log("Same object:", appConfig === sameConfig);         // true

console.log("\n=== Class Singleton ===");
const pool1 = DatabasePool.getInstance(5);
const pool2 = DatabasePool.getInstance();          // returns existing instance
pool1.acquire();
pool1.acquire();
console.log("pool1 === pool2:", pool1 === pool2);  // true
console.log("Connections in pool2:", pool2.size);  // 2

console.log("\n=== Object Literal Singleton ===");
Logger.log("Application started");
Logger.warn("Low memory");
// Any file importing Logger gets the same object
const sameLogger = Logger;
sameLogger._prefix = "[MYAPP]";
Logger.log("Prefix was changed via reference");   // [MYAPP] LOG: ...
