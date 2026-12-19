# CASE-001 · MOS Instance Coordinates Off the 0.005 μm Grid While DRC Passes

- **Status**: 🟡 Analyzing (open)
- **Date Discovered**: 2026-11 (while inheriting a legacy project)
- **Environment**: Virtuoso Layout XL (version TBD → Q-001) | 180nm PDK (name TBD → Q-004) | Editing grid 0.005 μm
- **Modules Involved**: 01_Virtuoso_Operations / 07_Physical_Verification / 09_PDK_And_Technology
- **Last Updated**: 2026-11-16
- **Revision History**: 2026-11-17 · Added §3.4 ten-concept comparison table (including Routing/Placement Grid) and §5 Step 0 unified 9-step debug flow<br>2026-11-16 · Added impact of whole-instance translation on **external** geometry relationships (original §3.1 covered only internal invariance, omitting changes to abutment / spacing / enclosure); split §3.2 impact description into internal vs. external layers; explicitly marked §6 root causes as E5 and unusable as a disposition basis

---

## 1. Symptom

When reading coordinates of individual MOS instances in an inherited legacy project:

- Some instances have X / Y coordinates that are integer multiples of 0.005 μm;
- Other instances have X / Y coordinates that are **not** integer multiples of 0.005 μm (non-zero remainder);
- Existing DRC results **pass**;
- Manual adjustment of certain instance coordinates is needed to bring them into alignment.

**Key Question**: What is actually "wrong" with these instances? Is it a coordinate error, a geometry error, or not an error at all?

---

## 2. Confirmed Facts

| # | Fact | Evidence | Level |
|---|---|---|---|
| F1 | Current editing grid is set to 0.005 μm | Provided by user | E1 |
| F2 | MOS instances exist with coordinates not divisible by 0.005 | User observation | E1 |
| F3 | Current DRC result for this layout passes | Provided by user | E1 |
| F4 | Both on-grid and off-grid instances coexist in the same layout | User observation | E1 |
| F5 | This is an inherited legacy project (not drawn from scratch by the user) | User statement | E1 |

> The table above lists **all** reliable facts currently available for this case. Everything else is a hypothesis awaiting verification.

---

## 3. Three Concepts to Separate First

This is where investigations most often go off track. Conflating these three ideas leads to the wrong conclusion: "just snap everything to grid and call it done."

### 3.1 Instance Origin ≠ Geometry Coordinates

An instance in the database stores only two things:

1. **Origin location** `xy` (a single point)
2. **Transform** (rotation R0/R90/R180/R270 + reflection MX/MY)

Inside the master it references (expanded PCell geometry), shape coordinates are integer DBUs **relative to the master origin**.

Therefore, the absolute coordinate of any shape is:

```
absolute_coord = Transform(instance_origin, master_internal_relative_coord)
```

**Corollary**: An off-grid instance origin shifts **all geometry of that instance together** by the same amount. Relative relationships **inside** the instance remain completely unchanged.

> ⚠️ **However, "relative invariance" holds strictly inside the instance.** Relationships between the instance and **external** geometry shift by the exact same δ—a fact often overlooked:
>
> | Affected External Relationship | Typical Consequence |
> |---|---|
> | Spacing to neighboring devices | May introduce new spacing violations, or pull apart source/drain regions meant to merge |
> | Alignment to shared source/drain / shared contacts | Abutment misalignment → connectivity change, LVS mismatch, or even opens |
> | Distance to guard ring / well / tap | Weakened isolation or spacing violations |
> | Coverage (enclosure / overlap) with upper metals | Insufficient enclosure or parasitic shift |
> | Alignment to pins / labels / ports | Misaligned connection points |
>
> Thus, "rigid translation is harmless and safe to move" holds **only when the moved instance has no tight coupling to its surroundings**. This is why Step 5 requires "moving entire functional groups together, never single transistors"—only group translation preserves these external relationships inside and between groups.

### 3.2 Two Completely Different Types of "Off-Grid"

| Type | Characteristics | Risk | Countermeasure |
|---|---|---|---|
| **Rigid translation offset** | All geometry inside an instance shifts together by δ; δ may be identical or different across instances | If the foundry requires on-grid coordinates, the data is non-compliant. **Internal** relations hold, but **relations to external devices / shared S/D / guard rings shift together** → DRC may flag new spacing/enclosure errors, and LVS may mismatch at abutments | Move in groups to preserve intra- and inter-group relationships; verify external coupling before moving |
| **Internal geometry off-grid** | Instance origin may be on-grid, yet some edge inside the master sits off-grid | Could be abnormal PCell parameters, leftover manual stretch, or legacy data; **may break matching and design rules** | Analyze case by case; do not apply a blanket fix |

**How to tell them apart**: Pick two instances of the same master, then compare their bBox width/height and internal shape positions.

- Identical width/height and relative positions → rigid translation only (type 3.1)
- Differences in width/height or relative positions → different internal geometry (type 3.2); check PCell parameters or edit history

> ⚠️ **Without doing this step, everything that follows is pure guesswork.**

### 3.3 Snap Grid ≠ Manufacturing Grid ≠ DBU

| Concept | Definition | Owner | Role |
|---|---|---|---|
| DBU (Database Unit) | Smallest integer unit for database coordinates | techfile | Lower bound on data precision; commonly 1 nm, **TBD for this project → Q-010** |
| Snap Grid | Interactive cursor snapping step in the editor | User / env settings | Controls only where the cursor snaps while drawing; **not a process requirement** |
| Manufacturing Grid | Smallest positional resolution the process can reliably resolve | Foundry | **Compliance criterion**; DRC may or may not check it separately → Q-013 |

**Who mandated 0.005 μm?** If it is merely someone's chosen Snap Grid, then "not on 0.005" is not a violation at all—the real benchmark is the Manufacturing Grid. This is the very first question to settle (Q-011).

### 3.4 Consolidated Ten-Concept Reference (Shared by CASE-001 / CASE-002)

| # | Concept | What It Is | Who Sets It | Relation to This Case | Common Misjudgment |
|---|---|---|---|---|---|
| 1 | **Instance Origin** | Reference placement point of an instance in the DB (`inst~>xy`) | Place / move actions | **This case's symptom appears directly here** | Mistaking the origin for a geometry edge |
| 2 | **Snap Grid** | Interactive snapping increment in the layout editor | User / env settings | 0.005 μm can currently **only be treated as the project editing grid** | **Confusing it with Manufacturing Grid** |
| 3 | **Manufacturing Grid** | Minimum positional step resolvable by the process | Foundry | The true compliance criterion (Q-011) | Substituting Snap Grid for it |
| 4 | **Routing Grid** | Alignment grid used by routers / traces (distinct in some flows) | Tool / PDK / constraints | Governs **traces and vias**, not device origins | Conflating with Snap / Placement Grid |
| 5 | **Placement Grid** | Alignment grid for device origins during placement / auto-place (distinct in some flows) | Tool / PDK / constraints | Related to neat origin alignment; whether mandatory depends on flow | Conflating with Manufacturing Grid |
| 6 | **PCell Master** | Master cell referenced by an instance (expanded geometry) | PDK / library | Geometry lives in the master; instance holds only origin + transform (§3.1) | Thinking moving origin alters internal master dimensions |
| 7 | **PCell Parameters** | CDF parameters (W/L/nf/m/extensions, etc.) driving geometry generation | Schematic / property form | Different params → different geometry is **normal**, not a bug (Step 3) | Treating parameter differences as coordinate errors |
| 8 | **Actual Internal PCell Geometry Edges** | True bBox coordinates of poly / active shapes inside the master | PCell generation code | Check these—not the origin—to test whether internal geometry is off-grid | Reading overall bBox without inspecting shape edges |
| 9 | **DBU (Database Unit)** | Smallest integer unit in the coordinate database | techfile | Determines whether 0.001 μm equals 1 DBU (Q-010) | Mistaking displayed UI values for true DB values |
| 10 | **Rotation / Reflection (Transform)** | Combination of R0–R270, MX/MY, and translation | Instance attribute | Swaps left/right and alters absolute coords; unify before comparing (CASE-002 Step 0) | Directly overlaying devices with different transforms |

> ⚠️ **Whether Routing Grid / Placement Grid exist, what values they take, and whether they match Snap Grid depend entirely on the project's tool version, PDK, and company flow** (→ Q-001 / Q-004 / Q-012 / Q-030). The table above only delineates concepts; it **does not assume they exist or are equal in this project**.

**Three firm conclusions established by this case**:

1. **Instance Origin off Snap Grid ≠ internal PCell shapes violating Manufacturing Grid.**
   The criterion is whether the **absolute coordinates** produced by `origin + internal_master_offset` land on the mfg grid—not whether the origin lands on the editing grid. Snap Grid and mfg grid often differ. Declaring "non-compliant data" solely from `inst~>xy` mistakes an editing habit for a foundry requirement.
2. **DRC Pass does not guarantee all internal coordinates obey company editing-grid guidelines.**
   The deck may omit grid / off-grid checks (Q-013), and company rules may be stricter than DRC (Q-030). "No errors in the current deck" and "compliant with internal editing standards" are separate statements (Discipline D1).
3. **Never blindly snap all geometry to grid.**
   Global snapping alters **metal widths/spacings, via enclosures, abutment/shared S/D, and pin alignment** simultaneously, risking new DRC errors, LVS opens/shorts, and broken matching. The only safe fix is "group-level translation + regression after every step" (§5 Step 5), and only after confirming the mfg grid.

---

## 4. Hypotheses and Verification

| # | Hypothesis | Verification Method | Current Conclusion | Level |
|---|---|---|---|---|
| A1 | Legacy project was edited on a finer/coarser Snap Grid (e.g., 0.001), leaving residual coordinates | Check env files, ask original author, inspect remainder distribution across the same batch | Unverified | E5 |
| A2 | Instances were copied/imported from another cell (GDS import, cross-lib copy) carrying legacy coordinates | Check whether off-grid instances cluster in specific sub-cells; check import logs | Unverified | E5 |
| A3 | Someone used off-grid displacements during Move / align / scripted batch moves | Look for alignment scripts; inspect whether offsets follow a pattern | Unverified | E5 |
| A4 | Offsets are **rigid translations** with undistorted internal geometry (note: does not imply compliance) | Use §3.2 method | Unverified (**priority**) | E5 |
| A5 | DRC passes ≠ Manufacturing Grid compliance because the deck lacks a grid check | Search rule deck keywords; run standalone grid check | Unverified (**priority**) | E5 |
| A6 | 0.005 is only a Snap Grid, not the foundry-mandated mfg grid | Check PDK techfile / design rule doc | Unverified | E5 |
| A7 | Batch snapping breaks abutment / shared S/D, causing connectivity or DRC failures | Pilot on a small subset + DRC/LVS regression | Unverified (**do not run globally**) | E5 |

---

## 5. Debug Steps (Execute in Order; Archive Evidence at Every Step)

### Step 0 · Unified 9-Step Debug Overview (Across CASE-001 / CASE-002)

Both cases represent two symptom classes on the same set of devices (**global coordinates** vs. **internal geometry**). Proceed in order; do not advance without completing the previous step:

| # | Step | Action | Where Covered |
|---|---|---|---|
| 1 | **Check Instance Origin** | Export all `xy`, compute remainder distribution against target grid | This doc, Step 1 |
| 2 | **Check PCell Parameters** | Read full CDF table; diff matching-master instances item by item | This doc, Step 3 / CASE-002 Step 1 |
| 3 | **Check PCell Master** | Verify referenced masters match; check for flattening or older PDK versions | This doc, Step 3 |
| 4 | **Check Internal Poly / Active Edges** | Read true bBox coordinates; do not eyeball with rulers | CASE-002 §5 Step 2 |
| 5 | **Compare Left vs. Right Dimensions** | Compute left/right overhang using the same sign convention; inspect delta | CASE-002 §5 Step 2 |
| 6 | **Check Coordinate Precision & DBU** | Confirm DBU / userUnit; determine whether 0.001 μm equals 1 DBU | Q-010 / CASE-002 §3 |
| 7 | **Check Rotation & Reflection** | Unify transforms before comparing | CASE-002 §5 Step 0 / §4.4 |
| 8 | **Check DRC** | Compare reports **line by line** under current deck, not just "pass" | This doc, Step 6 |
| 9 | **Check LVS** | Confirm connectivity and extracted W/L match pre-edit baseline | This doc, Step 6 |

> **Decision chain**: 1 → 2/3 → 4/5 → 6/7 → 8/9. Steps 8 and 9 are **regression checks**, not "proof that earlier guesses were right."
> ⚠️ Keep everything **read-only** throughout. Until §5 Step 4 establishes the compliance criterion, **do not alter any geometry, touch any PCell, or batch-move devices**. Without evidence, batch alignment or PCell edits are strictly prohibited (see §7 and H-003).

### Step 1 · Build a Coordinate Inventory (Read-Only)

Goal: turn "it feels like some are wrong" into a statistical distribution.

Approach: iterate over every instance in the active cellview, export `cellName / xy / bBox`, and compute the modulo remainder of `xy` against 0.005.

Reference script (**read-only diagnostic; not yet tested in this project's environment—run on a copy first** → Q-017):

```skill
cv = geGetEditCellView()
foreach( inst cv~>instances
  printf("%-24s  xy=(%L %L)  bBox=(%L %L %L %L)\n"
         inst~>cellName
         xCoord(inst~>xy) yCoord(inst~>xy)
         leftEdge(inst~>bBox) bottomEdge(inst~>bBox)
         rightEdge(inst~>bBox) topEdge(inst~>bBox))
)
```

> ⚠️ Confirm the exact function usage in your Virtuoso version (`xCoord` / `leftEdge` compatibility varies across releases). If it errors, fall back to reading the property form manually or using `car()`/`cadr()` on point lists.

**How to interpret**:

- If all off-grid instances share the **exact same remainder** (e.g., all 0.002) → strongly suggests a single batch rigid shift (A1/A3).
- If remainders are **scattered** → more likely accumulated from multiple edits/imports.
- If all remainders are integer multiples of 0.001 but not 0.005 → the data is clean on a 1 nm grid and simply differs from the 0.005 editing habit.

### Step 2 · Distinguish Rigid Offset vs. Internal Geometry Difference

1. Pick two instances referencing the **same master** with identical parameters (one on-grid, one off-grid).
2. Read bBox width and height for both: `width = right - left`, `height = top - bottom`.
3. Compare key internal dimensions: poly width, AA-to-poly spacing (measure with ruler/coords, never eyeball).

Decision:

- Same width/height and key dimensions → **rigid translation only**; downgrade to a "position offset" and go to Step 4.
- Any difference → **internal geometry differs**; proceed to Step 3.

### Step 3 · Trace Internal Geometry Anomalies (Only if Step 2 Finds Differences)

Check in order of likelihood:

1. **PCell parameter mismatch**: diff every CDF parameter (W, L, nf, m, extension fields). Different params → different geometry is expected, not a bug.
2. **Manual stretch**: a stretched PCell typically loses parameter binding (editing parameters no longer updates shapes, or values disagree with geometry). Test by changing a parameter (**on a copy**).
3. **Flattened / merged**: geometry became plain shapes, detached from PCell control.
4. **Different PDK versions**: same master name, revised geometry definition (Q-024).

### Step 4 · Confirm Compliance Criterion (Decide Whether to Modify)

**Do not touch any data** before completing this step.

1. Look up Manufacturing Grid in PDK docs / techfile (Q-011).
2. Check whether the DRC rule deck contains grid / off-grid checks (Q-013).
3. Check whether company/project standards mandate strict on-grid placement (Q-030).

Three conclusions map to three actions:

| Conclusion | Disposition |
|---|---|
| mfg grid = 0.005, and deck checks grid | Current off-grid data is **non-compliant** and must be fixed; follow Step 5 |
| mfg grid is finer (e.g., 0.001), deck has no grid check | Data is **likely compliant**; 0.005 is merely an editing habit—**avoid major rework**, just keep new layout consistent |
| mfg grid = 0.005, but deck does not check it | **Highest risk**: DRC passes, yet foundry may reject. Must fix to mfg grid and confirm with foundry/internal CAD |

### Step 5 · Fix (Grouped and Reversible)

1. **Back up** the entire library (or at least the cell's layout view) with a date stamp first.
2. **Move by functional group**, not scattered single instances: keep relative placement inside a block intact and translate the group together onto grid.
3. **Always prefer whole-group moves over single-transistor moves**: preserve abutment, shared S/D, and guard-ring relationships.
4. **Run DRC + LVS regression immediately after each group**—do not defer until the end.
5. Record each group's shift vector in this case's disposition log for traceability.

### Step 6 · Verification

- Zero new DRC violations (compare against pre-edit report **line by line**, never just "pass")
- LVS clean, and extracted W/L match pre-edit values (guards against accidental PCell parameter edits)
- Re-read coordinates: off-grid instance count drops to zero (or matches Step 4 decision)
- Re-measure geometric symmetry on matched pairs

---

## 6. Root Cause

**Undetermined.** Below are two candidate directions, **both E5 (speculation without direct evidence)**:

1. Historical editing-habit difference (Snap Grid previously set to 0.001 or turned off), leaving residual coordinates;
2. Instances brought in from external data imports/copies carrying off-grid coordinates.

Both point toward "rigid translation," yet **neither has been confirmed by Step 1 / Step 2 data**. Until A1–A4 are verified, this section must not be used as a basis for disposition.

---

## 7. Disposition

**No action yet.** Await completion of Steps 1–2 and criterion confirmation in Step 4.

**Explicitly prohibited**:

- ❌ Batch-snapping all geometry to 0.005 before confirming the PDK Manufacturing Grid
- ❌ Using stretch to "fix" Type A offsets (corrupts PCells)
- ❌ Assuming data is compliant just because DRC passes
- ❌ Running batch moves on an unbacked library

---

## 8. Open Items / TBD

| Question | ID |
|---|---|
| Exact values of PDK DBU and Manufacturing Grid | Q-010 / Q-011 |
| Whether DRC deck includes grid checks | Q-013 |
| Historical Snap Grid settings of the legacy project | Q-014 |
| Whether samples exist with "origin off-grid, internal geometry on-grid" | Q-016 |
| Impact of batch alignment on abutment | Q-017 |
| Whether the foundry auto-snaps during mask preparation | Q-015 |

---

## 9. Reuse Guidance (For Similar Future Issues)

1. **Ask "who defined this grid?" before asking "is the data wrong?"** 80% of off-grid disputes come from mistaking Snap Grid for a foundry requirement.
2. **Always separate rigid translation from internal geometry differences**—their fixes are complete opposites.
3. **"DRC passed" conveys almost no information** unless you ask: "Which rules did this deck actually check?"
4. **Always dry-run + regress before batch operations**; the cost is tiny compared to rework.

---

## 10. Related

- [grid_fundamentals.md](../01_Virtuoso_Operations/07_grid_and_coordinates/grid_fundamentals.md)
- [CASE-002](CASE-002_gate_single_side_extension.md) (1 nm-scale geometry difference discovered in the same project)
- [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md) Q-010 ~ Q-017
