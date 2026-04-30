// sorting.go — Sorting Algorithms in Go
//
// Demonstrates: bubble sort, merge sort, and Go's standard library
// sort.Slice / sort.Sort / slices.Sort (Go 1.21+).
package main

import (
"cmp"
"fmt"
"math/rand"
"slices"
"sort"
"time"
)

// --- Bubble Sort ---
// O(n²) comparison sort — simple to understand, not production-grade.
func bubbleSort(s []int) []int {
a := make([]int, len(s)) // work on a copy
copy(a, s)
n := len(a)
for i := 0; i < n; i++ {
swapped := false
for j := 0; j < n-1-i; j++ {
if a[j] > a[j+1] {
a[j], a[j+1] = a[j+1], a[j] // parallel assignment swap
swapped = true
}
}
if !swapped {
break // already sorted — early exit
}
}
return a
}

// --- Merge Sort ---
// Stable, O(n log n) divide-and-conquer sort.
func mergeSort(s []int) []int {
if len(s) <= 1 {
return s
}
mid := len(s) / 2
left := mergeSort(s[:mid])
right := mergeSort(s[mid:])
return merge(left, right)
}

func merge(left, right []int) []int {
result := make([]int, 0, len(left)+len(right))
i, j := 0, 0
for i < len(left) && j < len(right) {
if left[i] <= right[j] {
result = append(result, left[i])
i++
} else {
result = append(result, right[j])
j++
}
}
result = append(result, left[i:]...)
result = append(result, right[j:]...)
return result
}

// --- Standard library sort ---
// sort.Ints, sort.Strings are convenient wrappers.
// sort.Slice lets you sort any slice with a custom less function.
// slices.Sort (Go 1.21) uses a generic, type-safe API.
func stdlibSortExamples() {
fmt.Println("\n=== Standard Library Sort ===")

nums := []int{5, 2, 8, 1, 9, 3}
strs := []string{"banana", "apple", "cherry", "date"}

// Convenience helpers — modify the slice in-place
sort.Ints(nums)
sort.Strings(strs)
fmt.Println("sort.Ints   :", nums)
fmt.Println("sort.Strings:", strs)

// sort.Slice — sort by any criterion using a closure
type Person struct {
Name string
Age  int
}
people := []Person{
{"Charlie", 35}, {"Alice", 28}, {"Bob", 22}, {"Diana", 31},
}
sort.Slice(people, func(i, j int) bool {
return people[i].Age < people[j].Age
})
fmt.Println("By age:", people)

// slices.SortFunc (Go 1.21) — generic, type-safe, uses cmp.Compare
words := []string{"banana", "apple", "cherry", "date"}
slices.SortFunc(words, func(a, b string) int { return cmp.Compare(a, b) })
fmt.Println("slices.SortFunc:", words)

// slices.Sort — shorthand when natural ordering is fine
ints := []int{5, 2, 8, 1, 9, 3}
slices.Sort(ints)
fmt.Println("slices.Sort:", ints)

// Check if a slice is sorted
fmt.Println("Is sorted:", slices.IsSorted(ints))
}

// benchmark runs fn on a copy of data and prints elapsed time.
func benchmark(label string, fn func([]int) []int, data []int) {
start := time.Now()
fn(data)
fmt.Printf("%-20s %v\n", label+":", time.Since(start))
}

func main() {
sample := rand.Perm(10) // random permutation of [0, 9]
fmt.Println("Original   :", sample)
fmt.Println("Bubble sort:", bubbleSort(sample))
fmt.Println("Merge sort :", mergeSort(sample))

stdlibSortExamples()

// Quick performance comparison on 5 000 elements
big := rand.Perm(5000)
fmt.Println("\n=== Performance (5 000 elements) ===")
benchmark("bubbleSort",  bubbleSort, big)
benchmark("mergeSort",   mergeSort,  big)
benchmark("slices.Sort", func(s []int) []int { c := append([]int{}, s...); slices.Sort(c); return c }, big)
}
