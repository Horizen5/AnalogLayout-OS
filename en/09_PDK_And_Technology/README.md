# 09 · PDK and Technology

> **Problem Solved**: The final arbiter of every layout decision is the PDK—not intuition, not forums, not AI.
> This module teaches **which PDK file to open to find the answer**.

---

## Module Goals

- Navigate a PDK directory structure independently and locate key files
- Understand Layer/Purpose naming and the role of the techfile
- Build a difference checklist between 180nm and 2-layer aluminum processes
- Develop cross-process porting inspection skills

## Skill Checklist

| Skill | Proficiency Standard |
|---|---|
| Structure | Name the essential directories/files to inspect in a PDK |
| Layers | Know the difference and use of `M1 drawing` vs. `M1 pin` |
| techfile | Look up DBU, mfg grid, layer definitions, and rule parameters |
| PCell/CDF | Read PCell parameter definitions and how they map to geometry |
| Rules | Locate a specific rule inside the rule deck / design rule manual |
| Porting | List differences between two processes and anticipate risks |

## What Is Actually Inside a PDK (Conceptual Framework)

> ⚠️ Organization varies greatly across foundries; the table below shows **common components**, not literal folder names. Always use the project PDK filenames → Q-004.

| Component | Role | Open It When |
|---|---|---|
| **techfile** | DBU, layer defs, display colors, rule parameters | Grid / coordinate issues |
| **layer map** | GDS layer number ↔ layer name mapping | Layer mix-ups on export/import |
| **PCell library** | Parameterized devices | Abnormal device geometry (CASE-002) |
| **CDF definitions** | Parameter forms, defaults, callbacks | Parameters ignored or uneditable |
| **DRC deck** | Geometric rules | Checking what DRC actually enforces |
| **LVS deck** | Connectivity & device recognition rules | LVS misidentifies devices |
| **PEX rules** | Parasitic extraction models | Unexpected post-layout shift |
| **design rule manual** | Human-readable rule explanations | Understanding why a rule exists |
| **device model** | Simulation models | Pre-layout simulation |

## Key Insights

**Layer and Purpose are distinct.** One physical layer can carry multiple purposes (drawing / pin / label / fill / dummy), each participating in different checks. Drawing a pin on `drawing` or fill on `pin` causes failures.

**DBU and mfg grid live in the techfile.** They are not rules of thumb. Every grid-related conclusion in this repo must trace back there (Q-010 / Q-011).

**A PCell is code, not static geometry.** Its shapes are computed from parameters, which can produce 1-DBU rounding differences (see CASE-002).

## Subdirectory Guide

| Directory | Contents |
|---|---|
| `01_pdk_structure` | Directory layout, key file checklist |
| `02_layer_purpose` | Layer naming, purposes, layer maps |
| `03_techfile` | DBU, grids, parameters |
| `04_pcell_cdf` | PCell parameters, CDF callbacks |
| `05_rules` | Rule organization, common rule explanations |
| `06_porting` | Cross-PDK differences, porting checklists |

## Boundaries with Other Modules

- Step-by-step operations (instantiating devices, running DRC) → Modules 01 / 07
- This module only answers what the rules are, where to find them, and why they exist

## Open Questions (Nearly Everything Here Depends on PDK)

| Question | ID |
|---|---|
| 180nm PDK name and version | Q-004 |
| 2-layer aluminum process PDK name and version | Q-005 |
| DBU value | Q-010 |
| Manufacturing Grid value | Q-011 |
| Whether DRC deck includes grid checks | Q-013 |
| Whether PCells expose single-sided extension params | Q-020 |

## Common Pitfalls in This Module

1. Treating one PDK's rules as universal and applying them blindly to another process
2. Reading DRC errors without opening the rule text—editing purely until the error disappears
3. Same layer name with different GDS layer numbers during porting, exporting wrong layers
4. Using an outdated PDK PCell whose geometry conflicts with newer rules
