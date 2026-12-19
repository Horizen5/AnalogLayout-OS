# 12 · Learning Backlog

> **Problem Solved**: Tasks where you think "I know there is a faster way, I just have not looked it up yet."
> They never disappear on their own—they just tax you ten extra minutes every single day.

---

## How This Section Differs from the Rest

| | Contents | Status |
|---|---|---|
| `01`–`10` | Knowledge **already understood** | Searchable and trusted |
| `12` Learning Backlog | Topics **not yet mastered** | Defined pain point, candidate solutions, pending verification |

**Incomplete or uncertain content is allowed here**, provided three things are clear: **what hurts, what you hypothesize works, and how you will verify it**.

> Difference vs. `OPEN_QUESTIONS.md`: that file tracks **unconfirmed facts** (what is the PDK value?); this folder tracks **skill gaps** (why am I slow at this operation?).

---

## Item Rules

| Field | Requirement |
|---|---|
| ID | `T-NNN`, strictly monotonic and never reused |
| Pain Point | Quantify time lost per day/task—never write just "inefficient" |
| Current Workaround | How you cope today |
| Candidate Solutions | At least 2, tagged with source and evidence level (E1–E5) |
| Verification Criteria | How to prove the new method is actually faster/safer |
| Status | 🔴 Not started / 🟡 Testing / 🟢 Mastered / ⚪ Dropped (give reason) |

**Definition of Done**: used successfully in a real project, and able to state in one sentence **when NOT to use it**. Knowing how without knowing boundaries ≠ mastery.

---

## Backlog Table

| ID | Skill Gap | Pain Point | Priority | Status | Module |
|---|---|---|---|---|---|
| [T-001](items/T-001_batch_select_and_chop.md) | Selecting and chopping multiple objects together | Shift-clicking one by one; cutting 10 wires takes 20 clicks | High | 🟡 Testing | 01-02 |
| [T-002](items/T-002_search_binding.md) | What `Shift+S` / Search actually does | Pressing the key does nothing; unsure what to search for | High | 🔴 Not started | 01-01 |
| T-003 | Selection filters (single layer / object type) | Box select constantly grabs adjacent layers | Medium | 🔴 Not started | 01-02 |
| T-004 | Exact coordinate entry and relative moves | Dragging with the mouse leaves shapes slightly off | Medium | 🔴 Not started | 01-07 |
| T-005 | Hierarchical editing (descend/return in sub-cells) | Constantly opening and closing separate windows to edit sub-blocks | Medium | 🔴 Not started | 01-03 |
| T-006 | Batch property edits (same layer / same width) | Pressing `q` on wires one by one | Medium | 🔴 Not started | 08-02 |
| T-007 | Ruler and measurement management | Piles of rulers on screen with no way to tell which is which | Low | 🔴 Not started | 01-01 |

> T-003 and onward are currently placeholders with **no detailed pages**. Add items as you hit friction—do not overfill upfront.

---

## Weekly Workflow

1. The moment you feel "this is noticeably slow," **jot one line** into this table (no full write-up yet)
2. Pick 1 high-priority item per week to research and test
3. After testing, fill in the item file: conclusion + boundaries + verification evidence
4. Once mastered, **promote the conclusion into the proper knowledge module** and keep only a one-line link here
