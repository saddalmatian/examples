---

name: examples-test
description: Generate and run tests for a programming example in a given folder. Supports multiple test types such as unit tests and integration tests. Use when user says "add tests", "generate tests", "test this example", or "/examples test".
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Examples Test Skill

## Category

Workflow Automation

---

## Purpose

Add testing capabilities to an example by:

* Generating test files
* Supporting multiple test types
* Running tests (when possible)
* Keeping everything inside the same folder

---

## Use Cases

### Use Case 1: Add Unit Tests

**Trigger:**
"add unit tests"

**Input:**

* Folder path (REQUIRED)

**Result:**

* Test file created
* Instructions to run tests

---

### Use Case 2: Multiple Test Types

**Trigger:**
"/examples-test"

**Flow:**

1. Ask folder path
2. Ask test types (multiple allowed):

   * unit
   * integration
   * e2e (optional)

**Result:**

* Multiple test files generated

---

### Use Case 3: Validate Example

**Trigger:**
"test this example"

**Result:**

* Tests generated
* Run instructions provided
* Optional execution guidance

---

## Workflow

### Step 1: Collect Inputs

Required:

* Folder path

Ask:

* Test types (can be multiple)

Example:

```text
unit, integration
```

---

### Step 2: Inspect Folder

Detect:

* Language
* Entry file
* Existing test setup (if any)

---

### Language Detection

| File     | Language   |
| -------- | ---------- |
| main.py  | python     |
| index.js | javascript |
| index.ts | typescript |
| main.go  | go         |
| main.rs  | rust       |

---

### Step 3: Choose Test Framework

Auto-select based on language:

| Language   | Framework     |
| ---------- | ------------- |
| python     | pytest        |
| javascript | jest          |
| typescript | jest          |
| go         | testing       |
| rust       | built-in test |

---

### Step 4: Generate Test Files

All test files MUST stay in the same folder.

---

#### Naming Conventions

| Language   | Test File              |
| ---------- | ---------------------- |
| python     | test_main.py           |
| javascript | index.test.js          |
| typescript | index.test.ts          |
| go         | main_test.go           |
| rust       | inline or tests module |

---

### Step 5: Generate Tests by Type

---

#### Unit Tests

* Test individual functions
* Cover edge cases
* Keep simple and isolated

---

#### Integration Tests

* Test interaction between components
* Simulate real usage

---

#### E2E Tests (Optional)

* Simulate full workflow
* Often used for APIs or CLI

---

### Step 6: Generate Test Code

Rules:

* Minimal dependencies
* Clear assertions
* Deterministic behavior
* No external services unless necessary

---

### Step 7: Update README.md

Add section:

## Testing

Include:

* How to run tests
* Cross-platform commands

---

#### Example

### macOS / Linux

```bash
pytest
```

### Windows (PowerShell)

```powershell
pytest
```

---

### Step 8: Run Tests (Optional Execution)

If user requests execution:

* Provide commands
* Simulate expected output

DO NOT assume environment is ready.

---

### Step 9: Cleanup (Test Files Only)

* Ensure no duplication
* Ensure naming consistency

---

### Step 10: Validation

#### 1. Test ↔ Code Consistency

* Tests target real functions
* No missing imports

---

#### 2. Coverage Logic

* Covers main logic
* Includes edge cases

---

#### 3. Execution Check

* Commands valid
* Framework installed or noted

---

## Behavior Rules

* ALWAYS require folder path
* ALWAYS ask test types
* ALWAYS support multiple types
* ALWAYS keep tests in same folder
* DO NOT overwrite existing tests unless asked

---

## Output Format

1. Summary
2. Detected language
3. Generated test files
4. Updated README section
5. Run commands

---

## Success Criteria

### Quantitative

* Tests compile/run without errors
* Correct framework usage

### Qualitative

* Tests are meaningful, not trivial
* Help user understand code correctness

---

## Goal

Make testing:

* Easy to add
* Consistent
* Cross-platform
* Educational

Users should go from:

→ example code
to
→ **validated, testable code**
