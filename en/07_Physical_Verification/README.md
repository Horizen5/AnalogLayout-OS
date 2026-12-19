# 07 · Physical Verification

> **Problem Solved**: Verification is not "run it and see if it turns green"—it is **deciding which errors must be fixed, which can be waived, and when the tool is misleading you**.
> This module ensures every "pass" in signoff is backed by evidence.

---

## Module Goals

- Independently run DRC / LVS / ERC / PEX and interpret the reports
- Assess violation severity and triage systematically (must fix / waivable / false positive)
- Spot "false passes": errors masked by device filtering, wrong deck versions, or stale layout exports

## Verification Check Overview

| Check | What It Checks | What It Does Not Check | Common False Pass |
|---|---|---|---|
| **DRC** | Geometric compliance with process rules | Electrical correctness, matching, grid (possibly) | Incomplete deck / missing grid check |
| **LVS** | Layout-vs-schematic connectivity and device parameter match | Matching, parasitics, symmetry | Device filtering masking parallel/merge errors |
| **ERC** | Floating nodes, power/ground shorts, untied wells | Geometry rules | Some ERC checks are optional switches |
| **Antenna** | Plasma-etch charge accumulation | Other long-term reliability aspects | Checked only on specific layers |
| **PEX** | Parasitic extraction | Whether extraction accuracy is sufficient | Wrong corner or frequency setup |
| **Density** | Pattern density per layer | Local uniformity | Checking global average instead of windows |
| **EM/IR** | Current density and IR drop | Dynamic transients (tool-dependent) | Using average current instead of peak |

> For detailed definitions of rule families and error types, see [07-10 Verification Check Categories Overview](01_drc/verification_check_categories.md). For disambiguation of Runset / Rule Deck / Netlist / Device Filtering artifacts, see [07-11 Verification Artifacts and Confusions](06_calibre_runset/verification_artifacts_and_confusions.md).

## Competency Checklist

| Skill | Proficient Indicator |
|---|---|
| Run Flow | Independently configures a runset and executes cleanly |
| Read Results | Locates exact coordinates and layers in RVE |
| Triage | Assigns must-fix / waivable / false-positive with justification |
| Root-Cause | Distinguishes layout bugs from netlist or setup bugs |
| Data Hygiene | Logs deck version, runset, timestamp, and outcome for every run |

## Result Severity Classification (Core Method of This Module)

| Level | Definition | Action |
|---|---|---|
| **P0 Must Fix** | Violates a hard rule or causes functional failure | Fix immediately and rerun full regression |
| **P1 Evaluate** | Violates a soft or marginal rule | Analyze impact; fix or request waiver |
| **P2 Waivable** | Known-acceptable with sound justification | Document rationale + obtain signoff approval |
| **P3 False Positive** | Tool or rule misjudgment | Record evidence and report to foundry or CAD |

> **A waiver is not "ignoring"—it is "documented acceptance."** An undocumented or unapproved waiver is equivalent to skipping verification.

## Subdirectory Guide

| Directory | Contents |
|---|---|
| `01_drc` | DRC flow, error classification, fixes |
| `02_lvs` | LVS setup, device filtering, common mismatches |
| `03_erc_antenna` | ERC and antenna effect |
| `04_pex` | Extraction setup, post-layout simulation handoff |
| `05_density_fill` | Density checks and fill generation |
| `06_calibre_runset` | Runset structure and rule deck organization |
| `07_rve` | RVE usage and debugging tips |
| `08_signoff` | Signoff checklists, EM/IR signoff, data archiving |

## Existing Articles

See the full index at [INDEX.md](../INDEX.md#07_physical_verification--physical-verification). Existing articles cover **concepts**; flow entries 07-01 ~ 07-09 remain ⬜ todo:

- 🟡 [Physical Verification Check Categories and Error Types Overview](01_drc/verification_check_categories.md) (DRC rule families / LVS error families / other checks)
- 🟡 [Verification Artifacts and Eight Commonly Confused Concept Pairs](06_calibre_runset/verification_artifacts_and_confusions.md) (including Ignore / Filter / Reduce / Remove, DRC Pass vs. manufacturing compliance, and LVS Pass vs. layout quality)

> Both articles cover **concepts and criteria only**: no rule values and no tool-specific commands. Field/switch details always defer to "check local PDK / tool docs" (→ Q-063). Registered in [INDEX.md](../INDEX.md) Chapter 07 as 07-10 / 07-11.

## Boundaries with Other Modules

- How to edit geometry → 01 / 04 / 05
- What a rule itself means → 09 (Process Rule Index)
- Scripted batch checks → 08

## Open Questions

| Question | ID |
|---|---|
| Calibre version | Q-002 |
| Whether the DRC deck includes grid checks | Q-013 |
| Waiver approval workflow | Q-032 |
| PEX corner and frequency conventions | Q-034 |
| Whether this EDA tool's LVS terminology aligns with Calibre/SVRF (Ignore/Filter/Reduce/Remove, Property/Parameter fields, runset carrier) | Q-063 |

## Top Pitfalls in This Module

1. **Shipping after running only DRC without LVS** — DRC clean does not mean connectivity is right
2. Editing the netlist to force-match an LVS "property error"
3. Editing the layout but forgetting to re-export GDS, rerunning on stale data
4. Device filtering merging parallel transistors and masking real errors
5. Assuming DRC pass proves manufacturing grid compliance (see CASE-001)
