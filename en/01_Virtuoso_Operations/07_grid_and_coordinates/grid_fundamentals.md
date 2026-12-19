# Coordinate System and Grid Fundamentals (Origin / DBU / Snap Grid / Manufacturing Grid)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Version | ⚠️ TBD → Q-001 (Virtuoso Layout XL; version not recorded) |
| Applicable PDK | Concepts are PDK-independent; concrete values 🔶 depend on PDK → Q-010 / Q-011 |
| Evidence Source | Concepts are general principles (E3); `0.005 μm` edit grid observed locally (E1); actual DBU and manufacturing grid values not yet retrieved from PDK docs |
| Evidence Level | E1 (grid observation) / E3 (concept definitions) / E5 (project-specific values, unverified) |
| Verification Date | 2026-11-16 (concepts and coordinate reading verified only; numeric values unverified) |
| Related Cases | [CASE-001](../../cases/CASE-001_mos_instance_grid.md), [CASE-002](../../cases/CASE-002_gate_single_side_extension.md) |
| Revision History | 2026-11-16 · Clarified difference between internal vs. external relationships under rigid instance translation · Original text noted internal invariance but omitted that external coupling shifts by δ<br>2026-11-16 · Migrated to new metadata format |

## 1. Name
Coordinate System and Grid Fundamentals

## 2. English Name and Abbreviations
Coordinate System and Grid (DBU / Snap Grid / Manufacturing Grid)

## 3. Definition
Virtuoso uses four distinct, non-equivalent layers of "coordinate precision": **DBU** (integer database unit), **User Unit** (`μm` in the UI), **Snap Grid** (editor cursor snap spacing), and **Manufacturing Grid** (smallest position step resolvable by the process). They are defined by different authorities and serve completely different purposes.

## 4. How It Works

**DBU is the only precision that truly exists.** Every coordinate stored in the layout database is an integer in DBU. A value like `1.234 μm` shown in the UI is simply that integer multiplied by the display scale factor.

The techfile defines `userUnit` (e.g., how many DBU correspond to `1 μm`). Common industry convention is `1 DBU = 1 nm`, i.e., `1 μm = 1000 DBU`. **Actual value for this project is TBD → Q-010.**

**Snap Grid** is purely an interactive editor constraint: when dragging or drawing with the mouse, coordinates snap to integer multiples of this spacing. It does not determine whether existing database geometry is legal, nor is it checked by DRC.

**Manufacturing Grid** is the foundry process boundary: the minimum coordinate increment reliably resolvable by mask/lithography. It may equal the Snap Grid, or it may be finer (e.g., edit snap `0.005`, manufacturing grid `0.001`).

**Instance coordinate composition:**

```
absolute coordinate = Transform(instance origin, master-relative coordinate)
```

Shapes inside a master (expanded PCell) use relative coordinates; an instance stores only an origin and a transform. Consequently, **an off-grid instance origin shifts the entire shape group rigidly**, leaving relative geometry inside the instance unchanged.

> ⚠️ Distinguish between two types of "relationships":
> - **Internal relationships** (shape ↔ shape inside the instance): **invariant** under rigid translation
> - **External relationships** (spacing to neighbors, shared S/D, guard rings, upper-layer coverage, pin alignment): **all shift by the same δ** under rigid translation
>
> Therefore, "rigid translation is safe" holds only when the moved object is not tightly coupled to surrounding structures. For evaluation and handling, see [CASE-001](../../cases/CASE-001_mos_instance_grid.md) §3.1 / Step 5.

## 5. Why It Matters

Confusing these four layers leads to three classic mistakes:

1. Treating Snap Grid as a foundry requirement and overhauling an already-legal layout just to "snap everything to `0.005`" (rework + new risk)
2. Assuming "DRC clean = database compliant", ignoring that a deck may not check grid compliance (tape-out rejection)
3. Using Stretch to fix an instance offset, breaking PCell parameter coupling

## 6. When to Use

- Inheriting a legacy layout with "messy" coordinates
- Creating a new library or switching PDKs and configuring editor grids
- Migrating across process nodes and confirming the new manufacturing grid
- Confirming rules before writing batch grid-check/alignment scripts

**Not applicable**: judging matching quality or deciding whether a DRC violation may be waived — those are separate dimensions.

## 7. Practical Operations in Virtuoso

**View/change Snap Grid** (⚠️ exact path varies by version; common approach shown below — verify locally)
Look for Grid / Snap options in Layout Editor Options, or query the active editing context in the CIW via SKILL.

**Read instance coordinates** (read-only, safe):

```skill
cv = geGetEditCellView()
foreach( inst cv~>instances
  printf("%s %L\n" inst~>cellName inst~>xy)
)
```

> ⚠️ Helper accessors (`xCoord` / `car`, etc.) can vary across setups; test on a copy before using in batch scripts.

**Check manufacturing grid**: inspect the PDK techfile / design rule manual, or search the rule deck directly for grid rules. **Never assume from memory.**

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| Batch-snapping all geometry just to look "neat" | Confusing Snap Grid with manufacturing grid | Breaks abutment, introduces DRC errors, degrades matching |
| Assuming DRC clean means grid-legal | Rule deck may omit grid checks | Foundry rejection or silent auto-snapping of GDS |
| Using Stretch to fix an offset | Confusing Move with reshape | PCell loses parameter link; parameters stop driving geometry |
| Judging "geometry is wrong" from origin alone | Failing to separate rigid shift from internal shape | Unnecessary rework |
| Overlaying devices with different transforms directly | Mirroring creates apparent asymmetry | False defect diagnosis (see CASE-002) |

## 9. Troubleshooting

1. **Trace the requirement source**: Who mandated `0.005`? Editor default, PDK doc, or legacy habit? (Q-012 / Q-011)
2. **Quantify distribution**: Export all instance coordinates and compute remainders modulo the target grid to see if offsets cluster.
3. **Classify the mismatch**: Compare `bBox` dimensions and key features between two instances of the same master → rigid shift vs. internal difference.
4. **Verify compliance**: Check whether the rule deck checks grid; verify the actual manufacturing grid value.
5. **Only then decide whether to move anything**.

## 10. Verification Methods

- DRC: **diff the before/after reports line by line** — do not rely solely on a "PASS" badge
- LVS: confirm device `W`/`L` match before the edit (ensures PCells remain intact)
- Coordinate read-back: verify all target objects sit on the target grid
- Critical dimensions: re-measure symmetry across matched pairs and abutment spacing

## 11. PDK or Company Flow Differences

| Item | Difference | Tag |
|---|---|---|
| DBU value | Commonly `1 nm`, but can be `5 nm` or `10 nm` | 🔶 PDK-dependent (Q-010) |
| Manufacturing grid | Differs between `180 nm` and dual-metal processes, etc. | 🔶 PDK-dependent (Q-011) |
| Deck grid checks | Varies by foundry | 🔶 PDK-dependent (Q-013) |
| Mandatory on-grid delivery | Company rules may be stricter than foundry rules | 🟣 Flow-dependent (Q-030) |
| Menu paths | Vary between IC6.1.8 and ICADVM18.1 | 🔷 Tool-version-dependent (Q-001) |

## 12. Related Links

- Internal: [CASE-001](../../cases/CASE-001_mos_instance_grid.md), [CASE-002](../../cases/CASE-002_gate_single_side_extension.md), [GLOSSARY §C](../../GLOSSARY.md)
- External: Virtuoso Layout Editor User Guide chapter on grid / snap (⚠️ exact chapter number TBD)
- External: This project's PDK design rule manual (⚠️ filename TBD)
