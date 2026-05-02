---

name: examples-cleanup
description: Clean up resources created by programming examples such as running servers, Docker containers, temporary files, and processes. Use when user says "cleanup example", "stop server", "remove docker", "reset environment", or after running an example.
-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Examples Cleanup Skill

## Category

Workflow Automation

---

## Purpose

Safely clean up resources created by examples so the user can:

* Re-run examples cleanly
* Avoid port conflicts
* Remove temporary files
* Stop background processes

---

## Use Cases

### Use Case 1: Stop Local Server

**Trigger:**
"stop the example server"
"cleanup after running the API example"

**Result:**
Stops running processes and frees ports

---

### Use Case 2: Clean Docker Resources

**Trigger:**
"remove docker containers from example"
"cleanup kafka docker setup"

**Result:**
Stops and removes containers safely

---

### Use Case 3: Reset Environment

**Trigger:**
"reset everything from this example"
"cleanup all generated files"

**Result:**
Removes temp files, logs, caches, and processes

---

## Workflow

### Step 1: Identify Context

Determine what the example likely created:

* Local server (port usage)
* Docker containers
* Temporary files
* Logs
* Virtual environments

If unclear → ask:

> "What do you want to clean up? (server, docker, files, all)"

---

### Step 2: Detect Resources

Based on context, infer:

| Resource   | Indicators                   |
| ---------- | ---------------------------- |
| Server     | port (e.g. 8000, 3000)       |
| Docker     | docker-compose, kafka, redis |
| Files      | logs/, tmp/, *.log           |
| Python env | venv/, .venv/                |
| Node       | node_modules/                |

---

### Step 3: Generate Cleanup Commands

Always provide **cross-platform commands**.

---

## Cleanup Actions

### 1. Stop Local Server

#### macOS / Linux

```bash
# Kill process on port 8000
lsof -ti:8000 | xargs kill -9
```

#### Windows (PowerShell)

```powershell
# Kill process on port 8000
Get-NetTCPConnection -LocalPort 8000 | ForEach-Object {
  Stop-Process -Id $_.OwningProcess -Force
}
```

---

### 2. Docker Cleanup

#### macOS / Linux

```bash
docker ps
docker stop <container_id>
docker rm <container_id>
```

#### Windows (PowerShell)

```powershell
docker ps
docker stop <container_id>
docker rm <container_id>
```

---

### 3. Docker Compose

```bash
docker-compose down
```

---

### 4. Remove Temporary Files

#### macOS / Linux

```bash
rm -rf logs/ tmp/ *.log
```

#### Windows (PowerShell)

```powershell
Remove-Item -Recurse -Force logs, tmp
Remove-Item *.log
```

---

### 5. Remove Dependencies (Optional)

#### Python

```bash
rm -rf venv/
```

#### Node

```bash
rm -rf node_modules/
```

---

### Step 4: Safety Check

Before executing:

* NEVER suggest deleting:

  * source code
  * important config files
* Avoid destructive commands unless explicitly requested

---

### Step 5: Output Plan

Provide:

1. What will be cleaned
2. Commands (grouped by OS)
3. Optional confirmation step

---

## Behavior Rules

* Prefer **safe cleanup** over aggressive deletion
* Always support **macOS/Linux + Windows**
* Do NOT assume user wants full reset
* Ask if unsure

---

## Success Criteria

### Quantitative

* No incorrect destructive commands
* Commands work across OS

### Qualitative

* User understands what will be removed
* Cleanup is predictable and safe

---

## Failure Handling

If context unclear:
→ Ask clarification

If risky action:
→ Ask confirmation

---

## Output Format

1. Summary of cleanup
2. Commands per OS
3. Optional notes

---

## Goal

Make cleanup:

* Safe
* Clear
* Cross-platform
* Easy to run

Users should never be stuck with leftover processes or broken environments.
