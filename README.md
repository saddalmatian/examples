# Language Examples

A well-organized collection of programming examples grouped by language, covering data structures, algorithms, design patterns, cloud SDK usage, tooling, and language-specific idioms.

## Purpose

This repository serves as a practical reference for developers looking to learn or compare how common programming concepts are implemented across different languages.

## Languages

| Language | Data Structures | Algorithms | Patterns | Cloud | Tools | Idioms |
|---|---|---|---|---|---|---|
| [Python](./python/) | [→](./python/data-structures/) | [→](./python/algorithms/) | [→](./python/patterns/) | [→](./python/cloud/) | [→](./python/tools/) | [→](./python/idioms/) |
| [JavaScript](./javascript/) | [→](./javascript/data-structures/) | [→](./javascript/algorithms/) | [→](./javascript/patterns/) | [→](./javascript/cloud/) | [→](./javascript/tools/) | [→](./javascript/idioms/) |
| [TypeScript](./typescript/) | [→](./typescript/data-structures/) | [→](./typescript/algorithms/) | [→](./typescript/patterns/) | [→](./typescript/cloud/) | [→](./typescript/tools/) | [→](./typescript/idioms/) |
| [Go](./go/) | [→](./go/data-structures/) | [→](./go/algorithms/) | [→](./go/patterns/) | [→](./go/cloud/) | [→](./go/tools/) | [→](./go/idioms/) |
| [Rust](./rust/) | [→](./rust/data-structures/) | [→](./rust/algorithms/) | [→](./rust/patterns/) | [→](./rust/cloud/) | [→](./rust/tools/) | [→](./rust/idioms/) |

## Repository Structure

```
language-examples/
├── python/
│   ├── data-structures/
│   ├── algorithms/
│   ├── patterns/
│   ├── cloud/
│   ├── tools/
│   └── idioms/
├── javascript/
│   └── ... (same subfolders)
├── typescript/
│   └── ... (same subfolders)
├── go/
│   └── ... (same subfolders)
└── rust/
    └── ... (same subfolders)
```

Each subfolder contains:
- `README.md` — explains the concept and lists all examples
- One or more runnable code files with inline comments

## Contribution Guidelines

- **One concept per folder**: keep each example focused on a single concept.
- **README required**: every subfolder must have a `README.md` describing the examples.
- **Runnable code**: every example must be executable. Include instructions in the README.
- **Comments**: add inline comments to explain what each part of the code demonstrates.
- **Consistency**: follow the existing folder and README structure when adding new examples.
- **No external secrets**: cloud examples should use placeholder credentials or environment variables — never hardcode real credentials.
