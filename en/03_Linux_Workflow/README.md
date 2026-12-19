# 03 · Linux Workflow Efficiency

> **Problem Solved**: When Virtuoso misbehaves, 90% of the answers live in logs and permissions, not in the GUI.
> Knowing how to read logs, inspect permissions, and trace paths saves massive amounts of time wasted on "reinstall / restart / ask a coworker."

---

## Module Objectives

- Independently determine whether an issue comes from your own action or from the environment/permissions/paths
- Locate within 5 minutes: where the library lives, who holds the lock, and what the log says
- Avoid breaking shared team libraries through careless permission changes

## Competency Checklist

| Competency | Acceptance Criteria |
|---|---|
| File Operations | Proficient with `find` / `du` / `rsync` / `ln` for safe batch operations |
| Permissions | Read `ls -l`, use `chmod`/`chown`/`umask` properly, and know when **not** to use them |
| ACL | Configure `getfacl`/`setfacl` for multi-user shared libraries |
| `cds.lib` | Read and safely edit `cds.lib`, understanding logical library name -> disk path mapping |
| Path Lookup | Trace a library's actual disk path from the CIW |
| Processes | Use `ps`/`top`/`kill` to locate hung Virtuoso processes |
| Logs | Read Virtuoso logs and Calibre transcripts and find the very first error |

## Subdirectory Overview

| Directory | Contents |
|---|---|
| `01_file_ops` | Search, sizing, sync, symbolic links |
| `02_permissions` | `chmod`/`chown`/`umask`, ACLs, shared library collaboration |
| `03_cds_lib` | `cds.lib` syntax, path lookup, common errors |
| `04_process_logs` | Process debugging, log reading, error localization |
| `05_troubleshooting` | Command cheat sheets, fault-handling workflows |

## Key Concepts

**`cds.lib` is the "DNS" of Virtuoso**: it maps logical library names to filesystem paths. When a library "won't open," "is missing," or "shows the wrong version," your first instinct should be to check `cds.lib` rather than reinstalling.

**The destructive impact of permission mistakes is underestimated**: running `chmod -R` once on a shared library can lock the whole team out of writing; `chown` to the wrong user can prevent others from even reading it. **Before any recursive permission command, run `ls -l` and inspect carefully.**

## Boundaries with Other Modules

- Does not teach basic Linux shell syntax (assumes familiarity with `cd`/`ls`/`grep`)
- Scripted automation (SKILL/Python batch processing) -> Module 08; this module covers command-line efficiency only

## Open Questions

| Question | ID |
|---|---|
| Linux distribution and kernel version (affects tool availability) | Q-003 |
| Permission model for shared team libraries (Unix groups/ACLs) | Q-030 |

## Common Pitfalls in This Module

1. Running `chmod -R 777` to "fix" permissions — breaks the security model and hides the root cause
2. Editing someone else's `cds.lib` directly, impacting the entire team
3. Using relative paths for libraries, so they break when Virtuoso is launched from a different directory
4. Immediately running `kill -9` on a sluggish process, leaving stale lock files that block reopening (verify it is truly hung first)
