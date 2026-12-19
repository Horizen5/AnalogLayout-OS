# Die Space Hierarchy and Boundary Stack (Die Boundary / Seal Ring / PAD Ring / Scribe Lane)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Version | Tool-independent (concepts and geometric relationships); exact drawing methods 🔷 tool-version dependent → Q-001 |
| Applicable PDK | Layer order is PDK-independent (general); widths and spacings 🔶 PDK-dependent → Q-050 ~ Q-053 |
| Evidence Source | General industry integration flow (E3); this project has not yet performed TOP integration, no measured samples |
| Evidence Level | E3 (concepts and ordering) / E5 (specific widths and spacings, PDK data not yet obtained) |
| Verification Date | Unverified |
| Related Cases | — |
| Revision History | 2026-11-16 · Initial draft (added during second review round) |

## 1. Name

Die Space Hierarchy (layered structure of chip boundaries)

## 2. Full Term and Abbreviations

Die Space Hierarchy / Boundary Stack (Scribe Lane · Die Boundary · Seal Ring · Pad Ring · Core)

## 3. Definition

From the outside in, a chip consists of four boundary layers in a fixed order: **scribe lane → die boundary → seal ring → pad ring → core**. Each layer occupies a ring of area and serves a distinct physical purpose.

## 4. How It Works

### 4.1 What Each Layer Protects Against

| Layer | Location | Physical Responsibility | Consequence of Violation |
|---|---|---|---|
| **Scribe Lane** | Between adjacent dies; destroyed during dicing | Provides clearance for the dicing saw and hosts process control monitors / test keys | Any circuit placed here is guaranteed to be cut away |
| **Die Boundary** | Actual chip edge after dicing | Defines the physical boundary of the "chip" object | Wrong size → package, cost, and area are all wrong |
| **Seal Ring** | Closed ring just inside the die boundary | Stops dicing-induced micro-cracks from propagating inward and blocks moisture/contaminants along interlayer interfaces | Any break/gap → reliability failure path |
| **PAD Ring** | Ring of I/O bond pads inside the seal ring | Electrical and mechanical interface between die and package (wirebond or bump) | Wrong placement → crossing bondwires or unpackageable die |
| **Core** | Inside the pad ring | Functional circuitry | Insufficient area → full floorplan rework |

### 4.2 Area Is Deducted Layer by Layer

Usable core area is not the die area; it is what remains after subtracting the outer rings. Simplified relation (ignoring local notches):

```
core_width  ≈ die_width  − 2 × (seal_ring_width + pad_ring_width + gap)
core_height ≈ die_height − 2 × (seal_ring_width + pad_ring_width + gap)
```

**This equation highlights a critical fact**: increasing die size by Δ increases the core edge length by Δ, whereas widening the seal ring or pad ring by δ shrinks the core edge length by 2δ. **Boundary widths affect the core on both sides**, which is why many engineers underestimate the area consumed by the pad ring.

⚠️ The equation above is a geometric identity, not a process rule. Actual values of `seal_ring_width`, `pad_ring_width`, and gaps **depend entirely on the PDK and package** (→ Q-050 ~ Q-053); this repository does not record concrete numbers.

### 4.3 Why the Order Cannot Be Reversed

Correct planning sequence:

```
① Fix die size (constrained jointly by cost, package form factor, and pad count)
        ↓
② Place the pad ring (positions dictated by package pinout + test points)
        ↓
③ Set back the seal ring (per PDK rules, tucked inside the die boundary)
        ↓
④ What remains is the usable core area → hand off to block floorplanning
```

The classic reversed-order mistake is placing all blocks first, estimating "roughly how big a box I need," and then trying to wrap a die and pad ring around it. The resulting core area does not match, forcing **every block to shift or be rearranged**—which breaks tuned matching environments, routing symmetry, and parasitic budgets.

### 4.4 Ownership Between Layers

- **Scribe lane does not belong to any die**: it belongs to the wafer and physically disappears after dicing. Therefore, test keys placed there serve only process monitoring, never chip functionality.
- **Seal ring belongs to the die**: delivered with the chip.
- **Pad ring belongs to the die**: landing zone for package interconnects.
- **Core belongs to the die**: functional circuitry.

## 5. Why It Is Needed

Missing this hierarchy leads to three expensive mistakes:

1. **Area miscalculation**: assuming die size equals usable area, only to discover halfway through that the pad ring consumes a substantial border.
2. **Reversed workflow**: drawing the core before fixing boundaries, causing large-scale rework.
3. **Confused responsibilities**: treating the seal ring as a decorative line and cutting gaps through it arbitrarily, or stuffing ESD devices into gaps in the pad ring assuming "they are right next to each other anyway."

## 6. Applicable Scenarios

- Taking on TOP integration for the first time and understanding how a die is built "from the outside in"
- Evaluating whether a die size is sufficient (sum of block areas vs. usable core area)
- Reviewing someone else's TOP layout to check boundary compliance
- Re-confirming layer widths and spacings when migrating across PDKs

**Not applicable**: evaluating internal block placement (see module 04), sizing power metals (see module 06), or running verification (see module 07).

## 7. Actual Operations in Virtuoso / Calibre

⚠️ **Everything in this section is TBD**—this project has not yet performed TOP integration. The table below only lists items to verify, not step-by-step instructions:

| Item to Confirm | How to Confirm |
|---|---|
| Whether the PDK provides reference cells for seal ring / pads | Check PDK library list and docs (Q-052) |
| How the die boundary is defined (layer / coordinate convention) | Check PDK assembly guide or foundry delivery requirements (Q-057) |
| Pad cell names and parameters (size, pitch) | Check PDK I/O library (Q-050) |
| Who adds the scribe lane (design team or foundry) | Check tapeout flow documentation (Q-053) |
| How TOP-level hierarchy is organized (e.g., whether an assembly view is used) | Check PDK recommended flow (Q-057) |

> Until the PDK documentation is in hand, **do not draw these structures on a real project based solely on having seen someone else do it**.

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| Pads do not fit after core is finished | Drawing core before boundaries | Full rework; all blocks must shift |
| Planning with die area instead of core area | Ignoring two-sided deduction of seal ring + pad ring | Severe overestimate of available area |
| Cutting a gap in the seal ring for routing | Not knowing the seal ring must remain closed | Reliability hazard; PDK may flag errors |
| Placing test keys inside the die | Confusing scribe lane and die ownership | Wasted area with no functional purpose |
| Choosing die size by "looks big enough" | Not calculating pad count and pitch | No room to add pads later |
| Placing pads for circuit convenience | Ignoring package pinout | Crossing bondwires or unpackageable die |

## 9. Troubleshooting Method

When reviewing an existing TOP layout, inspect from the outside in, layer by layer:

1. **Measure the die outline first**: verify it matches package and project requirements.
2. **Check for a closed ring inside the die boundary**: trace the entire perimeter rather than checking only the four corners.
3. **Measure pad ring width**: verify it matches the PDK pad cell size + spacing.
4. **Compute remaining core area**: use the formula in §4.2 to back-calculate theoretical available space and compare against actual block footprint.
5. **Inspect the scribe lane region**: check whether any unintended shapes extend outside the die.
6. **Verify inter-layer spacings**: confirm seal-ring-to-die-boundary and pad-to-seal-ring distances satisfy PDK rules.

## 10. Verification Method

- **Visual layer-by-layer inspection**: toggle layers individually to ensure shapes appear only where they belong.
- **Geometric measurement**: use rulers or coordinate readouts to verify widths and spacings (do not eyeball).
- **DRC**: PDKs typically provide seal ring / pad rules, but remember **DRC passing does not guarantee structural correctness** (Discipline D1)—rules may check spacing without verifying ring closure.
- **Design review**: manual walkthroughs are more reliable than tools for checking closure and ownership issues.

## 11. PDK or Company Flow Differences

| Item | Point of Variation | Tag |
|---|---|---|
| Seal ring width and setback from die edge | Varies by foundry | 🔶 PDK-dependent (Q-052) |
| Pad size and pitch | Determined jointly by I/O library and package | 🔶 PDK-dependent (Q-050) |
| Scribe lane width | Determined by foundry dicing capability and test-key needs | 🔶 PDK-dependent (Q-053) |
| Who adds seal ring / pads | Some PDKs supply reference cells; some foundries add them during assembly | 🔶 PDK-dependent + 🟣 Company-flow dependent (Q-057) |
| Who owns the die size decision | Some projects fix it by package first, others by cost first | 🟣 Company-flow dependent |

## 12. Related Knowledge Links

- This repository: [TOP Module Overview and Entry Plan](../README.md)
- This repository: [CASE-001](../../cases/CASE-001_mos_instance_grid.md) (coordinates and grids apply equally at TOP level)
- Planned entries (todo): PAD Placement (13-02), Seal Ring (13-04), Scribe Lane (13-05), Package/Bonding (13-06)
- External: Project PDK assembly / seal ring / I/O library documentation (⚠️ filenames TBD → Q-050 ~ Q-057)
