# Resistor Segment and Connection (Series/Parallel Equivalents and Dummy Connections)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Version | ⚠️ TBD -> Q-001 (the property form opens with `q` in Virtuoso consistently across versions; field names vary by PDK) |
| Applicable PDK | 🔶 Strongly dependent: field names, default semantics, dummy handling, and sheet resistance for Segment / Connection all vary by PDK -> Q-004 / Q-060 |
| Evidence Source | Sheet resistance formula `R = Rsh·L/W` and series/parallel equivalents: general circuit/device fundamentals (E3); opening the property form via `q` is observed in this project (E1; individual field names not exhaustively recorded); "whether R changes as Segment increases depends on PCell semantics" is inferred in this repo (E5), not yet verified on this PDK's resistor PCell |
| Evidence Level | E3 (equivalent calculation) / E1 (opening property form) / E5 (specific PCell semantics) |
| Verification Date | Unverified (math is self-evident; field names and dummy behavior of this PDK's resistor PCell have not been tested) |
| Related Cases | — |
| Revision Log | 2026-11-17 · Added §4.5 separating electrical connection / physical placement / dummy terminal biasing and §4.6 placement diagram · Clarified that paralleling dummies is not a universal rule<br>2026-11-17 · Initial draft · Marked the relationship between segment count and resistance as PCell-semantic dependent rather than generalizing |

## 1. Name

Resistor Segment and Connection (segmentation and series/parallel wiring)

## 2. English Name and Abbreviation

Resistor Segment / Connection (Series / Parallel)

## 3. Definition

- **Segment**: A geometric parameter specifying how many **segments** a resistor body is folded into on the layout.
- **Connection**: How those segments are **wired together** — in series or in parallel.
- **Series / Parallel**: Can refer either to the `Connection` setting (within a single device instance) or to the combination of **multiple device instances** (`m` or multiple instances). **These are not the same thing** — see §8.

Segment count is **geometry**; connection is **topology**. For the same set of segments, wiring them in series versus parallel changes the resistance by a factor of N² (relative to a single-segment baseline).

## 4. How It Works

### 4.1 Sheet Resistance Formula

```
R = Rsh × (L / W)
```

`Rsh` is sheet resistance (Ω/□, set by the process), `L` is the length along current flow, and `W` is the width.

Corollary: **`R` depends only on the ratio "total length / width"**, not on how many segments it is folded into — as long as how the segments are connected is clearly defined.

### 4.2 Series and Parallel Equivalents

Assume each single segment has length `L`, width `W`, resistance `R_seg = Rsh·L/W`, and there are `N` segments total.

| Connection | Total Length | Equivalent Width | Equivalent Resistance | Physical Picture |
|---|---|---|---|---|
| **Series** | N·L | W | **N × R_seg** | Current passes sequentially through `N` segments; path is longer |
| **Parallel** | L | N·W | **R_seg / N** | Current splits into `N` branches; effectively wider |

One-line takeaway:

> **Series = longer; Parallel = wider.**
> They are equivalent in resistance to "drawing a single longer or wider resistor," **but not equivalent in matching, parasitics, area efficiency, or current density**.

### 4.3 Worked Examples

**Assumptions** (for arithmetic illustration only; check the PDK for real values): `Rsh = 200 Ω/□`, `W = 2 μm`.

**Example 1 · Single Segment**

```
L = 10 μm
R = 200 × (10 / 2) = 1000 Ω
```

**Example 2 · 4 Segments in Series (fixed total length, simply folded)**

```
Each segment L = 2.5 μm, 4 segments in series -> total length 10 μm
R = 200 × (10 / 2) = 1000 Ω        <- same as single segment
```

Conclusion: **Folding into series segments does not change resistance**; it changes the shape (aspect ratio, footprint, parasitic distribution).

**Example 3 · 4 Segments in Parallel (identical copies wired in parallel)**

```
Each segment L = 10 μm, W = 2 μm, R_seg = 1000 Ω
4 segments in parallel -> R = 1000 / 4 = 250 Ω
Equivalent width = 4 × 2 = 8 μm, equivalent R = 200 × (10/8) = 250 Ω   <- both methods agree
```

Conclusion: **Parallel wiring lowers resistance by a factor of N at the cost of N× area** (same as widening `W`).

**Example 4 · Back-Calculating a Design**

Target `R = 2 kΩ`, `Rsh = 200`, `W = 2 μm`:

```
Required L/W = 2000 / 200 = 10  ->  L = 20 μm
Option A: 1 segment × 20 μm (long and thin; high square-area efficiency, but sensitive to gradients)
Option B: 2 segments × 10 μm in series (more compact; averages gradient along length)
Option C: 4 segments × 5 μm in series (most compact; higher bend/corner parasitics)
```

**All three options give the same resistance.** The choice depends on area, matching (gradient direction), parasitics (bends and heads), current density, and PCell support.

### 4.4 Why PCells Provide Segment

- Long resistors must be folded; otherwise they form skinny strips that are hard to match and route.
- Segmented layouts enable **interdigitated / common-centroid** arrangements to cancel process gradients.
- Parameterizing segment count allows schematic-driven layout control.

### 4.5 Separating Three Distinct Meanings of "Connection" (Most Easily Confused Layer)

When discussing resistors, at least three non-equivalent concepts all get called "connection":

| Layer | Question Asked | Typical Values | What Changing It Affects |
|---|---|---|---|
| **Electrical Connection** | How are segments wired in the circuit? | Series / parallel / floating / tied to a fixed net | **Resistance**, current density, matching |
| **Physical Placement** | How are segments arranged on the layout? | Serpentine folded, side-by-side, common-centroid, mirrored, flanked by dummies | Area, gradient sensitivity, parasitics, matching environment |
| **Dummy Terminal Biasing** | Where are the dummy terminals tied? | Floating / tied to one end of main resistor / tied to supply or ground / handled internally by PCell | Potential stability, parasitic coupling, whether effective W/L changes |

> **All three layers combine independently**: physically side-by-side segments can be electrically in series; electrically parallel segments can have floating or grounded dummy terminals.
> Therefore, saying "dummies are connected in parallel" **must specify which layer is meant** — it may mean "electrically paralleled with the main resistor" or merely "placed physically side-by-side." The consequences are completely different.

**There is no universal answer to "should dummy resistors be paralleled?"** (-> Q-060):

- If meaning **electrically in parallel**: this alters effective resistance and current distribution. It is valid only when the PCell is explicitly designed that way and design requirements allow it. **Do not treat it as a universal rule across all PDKs or resistor types.**
- If meaning **physically side-by-side**: this is standard dummy placement (giving both sides of the main resistor an identical environment) and is unrelated to electrical wiring.
- If meaning **terminal biasing**: the usual goal is giving dummy terminals a defined potential (same net as the main resistor, supply/ground, or internal PCell handling) to avoid floating-potential ambiguity and noise coupling. However, **where to tie them depends on the PDK and design**; verify whether floating is allowed in the PDK docs.

⚠ Decision order: **First check PCell documentation / inspect generated geometry to verify default wiring -> check design requirements -> only then decide whether to modify.** Do not judge by appearance alone — identical geometry can hide completely different contact and metal routing (§7 Step 4).

### 4.6 Physical Placement Diagram for Series / Parallel and Dummies

```
Series (segments connected head-to-tail; current flows sequentially)
   in ──[ R1 ]──[ R2 ]──[ R3 ]──[ R4 ]── out
        Can be folded into a serpentine shape to shorten footprint
   Equivalent: R = 4 × R_seg   (total length 4L, width W unchanged)

Parallel (both ends of each segment tied to the same two nodes)
        ┌──[ R1 ]──┐
   in ──┼──[ R2 ]──┼── out
        ├──[ R3 ]──┤
        └──[ R4 ]──┘
   Equivalent: R = R_seg / 4   (equivalent width 4W, length L unchanged)

Matched placement with dummies (physically side-by-side; electrical wiring set separately)
   [D] [R1] [R2] [R3] [R4] [D]   <- D = dummy, keeping both ends in identical environments
        ^ Segments are still wired per the Connection setting, independent of side-by-side placement
```

> **Where `[D]` terminals are connected** belongs to Layer 3 in §4.5 and is not shown in this diagram. The diagram illustrates physical arrangement only and does not replace PCell documentation.

## 5. Why It Matters

- Miscalculating resistance is one of the most expensive analog layout mistakes: bias points shift globally and often remain hidden until post-layout simulation.
- Segment count and connection type impact **matching** and **parasitics**, not just resistance.
- Wrong dummy wiring alters device surroundings and parasitics, degrading matching instead of improving it.

## 6. When to Use

**Recommended**

- Long resistors (large `L/W`) that must be folded
- Matched resistor pairs (identical segment count, orientation, and mirrored layout)
- Achieving target resistance within a constrained footprint (parallel resistance reduction)

**Avoid / Use Caution**

- Focusing only on resistance while ignoring parasitics: bends and resistor heads introduce extra R/C
- Using parallel wiring to reduce resistance instead of widening `W` without evaluating current density distribution
- Expecting a `Connection` change to automatically preserve the right resistance — **parameter semantics depend on the PCell**

## 7. Practical Workflow in Virtuoso / Calibre

### Step 1 · Open Device Properties

Select the resistor instance, press **`q`** (equivalent to menu `Edit – Properties`), and inspect the parameters in the form.

Typical fields (exact **field names vary by PDK — do not copy blindly**):

| Parameter of Interest | Possible Field Names | Notes |
|---|---|---|
| Width / Length | `w` / `l` (or `W` / `L`) | Per-segment dimensions |
| Segment Count | `segments` / `seg` / `number of segments` | Number of folds/segments |
| Inter-Segment Connection | `connection` / `conn` / `series/parallel` | 🔶 Semantics must be verified experimentally |
| Multiplier | `m` / `multiplier` | **Instance-level parallelism**, distinct from `Connection` |
| Dummy | `dummy` / `dummies` / `end dummy` | Whether added and how many |
| Resistance Value | `R` (read-only or editable) | Some PCells display the computed resistance directly |

### Step 2 · Confirm the PCell's Segment Semantics (Critical — Do Not Guess)

Both implementations exist for the same "segment count" field:

| PCell Semantics | After Changing Segment Count | Resulting R |
|---|---|---|
| **Fixed total length** (folding only) | Shape becomes more compact; total `L` unchanged | **Unchanged** |
| **Fixed per-segment length** (`segments` = series count) | Total `L = N × L_seg` | **Multiplies by N** |

**How to verify**: Change segment count -> inspect `R` in the form (if available) or measure total bbox length -> re-check the formula.
This step is mandatory; otherwise every subsequent resistance calculation is guesswork (-> Q-060).

### Step 3 · Calculate and Cross-Check Resistance

1. Measure **total length** and **width** from the layout (exclude dummies and heads if included in bbox)
2. Compute `R = Rsh × L_total / W`
3. Compare against the expected schematic resistance (if off by more than 10%, suspect a measurement error before blaming the process)

### Step 4 · How to Connect Dummy Resistors

**There is no universal answer; it depends on PCell implementation and design intent.** Decision framework:

| Connection | Pros | Risks | When to Use |
|---|---|---|---|
| **Floating (unconnected)** | Simplest; often the PCell default | Charge buildup, undefined potential, possible noise coupling | Short dummies, non-critical blocks; confirm PDK allows it |
| **Tied to one end (same net as main resistor)** | Defined potential | Changes effective W/L and parasitics; may alter matching | When a defined potential is needed |
| **Tied to supply / ground** | Most stable potential | Adds capacitance to supply; may create a noise path | Explicit shielding/decoupling requirements |
| **Handled internally by PCell** | Hands-off | **You may not know how it is actually wired** | Must inspect PCell docs and generated geometry |

⚠ **Do not treat "paralleling dummies with the main resistor" as a universal rule.** Some PCells tie end dummies in parallel by default, some leave them unconnected, and some connect only one side. **Getting it wrong changes both resistance and matching** and is very hard to spot visually (identical geometry; only contacts and metal routing differ). -> Q-060

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| Changing `segments` shifts R by N× from expected | Misjudged PCell segment semantics (fixed total L vs. fixed segment L) | Global bias current shift; caught only in post-layout sim |
| Using `m` as series count | `m` is **instance-level parallel**, not series | Resistance becomes `1/m` (completely wrong direction) |
| Inverting series/parallel math | Remembering parallel as increasing resistance | Off by N² |
| Calculating body R only, ignoring heads | Omitting head/end resistance and contact resistance | Large error on low-value resistors (heads dominate small R) |
| Uneven current density in parallel branches | Unequal metal routing lengths across branches | Local heating / EM risk (-> Module 06) |
| Wrong dummy wiring | Assuming parallel when actually floating, or vice versa | Both resistance and matching drift; very hard to spot geometrically |
| Using `stretch` to change segment count | Breaks PCell parameter-to-geometry consistency | Parameters become invalid; cannot regenerate parametrically (CASE-001/002) |
| Assuming R is correct because DRC/LVS passed | LVS compares **extracted values**; simplified extraction models can pass with wrong R | See Discipline D1 |

## 9. Debugging Procedure

1. **Inspect form parameters first**: read `w`, `l`, `segments`, `connection`, and `m`, then calculate before measuring.
2. **Measure geometry**: total length (along current flow) and width; verify dummies are excluded.
3. **Check LVS-extracted value**: compare the netlist `R` against hand calculation; if mismatched, inspect extraction models and head handling.
4. **Compare against schematic**: verify target resistance and allowed tolerance (matched pairs usually have tighter specs).
5. **Change one parameter and recalculate**: quickly verify or falsify your understanding of the PCell semantics.

## 10. Verification Checks

| Check | Method | Pass Criteria |
|---|---|---|
| Resistance | Hand-calculated `Rsh·L/W` vs. LVS-extracted value | Difference explainable by heads/contacts |
| Matching | Equal segment count, orientation, and W/L symmetry across paired resistors | Mirrored bbox and layer stack match |
| Current Density | Size metal width / parallel branches for max current | Meets PDK current density rules (-> 06-04) |
| Topology | Highlight net and trace inter-segment metal | Matches `Connection` setting (series/parallel) |
| Dummy Wiring | Inspect whether contacts/metal connect dummies to main resistor | Matches design requirement, not just "looks right" |

## 11. PDK and Tool Version Differences

| Item | Variation | Tag |
|---|---|---|
| Parameter field names | `segments` / `seg` / `rseg`, etc., are non-standard | 🔶 Q-004 |
| Segment semantics | Fixed total length vs. fixed per-segment length **differs across PCells** | 🔶 Q-060 |
| `Connection` values | Whether `series`/`parallel` are built in or restricted to one option | 🔶 |
| Default dummy wiring | Whether end dummies are auto-paralleled with the main resistor | 🔶 |
| `Rsh` and head corrections | Process-dependent; some PDKs provide head-resistance parameters | 🔶 |
| `q` form layout | Field grouping varies across versions, but hotkey entry is consistent | 🔷 |

## 12. Related Knowledge Links

- This repo: [BJT / Resistor / Capacitor Layout Essentials (04-02, ⬜ TBD)](../README.md)
- This repo: [Finger / Multiplier / Dummy Trade-offs (04-03, ⬜ TBD)](../README.md)
- This repo: [Current Density Calculation and Metal Width Selection (06-04)](../../06_Power_And_High_Current/README.md)
- This repo: [Coordinates and Grid System (01-10)](../../01_Virtuoso_Operations/07_grid_and_coordinates/grid_fundamentals.md)
- External: Resistor PCell guide and sheet resistance table for this project's PDK (⚠️ document name TBD -> Q-004)
