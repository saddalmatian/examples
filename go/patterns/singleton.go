// singleton.go — Singleton Pattern in Go
//
// Demonstrates three idiomatic approaches:
// 1. sync.Once — the canonical thread-safe singleton in Go
// 2. Package-level variable (init function)
// 3. sync.OnceValue (Go 1.21) — generic, value-returning singleton initializer
package main

import (
"fmt"
"sync"
)

// =============================================================================
// Approach 1: sync.Once — canonical Go singleton
// sync.Once.Do guarantees the function runs exactly once, even under concurrent
// access. This is the idiomatic way to lazily initialize a shared resource.
// =============================================================================

type DatabasePool struct {
dsn      string
maxConns int
}

func (p *DatabasePool) Query(sql string) string {
return fmt.Sprintf("[pool:%s] %s", p.dsn, sql)
}

var (
dbInstance *DatabasePool
dbOnce     sync.Once
)

// GetDB returns the singleton database pool, initializing it on first call.
func GetDB() *DatabasePool {
dbOnce.Do(func() {
// Expensive initialization happens only once
dbInstance = &DatabasePool{
dsn:      "postgres://localhost:5432/appdb",
maxConns: 10,
}
fmt.Println("DatabasePool initialized")
})
return dbInstance
}

// =============================================================================
// Approach 2: Package-level init — runs once automatically at program start.
// Use when the singleton is always needed (no lazy initialization required).
// =============================================================================

type AppLogger struct {
prefix string
}

func (l *AppLogger) Log(msg string) {
fmt.Printf("%s %s\n", l.prefix, msg)
}

// logger is initialized once via the init function
var logger *AppLogger

func init() {
logger = &AppLogger{prefix: "[APP]"}
}

// GetLogger returns the package-level logger singleton.
func GetLogger() *AppLogger { return logger }

// =============================================================================
// Approach 3: sync.OnceValue (Go 1.21)
// Returns a function that computes and caches a value on first call.
// =============================================================================

type Config struct {
Debug   bool
Version string
}

// getConfig is a function that returns the same *Config on every call.
var getConfig = sync.OnceValue(func() *Config {
fmt.Println("Config loaded")
return &Config{
Debug:   true,
Version: "1.0.0",
}
})

// =============================================================================
// Demo — also shows that goroutines see the same instance
// =============================================================================

func main() {
// Approach 1: sync.Once
fmt.Println("=== sync.Once Singleton ===")
db1 := GetDB()
db2 := GetDB() // returns the already-initialized instance
fmt.Println("Same pointer:", db1 == db2) // true
fmt.Println(db1.Query("SELECT 1"))

// Demonstrate thread-safety: many goroutines calling GetDB concurrently
var wg sync.WaitGroup
for i := 0; i < 5; i++ {
wg.Add(1)
go func() {
defer wg.Done()
_ = GetDB() // all goroutines get the same instance
}()
}
wg.Wait()
fmt.Println("All goroutines used the same pool")

// Approach 2: init function
fmt.Println("\n=== init() Singleton ===")
l1 := GetLogger()
l2 := GetLogger()
fmt.Println("Same pointer:", l1 == l2) // true
l1.Log("Application started")

// Approach 3: sync.OnceValue
fmt.Println("\n=== sync.OnceValue Singleton ===")
cfg1 := getConfig()
cfg2 := getConfig() // returns cached value — "Config loaded" prints once
fmt.Println("Same pointer:", cfg1 == cfg2) // true
fmt.Printf("version=%s, debug=%v\n", cfg1.Version, cfg2.Debug)
}
