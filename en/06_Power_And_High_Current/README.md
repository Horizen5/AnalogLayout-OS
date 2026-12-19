# 06 · Power and High-Current Design

> **Problem Solved**: The power network looks simplest in analog layout yet fails most catastrophically.
> IR Drop degrades gain and EM causes field failures years later—neither can be patched after tape-out.

---

## Module Goals

- Design power distribution networks from current specs (topology + metal width + via counts)
- Estimate IR Drop and judge whether it is acceptable
- Select metal layers and widths according to EM rules

## Skill Checklist

| Skill | Proficiency Standard |
|---|---|
| Topology | Choose ring / mesh / tree structure and justify the choice |
| Wire width | Size from current density calculations, never by eyeballing |
| IR Drop | Produce hand estimates and locate the worst-case drop point |
| EM | Know how to look up rules and convert them into width/via requirements |
| VIA Array | Distribute vias in arrays for even current sharing, not clustered in one spot |
| Corners | Know where current crowding occurs |

## Three Core Quantities

| Quantity | Formula / Source | Layout Mitigation |
|---|---|---|
| **IR Drop** | ΔV = I × R_sheet × (L/W) | Widen, shorten, parallel multiple layers, mesh |
| **Current Density** | J = I / (W × t) | Check allowed J per layer in PDK; convert to min W |
| **EM Lifetime** | Inversely proportional to Jⁿ (Black's equation) | Lower J, add vias, avoid crowding at corners |

> ⚠️ Specific J limits and EM rules **must be read from the project PDK's EM rule deck**; values vary drastically across processes → 🔶 PDK-dependent.
> This repository **does not record specific current density numbers** to prevent misuse.

## Topology Selection

| Topology | Pros | Cons | Best For |
|---|---|---|---|
| Tree | Saves area, short wires | Current sums on shared trunks; large end-of-line drop | Low current, intra-block |
| Ring | Dual-sided feed, lower drop | Uses area; may form loops | Medium-to-high-current blocks |
| Mesh | Lowest impedance, great sharing | High area cost, complex routing | TOP-level, high current |

## Subdirectory Guide

| Directory | Contents |
|---|---|
| `01_power_distribution` | Topology, layer planning, power domains |
| `02_ir_drop` | Estimation methods, worst-case spot finding, fixes |
| `03_electromigration` | EM physics, rule lookup, width conversion |
| `04_via_array` | Via arrays, current sharing, count estimation |
| `05_current_crowding` | Corners, contacts, width transitions |

## Boundaries with Other Modules

- How to route power lines (paths, layer jumps) → Module 05
- **Sign-off flows and tools** for EM/IR → 07-08
- Thermal effects of high current on matching → Module 04

## Open Questions

| Question | ID |
|---|---|
| Current density limits per metal layer in PDK | Q-004 |
| EM rule format (J limit / area×current) | Q-004 |
| Project current budget table (peak current per block) | To be added |

## Common Pitfalls in This Module

1. Sizing wires using average current while ignoring peaks (power-up, switching transients)
2. Wide power metal paired with insufficient vias—making vias the real bottleneck
3. Sharp 90° corners with packed vias → current crowding
4. Widening parallel layers without stitching them with vias, forcing current down one layer
5. Sharing a power trunk between digital and analog blocks, injecting noise directly
