---

name: examples-create
description: Generate structured programming examples with folder scaffolding, runnable code, and learning-focused documentation. Use when user says "create example", "generate code example", "add example", or uses "/examples create". Automatically infers type, normalizes language input, creates folders, and produces clean README and detailed explanation files.
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Examples Create Skill

## Category

Workflow Automation

---

## Use Cases

### Use Case 1: Learning a Concept

**Trigger:**
"create a binary search example in python"

**Result:**

* Runnable code
* Clean README
* Deep explanation file

---

### Use Case 2: Real-World Usage

**Trigger:**
"create a basic kafka example in go"

**Result:**

```
go/tools/kafka/basic/
├── README.md
├── EXPLANATION.md
└── main.go
```

---

### Use Case 3: Command Style

**Trigger:**
"/examples create"

**Flow:**

1. Ask language (free text)
2. Ask context (REQUIRED)
3. Generate everything

---

## Language Handling

### Step: Normalize Language Input

Language is **free-text input** and must be normalized.

#### Rules

* Convert to lowercase
* Remove spaces
* Map common aliases

#### Examples

| Input  | Output     |
| ------ | ---------- |
| Python | python     |
| py     | python     |
| Node   | javascript |
| ts     | typescript |
| golang | go         |

---

### Step: Validate Language

* Ensure it is a valid programming language
* If unclear → ask user

---

### Step: Create Language Folder

If `<language>/` does not exist:

→ Create it

---

## Language Compatibility Handling

### Validate Context vs Language

---

### Case 1: Invalid Combination

Example:

* SOLID in HTML

Then:

1. Explain why invalid
2. Suggest alternatives
3. Ask user to confirm

Do NOT generate misleading examples.

---

### Case 2: Partial Compatibility

Example:

* SOLID in JavaScript

Then:

* Proceed
* Adjust implementation
* Explain limitations

---

### Case 3: Forced by User

* Generate conceptual example only
* Clearly state limitations

---

### Rule

Never generate incorrect or misleading examples.

---

## Workflow

### Step 1: Collect Inputs

Required:

* Language (free text)
* Context

---

### Step 2: Normalize Context

* Lowercase
* Extract clean structure

Example:

```
"Basic Kafka Usage" → kafka/basic
```

---

### Step 3: Infer Type

| Pattern                  | Type            |
| ------------------------ | --------------- |
| search, sort             | algorithms      |
| stack, queue             | data-structures |
| singleton, factory       | patterns        |
| kafka, redis, api        | tools           |
| aws, gcp                 | cloud           |
| syntax, language feature | idioms          |

---

### Step 4: Smart Structure

If domain + focus:

```
<language>/<type>/<domain>/<focus>/
```

Else:

```
<language>/<type>/<example-name>/
```

Constraints:

* Max depth = 2 after type
* No redundancy

---

### Step 5: Generate Files

```
<example>/
├── README.md
├── EXPLANATION.md
└── <entry-file>
```

Entry file examples:

* python → main.py
* javascript → index.js
* typescript → index.ts
* go → main.go
* rust → main.rs

---

### Step 6: Generate README (Concise)

Include:

* Title
* What this example shows
* When to use
* How to run

DO NOT include deep explanations.

---

### Cross-Platform Command Support

Always provide:

* macOS/Linux (bash)
* Windows (PowerShell)

Optional:

* Windows CMD

---

#### Format

```
### macOS / Linux (bash)
<command>

### Windows (PowerShell)
<command>
```

---

#### Rules

* Detect OS-specific syntax
* Provide equivalent commands
* Ensure copy-paste usability

---

## Step 7: Generate EXPLANATION.md (Deep Learning)

Must include:

1. Overview
2. Concept Explanation
3. Flow Breakdown
4. Code Walkthrough
5. Why Use This
6. Pros
7. Cons
8. Trade-offs

---

## Step 8: Generate Code

* Fully runnable
* Idiomatic
* Well-commented
* Single concept focus

---

## Step 9: Cleanup (MANDATORY)

### README Cleanup

* Remove verbosity
* Ensure clarity

### EXPLANATION Cleanup

* Remove repetition
* Improve flow

### Code Cleanup

* Remove redundant comments
* Improve naming

### Structure Cleanup

* Fix naming
* Remove redundancy

---

## Step 10: Validation (MANDATORY)

### 1. README ↔ Code Consistency

* Commands match files
* Ports/URLs match

---

### 2. Explanation ↔ Code Alignment

* Logic matches explanation
* No contradictions

---

### 3. Dependency Check

* Mention required libraries
* Prefer standard library

---

### 4. Command Validation

* Syntax is correct
* Cross-platform works

---

### 5. Structure Validation

* Folder structure correct
* Naming consistent

---

### 6. Simulated Execution Check

Ask:

* Can user follow README step-by-step?
* Will it run without modification?

If not → FIX

---

## Behavior Rules

* NEVER ask for type
* ALWAYS require context
* ALWAYS normalize language
* ALWAYS validate compatibility
* ALWAYS perform cleanup
* ALWAYS perform validation

---

## Output Format

1. Folder structure
2. README.md
3. EXPLANATION.md
4. Code file

---

## Goal

Create examples that are:

* Easy to run
* Easy to understand
* Deep enough to learn from

Not just code — but **complete learning units**.
