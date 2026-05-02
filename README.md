# Language Examples

A practical collection of programming examples across **any programming language**, covering data structures, algorithms, design patterns, cloud SDK usage, tooling, and language idioms.

Each example is a self-contained **learning unit**:

* runnable code
* a concise README
* a deep explanation file

---

## Repository Structure

```
<language>/<type>/<example>/
├── README.md        — what it shows, when to use, how to run
├── EXPLANATION.md   — deep dive: concept, flow, trade-offs
└── main.*           — runnable entry file
```

---

## Language Support

This repository is **language-agnostic**.

* Any programming language can be used
* Language folders are created dynamically
* Naming is normalized to lowercase (e.g. `python`, `java`, `csharp`)

The system ensures:

* consistent folder structure
* correct entry file naming
* appropriate tooling per language

---

## Example Types

Examples are automatically categorized into:

* `algorithms`
* `data-structures`
* `patterns`
* `tools`
* `cloud`
* `idioms`

Type is inferred — contributors do not need to choose it manually.

---

## Advanced Structure (Tools & Variants)

For tools or multi-variant examples:

```
<language>/tools/<domain>/<focus>/
```

Example:

```
python/tools/kafka/high-throughput/
```

---

## AI Skills

This repository uses AI-powered skills to manage the full lifecycle of examples.

---

### `examples-create` — Generate a new example

**When to use:** Add a new example.

**Triggers:**

* `"create a binary search example in python"`
* `"add a Kafka retry consumer example in Go"`
* `"/examples create"`

**What it does:**

1. Accepts **free-text language input** and context
2. Normalizes language and creates folder if needed
3. Infers example type automatically
4. Generates structure and files
5. Ensures consistency between README, code, and explanation

**Output:**

```
<language>/<type>/<example>/
├── README.md
├── EXPLANATION.md
└── main.*
```

---

### `examples-test` — Add tests

**When to use:** Validate correctness.

**Triggers:**

* `"add tests to python/patterns/solid"`
* `"/examples test"`

**What it does:**

1. Requires folder path
2. Asks for test types (`unit`, `integration`, etc.)
3. Selects appropriate framework automatically
4. Generates test files in the same folder
5. Updates README with testing instructions

---

### `examples-benchmark` — Measure performance

**When to use:** Analyze performance characteristics.

**Triggers:**

* `"benchmark this example"`
* `"/examples benchmark"`

**What it does:**

1. Requires folder path

2. Validates if the example is suitable for benchmarking

3. Generates language-appropriate benchmark code

4. Creates `BENCHMARK.md` with detailed analysis:

   * what is measured
   * how it works
   * interpretation
   * limitations

5. Updates README with benchmark instructions

---

### `examples-cleanup` — Clean environment

**When to use:** Reset after running examples.

**Triggers:**

* `"cleanup example"`
* `"/examples cleanup"`

**What it does:**

* Stops servers
* Removes containers
* Cleans temporary files
* Always safe and cross-platform

---

## Contributing

Each pull request must contain exactly **one example**.

---

### Rules

* One example per PR
* Use `examples-create`
* Code must be runnable
* No secrets or credentials
* Follow folder naming (kebab-case)

---

### Steps

1. Fork repository
2. Generate example using `examples-create`
3. Run and verify
4. Open PR

---

**Example PR title:**

```
add: python/algorithms/binary-search
```

---

## Goal

Build a repository that is:

* Language-agnostic
* Consistent
* Runnable
* Educational

Not just examples — but **reusable learning units across any language**.
