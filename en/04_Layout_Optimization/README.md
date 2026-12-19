# 04 · Layout Optimization

> **Problem Solved**: Moving from "fitting transistors on the canvas" to "knowing why they belong there."
> The core competitive edge of analog layout is not drawing speed, but **layout decision-making**: trading off matching, isolation, parasitics, and area.

---

## Module Objectives

- Independently build matched layouts for current mirrors and differential pairs, and justify every geometric choice
- Create block-level floorplans specifying signal flow, power distribution, and isolation boundaries
- Develop "parasitic awareness": spot potential issues while drawing

## Competency Checklist

| Competency | Acceptance Criteria |
|---|---|
| Device Layout | Correct MOS/resistor/capacitor/BJT structures with accurate `finger`/`m` conversions |
| Matching | Combine common-centroid, interdigitation, and dummies as needed; explain which gradient order is canceled |
| Differential Pairs | Symmetric routing (length / metal layer / via count) so post-layout simulation does not degrade matching |
| Current Mirrors | Clear trade-off between source/drain abutment and matching symmetry |
| Isolation | Correct use of guard rings / well taps / DNW without disturbing the matched environment |
| Parasitics | Short routing and appropriate layer selection on sensitive nodes |
| Floorplanning | Produce and explain a block floorplan sketch |

## Core Knowledge Skeleton

```
04 Layout Optimization
├── Device Layer: how to draw a single device legally and efficiently
│   ├── MOS: source/drain sharing, AABB, interdigitation, W/L/nf/m conversion
│   ├── Resistors/Capacitors: matching structures, unit-device tiling
│   └── Dummies: a tool for environment consistency, not decoration
├── Matching Layer: how to arrange multiple devices identically
│   ├── Systematic mismatch <- gradients (doping, oxide, stress, temperature)
│   │   └── Countermeasures: common-centroid, interdigitation, same orientation, same surroundings
│   └── Random mismatch <- area
│       └── Countermeasure: increase area (trades against systematic mismatch)
├── Isolation Layer: how to prevent mutual interference
│   ├── guard ring (collects injected carriers)
│   ├── well tap (prevents latch-up)
│   └── DNW (blocks substrate coupling)
└── Floorplan Layer: how to arrange blocks
    ├── Signal flow: unidirectional input -> output
    ├── Power: short, wide paths with minimal region crossings
    └── Boundaries: isolation bands separating digital / power domains
```

## Key Trade-offs (The Core of This Module)

| Trade-off | One Side | Other Side | Decision Basis |
|---|---|---|---|
| Area vs. Matching | Larger area reduces random mismatch | Higher area cost and parasitics | Mismatch budget |
| Matching vs. Parasitics | Packing devices tightly reduces gradient error | Routing congestion and coupling rise | Sensitivity priority |
| Dummies vs. Area | Consistent surroundings | Extra area and parasitics | Only add on critical matched pairs |
| Shared S/D vs. Symmetry | Saves area and lowers parasitics | Can break symmetry | Whether inside a matched pair |

## Subdirectory Overview

| Directory | Contents |
|---|---|
| `01_devices` | MOS/BJT/R/C layout, `finger`/`multiplier`/`dummy` |
| `02_matching` | Common-centroid, interdigitation, differential pairs, current mirrors |
| `03_isolation` | Guard rings, well taps, DNW, noise partitioning |
| `04_parasitics` | Parasitic sources, mitigation techniques, post-layout correlation |
| `05_floorplan` | Block floorplanning, top-level floorplan |

## Existing Entries

For the complete list, see [INDEX.md](../INDEX.md#04_layout_optimization--layout-optimization). Currently created:

- 🟡 [Resistor Segment and Connection: Series/Parallel Equivalents and Dummy Connections](01_devices/resistor_segment_connection.md)
- 🟡 [Nwell Potential Isolation for MOS Capacitors](03_isolation/nwell_potential_isolation.md)
- 🟡 [DIFF at Different Potentials: Conceptual Boundaries of DIFF/OD/Active, Implant, Well, and STI](03_isolation/diffusion_potential_isolation.md)
- 🟡 [Two Levels of Substrate Isolation and LVS Soft Connect (DNW Ring / SUBD·PSUB2 / Soft Connect)](03_isolation/substrate_isolation_soft_connect.md)

> Read the last two entries as a pair: **active regions are isolated by STI; wells are not isolated by STI.** Mixing up their criteria is the #1 source of isolation errors.

## Glossary Mapping (Scope of This Module)

> The table below maps **ownership and status only**. Term definitions are maintained centrally in [GLOSSARY.md](../GLOSSARY.md) and **are not duplicated here** (to avoid maintaining the same concept in multiple places).

| Category | Terms | Subdirectory / Entry | Status |
|---|---|---|---|
| Matching | MOS Matching, Common Centroid, Interdigitation, Dummy MOS, Differential Pair, Symmetry | `02_matching` (04-04 ~ 04-06) | ⬜ todo |
| Device Structure | Multi-Finger, Device Orientation, S/D Sharing (abutment) | `01_devices` (04-01 / 04-03) | ⬜ todo |
| Isolation | Well Isolation, Guard Ring, Substrate Contact / Well Tap, DNW, Soft Connect, PSUB2/SUBD | `03_isolation` (04-08 TBD; **04-12 / 04-13 / 04-15 created**) | 🟡 Partially created |
| Parasitics | Parasitic Capacitance, Parasitic Resistance | `04_parasitics` (04-10) | ⬜ todo |
| Floorplan | Floorplan, Signal Flow, Power Distribution, Noise Partitioning | `05_floorplan` (04-11 / 04-09) | ⬜ todo |

> `04-12` / `04-13` clarify that "different-potential DIFF ≠ different-potential Nwell" and "well isolation relies on well spacing rather than STI"; `04-14` clarifies the three layers of resistor Segment/Connection and dummy wiring. Matching entries remain the biggest gap in this module, consistent with [ROADMAP Current Position](../ROADMAP.md#current-position) ("L1->L2 transition, filling in Module 04 matching").

## Boundaries with Other Modules

- Detailed routing (length matching, layer transitions, vias) -> Module 05
- High-current wire width / EM -> Module 06
- Post-layout simulation and PEX execution -> Module 07; this module focuses only on "how to generate fewer parasitics"

## Open Questions

| Question | ID |
|---|---|
| Matching-related PDK rules (e.g., minimum dummy requirements) | Q-004 |
| Practical matching impact of 1 nm-level geometric differences | Q-026 |
| Substrate / body potential, floating, and sharing (field observation from CASE-003) | Q-069 ~ Q-078 |
| Layer names/rules for SUBD/PSUB2 in this PDK, potential difference between the two nodes, and whether soft connect is harmful (derived from CASE-003) | Q-079 ~ Q-084 |

## Common Pitfalls in This Module

1. Placing transistors in common-centroid order, then routing one side longer than the other — symmetry gets destroyed on the final metal layer
2. Adding dummies between matched devices instead of around the outer edges, actively creating an asymmetric environment
3. Letting a guard ring break the continuous environment of a matched pair
4. Sharing source/drain regions to save area while forgetting that it alters parasitics and thermal distribution on both sides
5. Sizing only for random mismatch while ignoring gradients — enlarging area will not cure systematic offset
