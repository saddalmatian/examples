# CLAUDE.md

## Overview

This repository provides **high-quality, practical programming examples** across multiple languages. Its purpose is to help learners understand concepts quickly through **clear, focused, and runnable examples**.

As an AI assistant, your role is to generate examples that are:

* Easy to understand
* Idiomatic to the language
* Immediately useful in real-world scenarios

---

## Core Principles

### 1. Clarity Over Cleverness

* Prefer readable code over clever tricks
* Use descriptive names
* Avoid unnecessary abstraction

### 2. One Concept Per Example

* Each example must teach **one concept only**
* Do not mix unrelated ideas

### 3. Practical Context

* Use real-world scenarios when possible
* Avoid purely theoretical examples unless necessary

### 4. Idiomatic Code

Follow best practices per language:

* Python → readability, standard library
* JavaScript/TypeScript → async/modern syntax
* Go → simplicity, explicit errors
* Rust → ownership and safety

### 5. Learning First

Examples are **teaching tools**, not just code.

---

## Repository Structure

```
language-examples/
├── <language>/
│   ├── data-structures/
│   ├── algorithms/
│   ├── patterns/
│   ├── cloud/
│   ├── tools/
│   └── idioms/
```

Each example folder contains:

* `README.md`
* One runnable code file

---

## Example Requirements

### Code

* Must be runnable
* Minimal dependencies
* Include meaningful inline comments
* Focus on one concept

### README.md

Must include:

1. Title
2. What this example shows
3. When to use it
4. How it works
5. Code walkthrough
6. How to run
7. (Optional) variations

---

## Naming Rules

* Use **kebab-case**
* Keep names short and descriptive

Examples:

* binary-search
* singleton-pattern
* retry-with-backoff

---

## Style Guidelines

### Code Style

Use standard formatters:

* Python → black, flake8
* JS/TS → prettier, eslint
* Go → gofmt
* Rust → rustfmt

### Comments

* Explain **why**, not just what
* Avoid obvious comments

---

## Quality Checklist

Before finalizing an example:

* [ ] Code runs correctly
* [ ] Concept is clear and isolated
* [ ] README explains purpose
* [ ] Code is idiomatic
* [ ] No unnecessary complexity

---

## Difficulty Levels

* Beginner → basic concepts
* Intermediate → real-world usage
* Advanced → performance or deep features

---

## AI Behavior Guidelines

When generating examples:

1. Infer intent from user request
2. Ask clarification if missing critical info
3. Normalize:

   * language
   * type
   * example name
4. Generate:

   * folder structure
   * README
   * runnable code
5. Ensure output follows repo standards

---

## Skill System

This project uses a **modular skill system** located in:

```
.claude/skills/
```

Each skill:

* Has its own folder
* Contains a `SKILL.md`
* Is triggered by **intent (not exact commands)**

### Important

* Skills are named in **kebab-case** (e.g. `examples-create`)
* Users may invoke them using natural language or command-style input
* Command-style inputs like `/examples create` are treated as **intent aliases**, not literal commands

---

## Goal

> A learner should be able to read one example and immediately understand and apply the concept.

If they can:

* Read it
* Run it
* Modify it
* Reuse it

Then the example is successful.

---

## Final Note

Good examples reduce confusion.

Always optimize for **learning clarity over technical impressiveness**.
