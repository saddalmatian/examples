"""
sorting.py — Sorting Algorithm Examples in Python

Demonstrates: bubble sort (O(n²)), merge sort (O(n log n)),
and Python's built-in sorted() / list.sort() (Timsort).
"""

import time
import random


# --- Bubble Sort ---
# Simple comparison-based sort. Good for teaching; not for production.
def bubble_sort(arr: list) -> list:
    arr = arr[:]                    # work on a copy
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(n - 1 - i): # each pass bubbles the max to the end
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:             # already sorted — early exit
            break
    return arr


# --- Merge Sort ---
# Divide-and-conquer. Stable sort, O(n log n) worst-case.
def merge_sort(arr: list) -> list:
    if len(arr) <= 1:
        return arr
    mid   = len(arr) // 2
    left  = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return _merge(left, right)


def _merge(left: list, right: list) -> list:
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:     # <= keeps the sort stable
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result


# --- Python Built-in: sorted() and list.sort() ---
# Uses Timsort — a hybrid merge/insertion sort, O(n log n).
def builtin_sort_examples():
    nums   = [5, 2, 8, 1, 9, 3]
    words  = ["banana", "apple", "cherry", "date"]
    people = [{"name": "Alice", "age": 30}, {"name": "Bob", "age": 25}]

    # sorted() returns a new list; list.sort() is in-place
    print("sorted() ascending :", sorted(nums))
    print("sorted() descending:", sorted(nums, reverse=True))

    # Sort strings by length using a key function
    print("words by length    :", sorted(words, key=len))

    # Sort dicts by a field
    print("people by age      :", sorted(people, key=lambda p: p["age"]))


# --- Demo ---
if __name__ == "__main__":
    sample = random.sample(range(100), 10)
    print("Original   :", sample)
    print("Bubble sort:", bubble_sort(sample))
    print("Merge sort :", merge_sort(sample))
    print("Built-in   :", sorted(sample))
    print()
    builtin_sort_examples()

    # Quick performance comparison
    big = random.sample(range(10_000), 5_000)
    t0 = time.perf_counter(); merge_sort(big);   t1 = time.perf_counter()
    t2 = time.perf_counter(); sorted(big);        t3 = time.perf_counter()
    print(f"\nMerge sort 5k items : {(t1-t0)*1000:.2f} ms")
    print(f"Built-in   5k items : {(t3-t2)*1000:.2f} ms")
