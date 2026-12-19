# 11 · Project Logs

> **Problem Solved**: The project wraps up, yet the lessons disappear.
> Six months later you only remember "that was painful," without recalling what broke or how you fixed it—the biggest waste in engineering.

---

## Module Purpose

**A project log ≠ a status report.** Status reports are written for others; project logs are written for your future self.

This module records only three things:

1. **Blocking Issues**: how long you were stuck, where, what you tried, and what finally worked
2. **Decisions**: why you drew it that way and which alternatives you ruled out
3. **Reusable Harvest**: which article, script, or checklist item should capture the lesson

> Quality test: **If your future self cannot understand this entry six months from now, it has zero value.**

---

## Directory Structure

```text
11_Project_Logs/
├── README.md                 This file
├── _TEMPLATE/
│   ├── PROJECT.md            Project card (context, environment, scope, deliverables)
│   ├── LOG.md                Timeline log (by week / by event)
│   └── REVIEW.md             Retrospective (challenge → fix → reusable output)
└── PROJ-001_180nm_analog/
    ├── PROJECT.md
    ├── LOG.md
    └── REVIEW.md
```

- One directory per project, named `PROJ-NNN_short_id`
- IDs are strictly monotonic and never reused
- After a project wraps, keep its directory and change status to `closed` (archive, do not delete)

---

## Division of Responsibilities

| File | What Goes Here | Update Frequency | Audience |
|---|---|---|---|
| `PROJECT.md` | Static facts: process, tools, scope, role, deliverables | Only when something changes | Future you / handoff partner |
| `LOG.md` | Dynamic narrative: what you did, where you got stuck, how you unblocked it | Daily or per event | Present you |
| `REVIEW.md` | Structured distillation: root causes, lessons, reusable assets | End of phase / project | Future you |

> Copy-ready templates: [PROJECT.md](_TEMPLATE/PROJECT.md) | [LOG.md](_TEMPLATE/LOG.md) | [REVIEW.md](_TEMPLATE/REVIEW.md)

**Do not mix them.** Putting debug play-by-plays into `PROJECT.md` or final verdicts into `LOG.md` degrades both.

---

## Relationship to CASES

| | CASE | Project Log |
|---|---|---|
| Granularity | One specific problem | One entire project |
| Goal | Root-cause thoroughly and make conclusions reusable | Preserve context and decision trail |
| Link | Major project blockers → promoted to a CASE | CASEs are referenced from the project's LOG |

> Example: `PROJ-001`'s LOG documents "some instance coordinates sit off-grid," which is spun out into [CASE-001](../cases/CASE-001_mos_instance_grid.md).

---

## Relationship to `12_Learning_Backlog`

Whenever a log reveals a **skill gap** ("I am always slow at doing X"), do not leave it as a complaint in the log—file it under [12_Learning_Backlog](../12_Learning_Backlog/README.md) and write the conclusion back once solved.

---

## Logging Discipline

- ✅ Write **concrete numbers and coordinates**: "Blocked 3 hours; tried A and B; B worked"
- ✅ Write **initial misjudgments**: "I first blamed a PCell bug, but it turned out to be..."—this is the highest-value content
- ❌ Write "Worked on layout today, good progress" (zero signal)
- ❌ Record unverified guesses as conclusions (your future self will treat them as fact)
- ❌ Paste huge raw tool logs (extract the key few lines and link to the raw file path)

---

## Active Projects

| ID | Project | Process | Status | Primary Blocker |
|---|---|---|---|---|
| [PROJ-001](PROJ-001_180nm_analog/PROJECT.md) | 180nm Analog Blocks (PLL-class) | 180nm | 🟡 In progress | Grid / PCell geometry anomaly |
