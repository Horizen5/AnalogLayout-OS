# 08 · SKILL and AI Automation

> **Problem Solved**: Humans should not do repetitive work.
> However, automation risks corrupting a thousand objects in one shot, so this module's **first rule is: read-only first, dry-run second, write last**.

---

## Module Goals

- Read and modify basic SKILL scripts
- Package repetitive actions into reusable scripts
- Build the discipline of "verify before executing"

## Skill Checklist

| Skill | Proficiency Standard |
|---|---|
| Syntax | Read/write variables, lists, loops, conditionals, functions |
| Object access | Traverse cellView / instance / shape; read xy and bBox |
| Batch operations | Safely update attributes in batch with rollback plan |
| Check scripts | Write read-only checks (off-grid, floating, counts) |
| Error handling | Diagnose failures cleanly without leaving half-modified states |
| AI assistance | Judge where AI-generated code cannot be trusted |

## Safety Levels (Classify Before Running)

| Level | Action | Requirement |
|---|---|---|
| **L0 Read-only** | Traverse, print, count | Safe to run directly |
| **L1 Reversible write** | Edit attributes, add labels | Run on a copy first |
| **L2 Geometry edit** | Move, stretch, delete | Mandatory backup + dry-run + batched run + regression check |
| **L3 Structural edit** | Flatten, replace master, bulk delete instances | **Batch execution prohibited by default**; confirm manually one by one |

> See [CASE-001](../cases/CASE-001_mos_instance_grid.md): batch coordinate snapping is L2 and **must not run** before PDK rules are confirmed.

## Subdirectory Guide

| Directory | Contents |
|---|---|
| `01_basics` | Syntax, data types, object access |
| `02_scripts` | Ready scripts (purpose, risk level, verification log) |
| `03_batch_ops` | Batch patterns, parameterized layout |
| `04_auto_check` | Check scripts, diagnostics, logging |
| `05_ai_assisted` | AI-assisted development workflow, verification responsibility |

## Script Header Standard

Every script file must include the following header:

```skill
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
; Name:
; Purpose:
; Risk Level: L0 / L1 / L2 / L3
; Input:
; Output:
; Modifies Data: Yes / No
; Verified Env: Virtuoso X.X / PDK xxx / Date
; Known Limitations:
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
```

## Boundaries of AI Assistance

| AI Can Do | AI Cannot Do (Human Required) |
|---|---|
| Write boilerplate and explain syntax | Confirm an API exists in the current tool version |
| Draft checking logic | Decide whether a batch modification is safe |
| Explain error messages | Replace real DRC/LVS sign-off runs |
| Turn plain-language requirements into script skeletons | Determine PDK rule values |

**Rule: Run any AI-generated SKILL script in L0 read-only mode first, confirm object counts and outputs look sensible, and only then consider enabling write operations.**

## Open Questions

| Question | ID |
|---|---|
| Impact of batch snapping on abutment (decides if L2 is allowed) | Q-017 |
| Whether the team has a script library / coding standard | Q-030 |

## Common Pitfalls in This Module

1. Running batch moves without a backup
2. Deleting objects inside `foreach` while iterating over the same list—mutates the collection with unpredictable behavior
3. Passing validation on a copy, then running straight on the production library (environment differences)
4. Assuming AI-supplied function names are correct (`geGetEditCellView` vs. a one-letter typo yielding cryptic errors)
