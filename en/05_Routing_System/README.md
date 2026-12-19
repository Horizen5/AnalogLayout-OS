# 05 · Routing System

> **Problem Solved**: Routing is not just "getting things connected". Every wire introduces parasitics, consumes area, and can become a noise coupling path.
> This module organizes routing **by signal type**, not by tool feature.

---

## Module Goals

- Choose routing strategies by signal nature (differential / clock / bias / power each have distinct requirements)
- Control routing parasitics so post-layout simulation drift stays bounded
- Handle TOP-level routing and inter-block interfaces

## Skill Checklist

| Skill | Proficiency Standard |
|---|---|
| Basic routing | Proper single-wire/bus usage and clean layer transitions |
| Differential routing | Length-matched, spacing-matched, same layer, symmetric vias |
| Sensitive signals | Shielding awareness for clocks/biases; avoid noisy regions |
| Power & ground | Adequate width, clean topology, minimal region crossings |
| VIA | Proper sizing, count, and stacking satisfying design rules |
| Pin Access | Pin exit direction compatible with upper-level routing |
| Congestion | Anticipate bottlenecks and adjust floorplan proactively |
| TOP-level | Consistent block interfaces and controlled inter-block routing |

## Classification by Signal Type (Core Thread)

| Signal Type | Core Requirement | Primary Risk | Mitigation |
|---|---|---|---|
| **Differential** | Complete symmetry | Mismatch, degraded CMRR | Equal length & spacing, same layer & via count, avoid one-sided detours |
| **Clock** | Low parasitics, low coupling | Jitter, crosstalk | Short, wide, shielded, avoid running parallel to sensitive analog lines |
| **Bias / Reference** | Ultra-low noise, low IR | Noise injection, voltage shift | Wider trace, shielded, keep clear of digital blocks, minimize vias |
| **Power / Ground** | Current capacity, low impedance | IR Drop, EM | Wide, meshed, multi-via arrays (→ Module 06) |
| **General signal** | Connected, minimal detour | Area | Shortest path |

## Key Insights

**Routing parasitics are cumulative, not isolated to a single trace.** Each individual wire may pass checks, yet ten parallel traces together add enough coupling capacitance to noticeably alter node behavior. Maintain a **global parasitic budget** during routing (paired with Module 04 floorplanning).

**Symmetry must persist all the way to the top metal layer.** Matched devices with asymmetric routing undo the matching effort (especially for differential pairs).

**Connection and naming are three separate things**: geometric contact (physical connection), net ownership (electrical connectivity), and net / pin / label text (naming) do not substitute for one another; placing a pin ≠ connecting it. See [Connection and Naming System](01_basic/connection_vs_naming.md).

## Subdirectory Guide

| Directory | Contents |
|---|---|
| `01_basic` | Single/bus routing, layer selection, parasitic estimation |
| `02_differential` | Differential pair routing, length matching, symmetry checks |
| `03_clock_bias` | Clock trees / bias networks, shielding |
| `04_power_ground` | Power/ground routing (details in Module 06) |
| `05_via` | Via sizing, stacking, layer transitions |
| `06_pin_access` | Pin placement planning, congestion |
| `07_top_routing` | TOP-level routing, block interfaces |

## Existing Entries

For the full list, see [INDEX.md](../INDEX.md#05_routing_system--routing-system). Currently available:

- 🟡 [Fly Pin Auto Placement (Pin Placement / `_vfpPlacePin` / flight line)](06_pin_access/fly_pin_placement.md)
- 🟡 [Electrical Connectivity / Physical Connection / Naming System (Net / Pin / Label / Terminal / Layer / Hierarchy)](01_basic/connection_vs_naming.md)

> The note above captures "placing a pin ≠ connecting it": flight lines are driven by connectivity and disappear only when real metal is drawn.

## Boundaries with Other Modules

- Power network **current capacity / EM / IR** → Module 06; this module only covers routing topology
- DRC checks for wire width / spacing → Module 07
- Open / Short / Port / Net Mismatch classification → [07-10](../07_Physical_Verification/01_drc/verification_check_categories.md)
- Post-layout degradation caused by routing → 07-04

## Open Questions

| Question | ID |
|---|---|
| PDK min width / spacing / current capability table per layer | Q-004 |
| Company routing standard (layer assignment conventions) | Q-030 |

## Common Pitfalls in This Module

1. Unequal via counts on the two sides of a differential pair—a few ohms difference becomes millivolts of mismatch at milliamp currents
2. Routing bias lines underneath digital blocks
3. Detouring an unrelated wire over a matched region, breaking the local environment
4. Sizing power traces to "just connect" instead of calculating required current
5. Assigning block pin locations arbitrarily and reworking everything during TOP integration
