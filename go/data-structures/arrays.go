// arrays.go — Go Slices and Arrays
//
// Demonstrates: fixed-size arrays vs slices, make(), append(), copy(),
// slice tricks, and 2D slices.
package main

import "fmt"

func main() {
// --- Fixed-size Arrays ---
// Arrays in Go have a fixed length that is part of their type.
// They are value types — assigning copies the entire array.
var arr [5]int                         // zero-valued array
arr[0], arr[1], arr[2] = 10, 20, 30
literal := [3]string{"go", "is", "fast"}
inferred := [...]float64{1.1, 2.2, 3.3} // [...] infers the length

fmt.Println("arr     :", arr)
fmt.Println("literal :", literal)
fmt.Println("inferred:", inferred)

// --- Slices — the idiomatic Go sequence ---
// Slices are a view into an underlying array. They carry a pointer,
// length, and capacity.
nums := []int{1, 2, 3, 4, 5}

// make(type, length, capacity) — allocate without initial values
s := make([]int, 3, 6)
fmt.Printf("\nmake([]int, 3, 6) → len=%d, cap=%d\n", len(s), cap(s))

// append — may allocate a new underlying array when cap is exceeded
s = append(s, 10, 20, 30)
fmt.Printf("after appending 3 items → len=%d, cap=%d → %v\n", len(s), cap(s), s)

// Variadic append to concatenate two slices
more := []int{40, 50}
s = append(s, more...)
fmt.Println("concatenated:", s)

// --- Slicing expressions ---
fmt.Println("\n=== Slicing ===")
fmt.Println("nums[1:3]  :", nums[1:3]) // [2 3]
fmt.Println("nums[:2]   :", nums[:2])  // [1 2]
fmt.Println("nums[3:]   :", nums[3:])  // [4 5]

// Full slice expression [low:high:max] controls the capacity of the result
limited := nums[1:3:4] // len=2, cap=3
fmt.Printf("full slice expr → len=%d, cap=%d\n", len(limited), cap(limited))

// --- copy — independent copy of a slice ---
fmt.Println("\n=== copy ===")
dst := make([]int, len(nums))
n := copy(dst, nums)
fmt.Printf("copied %d elements: %v\n", n, dst)
dst[0] = 999
fmt.Println("original unchanged:", nums) // not affected

// --- Slice tricks ---
fmt.Println("\n=== Slice Tricks ===")

// Delete element at index i (order-preserving)
deleteAt := func(s []int, i int) []int {
return append(s[:i], s[i+1:]...)
}
deleted := deleteAt([]int{1, 2, 3, 4, 5}, 2)
fmt.Println("delete index 2:", deleted) // [1 2 4 5]

// Insert element at index i
insertAt := func(s []int, i, val int) []int {
s = append(s, 0)
copy(s[i+1:], s[i:])
s[i] = val
return s
}
inserted := insertAt([]int{1, 2, 4, 5}, 2, 3)
fmt.Println("insert 3 at 2:", inserted) // [1 2 3 4 5]

// Reverse in-place
rev := []int{1, 2, 3, 4, 5}
for i, j := 0, len(rev)-1; i < j; i, j = i+1, j-1 {
rev[i], rev[j] = rev[j], rev[i]
}
fmt.Println("reversed:", rev)

// Filter (deduplicate with a map as a set)
withDups := []int{3, 1, 4, 1, 5, 9, 2, 6, 5, 3}
seen := make(map[int]struct{})
unique := withDups[:0] // reuse the underlying array
for _, v := range withDups {
if _, ok := seen[v]; !ok {
seen[v] = struct{}{}
unique = append(unique, v)
}
}
fmt.Println("unique:", unique)

// --- 2D Slices ---
fmt.Println("\n=== 2D Slices ===")
rows, cols := 3, 4
matrix := make([][]int, rows)
for i := range matrix {
matrix[i] = make([]int, cols)
for j := range matrix[i] {
matrix[i][j] = i*cols + j + 1
}
}
for _, row := range matrix {
fmt.Println(row)
}
}
