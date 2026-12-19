# CASES · Engineering Case Index

> Case = a real issue that actually occurred, backed by field evidence and a documented debug process. Unlike "knowledge entries," cases preserve **initial wrong assumptions**, because those are often the most instructive part.
> Every case must include: symptom, environment, confirmed facts, hypotheses (with evidence levels), debug steps, decision criteria, disposition, and open items.

---

## Case List

| ID | Title | Modules Involved | Severity | Status | Keywords |
|---|---|---|---|---|---|
| [CASE-001](cases/CASE-001_mos_instance_grid.md) | MOS instance coordinates off the 0.005 μm grid while DRC passes | 01 / 07 / 09 | Medium | 🟡 Analyzing | off-grid, instance origin, snap grid, mfg grid, batch alignment |
| [CASE-002](cases/CASE-002_gate_single_side_extension.md) | MOS PCell gate extends 0.001 μm extra on one side | 01 / 09 | Medium | 🟡 Analyzing | PCell, gate extension, 1 DBU, asymmetric geometry |
| [CASE-003](cases/CASE-003_substrate_floating_and_shared.md) | Floating and shared substrate: label shows VSS yet connects to another net | 04 / 05 / 07 / 09 | TBD | 🟡 Analyzing | substrate/body, floating, tap, DNW, SUBD/PSUB2, soft connect, substrate sharing |

---

## Case Numbering Rules

`CASE-NNN_short_title.md`. Numbers strictly increment and are never reused. Retired cases change status to `archived`; files are never deleted.

## Case Statuses

| Status | Meaning |
|---|---|
| 🔴 open | Symptom recorded; root cause not yet isolated |
| 🟡 Analyzing | Hypotheses formed and currently being verified |
| 🟢 Closed | Root cause confirmed + disposition complete + verification evidence attached |
| ⚪ archived | Cannot reproduce or obsolete; retained for reference |

## Evidence Levels (for Labeling Hypotheses)

| Level | Meaning |
|---|---|
| E1 | Direct firsthand measurement / screenshot / log evidence |
| E2 | PDK documentation or verbatim foundry rules |
| E3 | Official manual or tool documentation |
| E4 | Community experience or secondhand account |
| E5 | Speculation with no supporting source |

**Rule: E5 conclusions must never be placed in "Disposition / Recommended Actions"—they belong strictly under "Hypotheses to Verify."**

---

## New Case Template (Copy to Use)

```markdown
# CASE-NNN · Title

- Status:
- Date Discovered:
- Environment: Virtuoso version / PDK / process node / block
- Modules Involved:
- Last Updated:
- Revision History: Date · What changed · Why

## 1. Symptom
(Objective description without judgment)

## 2. Confirmed Facts
| # | Fact | Evidence | Level |

## 3. Hypotheses and Verification
| # | Hypothesis | Verification Method | Conclusion | Level |

## 4. Debug Steps (Reproducible)
1.

## 5. Root Cause

## 6. Disposition

## 7. Verification Results

## 8. Open Items / TBD

## 9. Reuse Guidance
```

> Case metadata matches knowledge entries (`docs/KNOWLEDGE_TEMPLATE.md`): **Status / Environment / Last Updated / Revision History** are the four mandatory fields. Cases do not have a separate "Applicable PDK" field—the Environment line already includes it, and a case is by nature "one observation under a specific PDK," so it cannot automatically be extrapolated.
