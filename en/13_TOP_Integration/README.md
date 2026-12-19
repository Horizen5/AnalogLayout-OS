# 13 · TOP Integration (Chip-Level Integration)

> **Problem Solved**: No matter how clean individual blocks are, TOP integration still triggers rework over "boundary conditions" such as PADs, ESD, Seal Ring, and power domains.
> These are not "a few blocks tacked on at the end"—they are **the chip's sole physical interface to the outside world**. If they are wrong, correct blocks will not save the chip.

---

## Module Scope

This module covers the ring **"outside the blocks, inside the chip,"** as well as how individual blocks assemble into a complete die.

```
           ← scribe lane: destroyed during dicing, belongs to no die
┌──────────────────────────────────────────────┐
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │  seal ring (must be closed)
│ ▓  ┌────────────────────────────────────┐  ▓ │
│ ▓  │ [PAD]  [PAD]  [PAD]  [PAD]  [PAD]  │  ▓ │  pad ring
│ ▓  │  ┌──────────────────────────────┐  │  ▓ │
│ ▓  │  │                              │  │  ▓ │
│ ▓  │  │       Core (block area)      │  │  ▓ │  ← territory of 04 / 05 / 06 / 07
│ ▓  │  │                              │  │  ▓ │
│ ▓  │  └──────────────────────────────┘  │  ▓ │
│ ▓  │ [PAD]  [PAD]  [PAD]  [PAD]  [PAD]  │  ▓ │
│ ▓  └────────────────────────────────────┘  ▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
└──────────────────────────────────────────────┘
           ↑ die boundary sits just outside the seal ring
```

**The outside-in order is fixed**: scribe lane → die boundary → seal ring → pad ring → core.

This hierarchy dictates the TOP workflow: **fix the die size first, place the pads second, then allocate the core**. Doing it backwards means finishing the core only to find pads do not fit, forcing a complete floorplan restart.

---

## Boundaries with Other Modules

This is where the module is most easily misapplied. Division of ownership:

| Topic | Owner | Rationale |
|---|---|---|
| Intra-block floorplan, signal flow, power direction | **04** (`05_floorplan`) | Block-internal placement decisions |
| Intra-block power trace width, IR/EM estimation | **06** | Device and metal-width calculation methods |
| Inter-block routing, interface layers and widths | **05** (`07_top_routing`) | Routing strategy |
| Running and interpreting DRC / LVS / ERC / PEX | **07** | Verification flow and result analysis |
| **Die size, pad placement, ESD layout, seal ring, scribe lane, package interface** | **13 (this module)** | Chip boundary conditions beyond any single block's authority |
| **TOP-level power-domain partitioning and ground topology** | **13** (strategy) + **06** (sizing) | How to split domains is an integration decision; trace width is a 06 calculation |
| **TOP signoff checklist** | **13** (checklist) + **07** (execution) | What to check is an integration decision; how to run it is a 07 flow |

> In short: **"inside a block" → 04/05/06; "between blocks and chip boundary" → 13; "how to verify" → 07.**

---

## Competency Checklist

| Competency | Passing Criteria |
|---|---|
| Space planning | Can explain the ordering and mutual constraints of die / seal ring / pad ring / core, and calculate actual usable core area |
| PAD planning | Knows pad locations are set by packaging and test, and can partition pads by signal type (power/analog/digital/clock) |
| ESD | Knows every I/O needs an ESD path and where distance constraints between protection devices and pads come from (🔶 PDK-dependent) |
| Seal Ring | Knows it must stay closed, breaks require PDK-specified handling, and never opens it ad hoc |
| Package interface | Can read a package pinout and bonding diagram, and knows who defines bond pad size/pitch |
| Power domains | Can partition TOP power and ground domains and explain where and why they tie together |
| Signoff | Can list checks unique to TOP level (checks that do not appear at block level) |

---

## Entry Plan

| ID | Entry | Directory / File | Status | Core Question Answered |
|---|---|---|---|---|
| 13-01 | **Die Space Hierarchy and Boundary Stack** | [`01_die_boundary/space_hierarchy.md`](01_die_boundary/space_hierarchy.md) | 🟡 draft | What sits inside what? How much margin between layers? Why is the order fixed? |
| 13-02 | PAD Placement and PAD Ring Planning | `02_pad_placement/` | ⬜ todo | Are pad positions driven by the package or the circuit? How to zone them? |
| 13-03 | ESD Protection Structures and Layout Constraints | `03_esd/` | ⬜ todo | How does each I/O's ESD path run? Where do the rules come from? |
| 13-04 | Seal Ring | `04_seal_ring/` | ⬜ todo | Why must it be closed? How are gaps handled? |
| 13-05 | Scribe Lane | `05_scribe_lane/` | ⬜ todo | How wide is it? What can go in it, and what must never go in it? |
| 13-06 | Package / Bonding Interface | `06_package_bonding/` | ⬜ todo | Who governs bond pad size, pitch, loop profile, and BGA balls? |
| 13-07 | TOP Power Domains and Ground Network | `07_power_domain/` | ⬜ todo | Split analog/digital grounds or not? Where do they join? |
| 13-08 | TOP Signoff | `08_top_signoff/` | ⬜ todo | What extra items does TOP check compared to block level? |
| 13-09 | Inter-block Interface Definition (pin pos / layer / width / shield) | `07_power_domain/` | ⬜ todo | How to freeze inter-block interfaces to avoid endless churn |

> ⚠️ **This module gives frameworks and criteria only, never hardcoded numbers.** Pad dimensions, pitch, seal ring width, scribe lane width, and ESD rules **all depend on the PDK and package**. Recording concrete numbers here guarantees they will be misapplied to another process.

---

## Core Principles (General, PDK-Independent)

1. **Space is consumed layer by layer, not allocated once.**
   Die size − seal ring − pad ring = usable core area. Each outer layer claims a ring; drawing the core before boundaries forces rework.

2. **PAD positions are dictated by packaging and test, not circuit preference.**
   Bond pads must align with the package lead frame / BGA balls—these are assembly-house and test-board constraints. Layout must comply rather than saying "I want this signal here."

3. **ESD is part of the PAD, not a bolt-on ornament.**
   Every external pin needs a low-impedance discharge path, and the **distance** between protection devices and the protected node directly governs clamping effectiveness and parasitics. Distance rules come from the PDK ESD specification (🔶 PDK-dependent; no numbers stored here).

4. **The Seal Ring must be closed.**
   Its purpose is to stop dicing micro-cracks from propagating into the die. Any gap cut for routing breaks continuity; gap handling must follow PDK rules, never ad-hoc judgment.

5. **The Scribe Lane does not belong to the chip—never place circuits in it.**
   The entire lane is sawed away during dicing. Putting circuitry there does not merely waste area—it guarantees failure.

6. **Power-domain partitioning is a noise decision, not a routing decision.**
   Whether to split grounds and where they connect determines substrate noise and ground-bounce paths. Decide this during floorplanning; changing it after routing equals starting over.

7. **TOP signoff ≠ sum of block signoffs.**
   Inter-block spacing, antenna, density, EM/IR, and TOP-only structures (pads, seal ring) are invisible at block level.

---

## Common Mistakes (Module-Specific)

| Symptom | Cause | Consequence |
|---|---|---|
| Pads do not fit after core is finished | Drawing core before fixing die / pads | Full rework; all blocks shift |
| Cutting a gap in the seal ring for routing | Not knowing the seal ring must stay closed | Reliability hazard; PDK may fail directly |
| I/O device close to pad but missing ESD path | Treating ESD as an afterthought | Pin has no protection; fails ESD testing |
| Placing pads wherever the circuit prefers | Ignoring package pinout | Crossing bondwires or unpackageable die |
| Merging analog/digital ground broadly at TOP | Assuming "all grounds are ground" | Substrate noise coupling; degraded, hard-to-debug performance |
| Assuming tapeout-ready because block DRCs pass | Not running TOP-level verification | Every TOP-only violation escapes detection |
| Placing test keys overlapping the dicing street | Not knowing scribe lane boundaries | Test key destroyed or contaminates the die |

---

## Scope Disclaimer and Open Items

All entries in this module are currently marked **draft/todo** because concrete values (pad size, pitch, seal ring width, scribe lane width, ESD rules) must come from the project's PDK and packaging spec, neither of which has been obtained yet.

See [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md) §7 (Q-050 ~ Q-057) for open items: PAD pitch and dimensions, ESD rule source, whether seal ring is PDK-supplied, scribe lane width, package type and bond diagram, power-domain rules, TOP signoff checklist, and die-size constraint source.

---

## Related

- [01_Virtuoso_Operations](../01_Virtuoso_Operations/README.md) (coordinates and grids)
- [04_Layout_Optimization/05_floorplan](../04_Layout_Optimization/README.md) (block-level floorplanning)
- [06_Power_And_High_Current](../06_Power_And_High_Current/README.md) (metal width / IR / EM calculations)
- [07_Physical_Verification](../07_Physical_Verification/README.md) (verification execution)
- [ROADMAP L4](../ROADMAP.md) (TOP integration competency acceptance)
