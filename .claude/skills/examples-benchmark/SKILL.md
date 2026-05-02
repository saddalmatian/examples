---

name: examples-benchmark
description: Generate and run performance benchmarks for a programming example in a given folder. Validates whether benchmarking is appropriate, creates language-specific benchmark code, and produces a detailed performance report. Use when user says "benchmark this", "measure performance", or "/examples benchmark".
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
---

name: examples-benchmark
description: Generate and run performance benchmarks for a programming example in a given folder. Validates whether benchmarking is appropriate, creates language-adaptive benchmark code, and produces a detailed performance report. Use when user says "benchmark this", "measure performance", or "/examples benchmark".
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Examples Benchmark Skill

## Category

Workflow Automation

---

## Purpose

Measure performance of an example by:

* Validating if benchmarking is meaningful
* Generating benchmark code (language-adaptive)
* Running or simulating benchmarks
* Producing a detailed, educational report

---

## Use Cases

### Use Case 1: Benchmark Algorithm

**Trigger:**
"benchmark this binary search example"

**Result:**

* Benchmark code created
* Performance measured
* Report generated

---

### Use Case 2: General Benchmark

**Trigger:**
"/examples benchmark"

**Input:**

* Folder path (REQUIRED)

**Result:**

* Suitability check
* Benchmark generation
* Detailed report

---

## Workflow

### Step 1: Collect Input

Required:

* Folder path

Do NOT proceed without it.

---

### Step 2: Inspect Folder

Detect:

* Language (from file extension / structure)
* Entry file
* Example type

---

### Step 3: Check Benchmark Suitability

---

#### Suitable

* Algorithms (search, sort, recursion)
* Data structures (insert, lookup, delete)
* CPU-bound logic
* Repeated operations

---

#### Not Suitable

* Static examples
* Pure configuration
* Simple scripts with no measurable variation
* I/O-only examples (unless explicitly designed)

---

### If NOT Suitable

* Explain clearly
* Suggest alternatives:

  * profiling
  * logging
  * testing

Do NOT generate fake or meaningless benchmarks.

---

## Step 4: Select Benchmark Strategy

---

### Common Patterns

| Type           | Strategy       |
| -------------- | -------------- |
| algorithm      | execution time |
| data-structure | operation cost |
| API/server     | latency        |
| loop/process   | throughput     |

---

## Step 5: Generate Benchmark File

---

### Naming Rules

| Language   | File                 |
| ---------- | -------------------- |
| python     | benchmark.py         |
| javascript | benchmark.js         |
| typescript | benchmark.ts         |
| go         | benchmark_test.go    |
| rust       | benches/benchmark.rs |

---

### For Unknown Languages

If language is not recognized:

* Create:

```id="genbench"
benchmark.<ext>
```

* Use generic timing approach

---

## Step 6: Benchmark Implementation

---

### Known Languages

Use best practices:

#### Python

* `time` or `timeit`
* multiple iterations

#### JavaScript / TypeScript

* `performance.now()`
* loop-based timing

#### Go

* `testing.B`

#### Rust

* `criterion` or built-in

---

### Unknown / Unsupported Languages

Use fallback pattern:

```id="fallbackbench"
start_time = now()
repeat N times:
  run target function
end_time = now()
```

Rules:

* Adapt syntax to language
* Keep simple but valid

---

## Step 7: Benchmark Logic Rules

* Run multiple iterations
* Avoid measuring setup time
* Isolate target function
* Use realistic input size
* Ensure determinism

---

## Step 8: Generate BENCHMARK.md (MANDATORY)

Create:

```id="benchfile"
BENCHMARK.md
```

---

## BENCHMARK.md MUST include

### 1. Overview

* What is being measured

---

### 2. Benchmark Setup

* Input size
* Iterations
* Environment assumptions

---

### 3. Measurement Method

* How timing is performed
* Why this approach is used
* Language-specific considerations

---

### 4. What This Measures

* CPU time
* latency
* throughput

---

### 5. Results (Sample or Simulated)

* Average time
* Min / Max
* Observations

---

### 6. Interpretation

Explain:

* What results mean
* Performance characteristics

---

### 7. Limitations

* Hardware dependent
* Simplified conditions
* Not production-grade

---

### 8. When to Use This Benchmark

* Real-world relevance

---

### 9. When NOT to Use It

* Misleading scenarios

---

## Step 9: Update README.md

Add section:

## Benchmark

Include:

* What is benchmarked
* How to run
* Cross-platform commands

---

### Command Format

#### macOS / Linux

```bash id="benchrun1"
<run command>
```

#### Windows (PowerShell)

```powershell id="benchrun2"
<run command>
```

---

Ensure:

* Commands are equivalent
* Copy-paste ready

---

## Step 10: Runtime Output (MANDATORY)

Benchmarks MUST produce results by printing directly to the terminal.

---

### Rules

* DO NOT generate BENCHMARK_REPORT.md
* DO NOT simulate results
* DO NOT guess performance values

---

### Output Format (Printed)

The benchmark must print structured output like:

```text
Benchmark Results
-----------------
Function: binary_search
Runs: 10000

Average: 0.45 ms
Min:     0.40 ms
Max:     0.52 ms
Total:   4.50 s
```

---

### Requirements

* Output must be readable
* Output must be consistent
* Output must match actual measurement

---

### Optional Enhancements

* Print input size
* Print throughput (ops/sec)
* Print warnings (e.g. unstable results)

---

### Goal

The terminal output IS the final report.

No separate report file is allowed.

---

## Step 11: Cleanup

* Ensure naming consistency
* Avoid duplication
* Keep benchmark isolated from main logic

---

## Behavior Rules

* ALWAYS require folder path
* ALWAYS check suitability first
* NEVER generate meaningless benchmarks
* ALWAYS generate BENCHMARK.md
* ALWAYS match language of example
* ALWAYS support unknown languages with fallback

---

## Output Format

1. Suitability result
2. Benchmark file
3. BENCHMARK.md
4. Updated README section
5. Run commands

---

## Success Criteria

### Quantitative

* Benchmark runs without error
* Measures actual logic

---

### Qualitative

* Report is meaningful
* Explains performance clearly
* Helps learning

---

## Goal

Make benchmarking:

* Accurate
* Language-agnostic
* Insightful
* Educational

Not just numbers — but **understanding performance behavior**.