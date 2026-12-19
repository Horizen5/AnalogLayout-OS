# 02 · Project and Version Management

> **Problem Solved**: Make "what changed between this version and the previous one" answerable at any time, and make "we broke something" revertible at any time.
> Rework in layout engineering is far more expensive than in software code. Version management is not perfectionism; it is loss control.

---

## Module Objectives

- Maintain a clear library structure: who can edit, who has read-only access, and which copy is the delivery baseline
- Ensure any delivered version can be fully restored (including dependencies)
- Make version differences comparable and traceable

## Competency Checklist

| Competency | Acceptance Criteria |
|---|---|
| Library Planning | Independently design the four-tier `BASE`/`WORK`/`TEST`/`RELEASE` structure |
| Backup & Restore | Back up a full library or single cell and restore it successfully in a new environment |
| Version Naming | Unambiguous within the team; stage and date are identifiable from the name |
| Dependency Check | List all referenced external libraries and their versions prior to delivery |
| Delivery | Complete and reproducible deliverables (GDS + netlist + reports + records) |

## Core Structure: Four-Tier Model

| Directory / Library | Purpose | Writable | Lifecycle |
|---|---|---|---|
| **BASE** | PDK, standard cells, shared IP across the entire project | No (read-only) | Long-term |
| **WORK** | Personal daily editing area; freely modifiable | Yes | Short-term, disposable |
| **TEST** | Verification / experimental branch (testing new structures or scripts) | Yes | Medium-term |
| **RELEASE** | Signed-off delivery versions; append-only, never modified | No | Permanent |

> Rule: **Never edit directly inside `RELEASE`**. Make changes in `WORK`, verify them, and promote the result into `RELEASE` as a new version.

## Subdirectory Overview

| Directory | Contents |
|---|---|
| `01_library_structure` | Four-tier implementation, library naming, attaching PDK |
| `02_backup_restore` | Backup strategy, restore drills, cross-machine migration |
| `03_version_naming` | Naming conventions, version number progression |
| `04_dependency_check` | Reference trees, missing views, PDK version audits |
| `05_delivery_checklist` | Delivery checklist templates |

## Boundaries with Other Modules

- Git manages **knowledge base documentation**; layout databases themselves usually do not belong in Git (binary format and large size) and are instead managed through library structure and backup strategy. Do not conflate the two.
- DRC/LVS signoff criteria in delivery checks -> Module 07; this module only tracks "whether everything is complete and the versions are correct."

## Open Questions

| Question | ID |
|---|---|
| Whether the company enforces mandatory naming or directory conventions | Q-030 |
| Who defines the deliverables checklist | Q-031 |
| Whether an internal checklist is available for reuse | Q-033 |

## Common Pitfalls in This Module

1. Editing directly in `RELEASE`, leaving no way to roll back when issues arise
2. Backing up only the `layout` view while forgetting `symbol`/`schematic`/`abstract`, causing broken hierarchy after restore
3. Including temporary cells from `WORK` (test structures, experimental dummy blocks) in a delivery
4. PDK version mismatch across team members, causing geometry discrepancies that are hard to diagnose
