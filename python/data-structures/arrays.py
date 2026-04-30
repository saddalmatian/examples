"""
arrays.py — Python List (Array) Examples

Demonstrates: creation, traversal, slicing, list comprehensions,
common built-in operations, and nested lists (2D arrays).
"""

# --- Creation ---
numbers = [1, 2, 3, 4, 5]
mixed   = [42, "hello", 3.14, True]   # Python lists are heterogeneous
empty   = []                            # empty list

# --- Traversal ---
print("=== Traversal ===")
for n in numbers:
    print(n, end=" ")
print()

# enumerate() gives index + value — preferred over range(len(...))
for i, val in enumerate(numbers):
    print(f"  index {i}: {val}")

# --- Slicing ---
print("\n=== Slicing ===")
print("First 3 :", numbers[:3])    # [1, 2, 3]
print("Last 2  :", numbers[-2:])   # [4, 5]
print("Reversed:", numbers[::-1])  # [5, 4, 3, 2, 1]
print("Step 2  :", numbers[::2])   # [1, 3, 5]

# --- Common operations ---
print("\n=== Common Operations ===")
numbers.append(6)           # add to end
numbers.insert(0, 0)        # insert at index
numbers.remove(3)           # remove first occurrence of value
popped = numbers.pop()      # remove & return last element
print("After mutations:", numbers)
print("Length:", len(numbers))
print("Min/Max:", min(numbers), max(numbers))
print("Sum:", sum(numbers))
print("Sorted (new list):", sorted(numbers, reverse=True))

# --- List Comprehensions ---
print("\n=== List Comprehensions ===")
squares   = [x ** 2 for x in range(1, 6)]
evens     = [x for x in range(10) if x % 2 == 0]
flattened = [n for row in [[1, 2], [3, 4], [5, 6]] for n in row]
print("Squares  :", squares)
print("Evens    :", evens)
print("Flattened:", flattened)

# --- Nested lists (2D matrix) ---
print("\n=== 2D Matrix ===")
matrix = [[1, 2, 3],
           [4, 5, 6],
           [7, 8, 9]]

for row in matrix:
    print(row)

# Transpose using zip(*matrix)
transposed = [list(row) for row in zip(*matrix)]
print("Transposed:", transposed)

# --- Useful built-ins ---
print("\n=== Useful Built-ins ===")
words = ["banana", "apple", "cherry"]
print("Sorted strings:", sorted(words))
print("Any > 4 chars :", any(len(w) > 4 for w in words))
print("All > 3 chars :", all(len(w) > 3 for w in words))
print("Map to upper  :", list(map(str.upper, words)))
print("Filter len>5  :", list(filter(lambda w: len(w) > 5, words)))
