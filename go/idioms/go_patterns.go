// go_patterns.go — Go Idioms and Best Practices
//
// Demonstrates: goroutines, channels, select, defer, error wrapping,
// interfaces, functional options, and table-driven tests.
package main

import (
"errors"
"fmt"
"sync"
"time"
)

// =============================================================================
// Error handling — errors are values; wrap with context using %w
// =============================================================================

// Sentinel error — compare with errors.Is()
var ErrNotFound = errors.New("not found")

// Custom error type — compare with errors.As()
type ValidationError struct {
Field   string
Message string
}

func (e *ValidationError) Error() string {
return fmt.Sprintf("validation error on %q: %s", e.Field, e.Message)
}

func findUser(id int) (string, error) {
if id <= 0 {
// Wrap the sentinel with context using %w
return "", fmt.Errorf("findUser(%d): %w", id, ErrNotFound)
}
if id > 100 {
return "", fmt.Errorf("findUser: %w", &ValidationError{Field: "id", Message: "must be ≤ 100"})
}
return fmt.Sprintf("user-%d", id), nil
}

func demoErrors() {
fmt.Println("=== Error Handling ===")
for _, id := range []int{-1, 42, 200} {
name, err := findUser(id)
if err != nil {
var valErr *ValidationError
switch {
case errors.Is(err, ErrNotFound):
fmt.Printf("  id=%d → not found\n", id)
case errors.As(err, &valErr):
fmt.Printf("  id=%d → validation: %s\n", id, valErr.Message)
default:
fmt.Printf("  id=%d → unexpected error: %v\n", id, err)
}
continue
}
fmt.Printf("  id=%d → %s\n", id, name)
}
}

// =============================================================================
// defer — runs at function return, in LIFO order; great for cleanup
// =============================================================================

func demoDefer() {
fmt.Println("\n=== defer ===")

cleanup := func(name string) {
fmt.Printf("  closing %s\n", name)
}

func() {
// Deferred calls execute LIFO when the enclosing function returns
defer cleanup("database")
defer cleanup("file")
defer cleanup("network")
fmt.Println("  doing work...")
}()

// defer + recover — handle panics gracefully
safeDiv := func(a, b int) (result int, err error) {
defer func() {
if r := recover(); r != nil {
err = fmt.Errorf("recovered from panic: %v", r)
}
}()
return a / b, nil // panics if b == 0
}

r, err := safeDiv(10, 2)
fmt.Printf("  10 / 2 = %d, err = %v\n", r, err)
r, err = safeDiv(10, 0)
fmt.Printf("  10 / 0 = %d, err = %v\n", r, err)
}

// =============================================================================
// Goroutines and channels — Go's concurrency primitives
// =============================================================================

func demoGoroutines() {
fmt.Println("\n=== Goroutines & Channels ===")

// Fan-out: launch workers, collect results via a buffered channel
jobs := []int{1, 2, 3, 4, 5}
results := make(chan int, len(jobs)) // buffered — workers don't block

var wg sync.WaitGroup
for _, j := range jobs {
wg.Add(1)
go func(n int) {
defer wg.Done()
results <- n * n // square each job
}(j)
}

// Close channel once all goroutines finish
go func() {
wg.Wait()
close(results)
}()

// Drain the channel
sum := 0
for r := range results {
sum += r
}
fmt.Printf("  sum of squares [1..5]: %d\n", sum) // 55

// select — multiplex on multiple channels
ch1 := make(chan string, 1)
ch2 := make(chan string, 1)
ch1 <- "one"
ch2 <- "two"

for i := 0; i < 2; i++ {
select {
case msg := <-ch1:
fmt.Println("  received from ch1:", msg)
case msg := <-ch2:
fmt.Println("  received from ch2:", msg)
}
}

// Done channel pattern — cancellation signal
done := make(chan struct{})
go func() {
time.Sleep(10 * time.Millisecond)
close(done) // broadcasting stop to all listeners
}()
select {
case <-done:
fmt.Println("  worker cancelled via done channel")
case <-time.After(1 * time.Second):
fmt.Println("  timed out")
}
}

// =============================================================================
// Interfaces — implicit satisfaction; small, composable interfaces
// =============================================================================

type Stringer interface {
String() string
}

type Shape interface {
Area() float64
Perimeter() float64
}

type Circle struct{ Radius float64 }
type Rect   struct{ W, H float64 }

func (c Circle) Area() float64      { return 3.14159 * c.Radius * c.Radius }
func (c Circle) Perimeter() float64 { return 2 * 3.14159 * c.Radius }
func (c Circle) String() string     { return fmt.Sprintf("Circle(r=%.1f)", c.Radius) }

func (r Rect) Area() float64      { return r.W * r.H }
func (r Rect) Perimeter() float64 { return 2 * (r.W + r.H) }
func (r Rect) String() string     { return fmt.Sprintf("Rect(%.1f×%.1f)", r.W, r.H) }

func printShape(s Shape) {
// Type assertion to access optional interface
if str, ok := s.(Stringer); ok {
fmt.Printf("  %s → area=%.2f, perim=%.2f\n", str.String(), s.Area(), s.Perimeter())
}
}

func demoInterfaces() {
fmt.Println("\n=== Interfaces ===")
shapes := []Shape{Circle{5}, Rect{3, 4}, Circle{1}}
for _, s := range shapes {
printShape(s)
}
}

// =============================================================================
// Functional options — flexible, extensible API design
// =============================================================================

type ServerConfig struct {
host    string
port    int
timeout time.Duration
}

type Option func(*ServerConfig)

func WithHost(h string) Option          { return func(c *ServerConfig) { c.host = h } }
func WithPort(p int) Option             { return func(c *ServerConfig) { c.port = p } }
func WithTimeout(d time.Duration) Option { return func(c *ServerConfig) { c.timeout = d } }

func NewServer(opts ...Option) *ServerConfig {
// Start with sensible defaults
cfg := &ServerConfig{host: "localhost", port: 8080, timeout: 30 * time.Second}
for _, o := range opts {
o(cfg)
}
return cfg
}

func demoFunctionalOptions() {
fmt.Println("\n=== Functional Options ===")
s := NewServer(
WithHost("0.0.0.0"),
WithPort(9090),
WithTimeout(60*time.Second),
)
fmt.Printf("  server: %s:%d, timeout=%s\n", s.host, s.port, s.timeout)
}

// =============================================================================
// Main
// =============================================================================

func main() {
demoErrors()
demoDefer()
demoGoroutines()
demoInterfaces()
demoFunctionalOptions()
}
