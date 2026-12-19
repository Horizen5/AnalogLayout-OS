# CASE-002 · MOS PCell Gate Extends 0.001 μm Extra on One Side

- **Status**: 🟡 Analyzing (open)
- **Date Discovered**: 2026-11
- **Environment**: Virtuoso Layout XL (version TBD → Q-001) | 180nm PDK (TBD → Q-004) | Editing grid 0.005 μm
- **Modules Involved**: 01_Virtuoso_Operations / 09_PDK_And_Technology / 07_Physical_Verification
- **Last Updated**: 2026-11-16
- **Revision History**: 2026-11-17 · Added §3.1 three-way classification (parameter difference / actual geometry difference / coordinate precision) and linked to CASE-001 nine-step flow<br>2026-11-16 · Fixed §5 Step 2 poly/active extension formula—original draft had inconsistent subtraction directions between left and right and returned negative values when poly extended past active; unified sign convention and added three prerequisites; downgraded "0.001 μm most likely rounding error" in §3 to an unverified hypothesis (E5); expanded §6 impact assessment beyond W/L to parasitics / gate resistance / stress proximity; removed unproven assertion "1 DBU probably has no electrical impact" from §7 / §9

---

## 1. Symptom

When comparing two MOS devices that "should look completely identical":

- The **rest** of the Poly and Active structures match;
- Only **one side of the Gate** extends roughly 0.001 μm farther;
- Current editing grid is 0.005 μm;
- DRC reports no errors;
- It is unclear whether this 0.001 μm comes from a **PCell parameter**, an **actual geometry difference**, or **process compensation**.

---

## 2. Confirmed Facts

| # | Fact | Evidence | Level |
|---|---|---|---|
| F1 | Difference magnitude is ~0.001 μm and appears only on one side of the Gate | User measurement | E1 |
| F2 | Remaining structures (poly body, active) match | User observation | E1 |
| F3 | Editing grid is 0.005 μm | Provided by user | E1 |
| F4 | DRC shows no errors | Provided by user | E1 |

> Note: F1's "0.001 μm" is a **measurement readout**. Its true value could be an integer multiple of 1 DBU, or a displayed/rounded figure. **Confirm DBU before debating numbers** (Q-010).

---

## 3. Magnitude Clue: 1 nm Only Ranks Hypotheses—It Cannot Prove Conclusions

If this project's DBU = 1 nm (**TBD → Q-010**), then 0.001 μm equals exactly 1 DBU. That is a helpful **clue** for sequencing verification, **not proof of any mechanism**.

| If the difference is… | Typical Magnitude | Matches 1 DBU? | Enough to Conclude? |
|---|---|---|---|
| Process compensation / etch bias | Usually 10–100 nm, appearing in groups | No | ❌ No |
| DR-driven extension (poly end cap, etc.) | Usually an integer multiple of a design rule | Only if rule itself is ~1 nm | ❌ No |
| PCell parameter (single-side gate extension) | Set by parameter table, directly readable | Possibly | ❌ Must read CDF parameters to confirm |
| Numerical quantization / rounding error | Naturally 1 DBU | **Yes** | ❌ Still requires fresh-instance comparison |
| Leftover manual stretch | Arbitrary | Possibly | ❌ No |
| Legacy PDK data / version mismatch | Arbitrary | Possibly | ❌ No |

**Current status**: All four leading candidates (parameter-driven, rounding, stretch residue, legacy version) are **unverified** (E5).

**Why ranked this way (and nothing more)**: "Quantization artifact" is checked early simply because its scale **matches 1 DBU** and the test is cheap (instantiate a fresh copy with identical parameters). However, **magnitude match is necessary, not sufficient**—several unrelated causes can produce a 1 DBU delta. Without PCell source code, CDF tables, or PDK docs, **any claim that "this is a rounding error" or "this is process compensation" is invalid** (see README Discipline D3).

What actually advances the conclusion is Step 3's fresh-instance comparison (Q-023), not magnitude reasoning. Magnitude reasoning only decides which test to run first.

### 3.1 Classify the "Difference" into Three Buckets First (Do Not Jump to Mechanisms)

| Category | Symptom | How to Confirm | Action Direction |
|---|---|---|---|
| **Parameter difference** | CDF parameters of the two instances already differ (W / L / nf / extensions) | Diff full parameter table item by item (§5 Step 1) | **Normal, not a defect**; unify parameters if matching is required |
| **Actual geometry difference** | Parameters match, yet generated/edited shape edges differ | Read true poly / active bBox; unify transforms and compute left/right overhang (§5 Step 2) | Investigate PCell behavior, stretch/flatten residue, or older master versions |
| **Coordinate precision issue** | Shapes match, only placed off-grid; or display/quantization readout delta | Confirm DBU and userUnit (Q-010); compare same-master bBox dimensions (CASE-001 §3.2) | Falls under CASE-001; **confirm mfg grid before touching anything** |

> Each bucket has a completely different fix: parameter differences update parameters, geometry differences check PCell/edit history, precision issues check grid rules.
> **Collapsing all three into "a 1 nm difference" invites unsupported guesses like "rounding error" or "process bias"** (Discipline D3).
> See also the ten-concept table and 9-step debug flow overview in [CASE-001 §3.4](../cases/CASE-001_mos_instance_grid.md); Steps 0–6 below belong to that same chain.

---

## 4. Candidate Sources (Ranked by Likelihood; All Unverified)

### 4.1 PCell Parameter-Driven

Some MOS PCells expose **single-sided** extension parameters—for instance, independent source/drain poly or diffusion extensions, or "extra length on the contact side." Asymmetric parameters naturally produce asymmetric geometry.

- Verify: read the full CDF parameter list and diff against the "non-extended" instance (Q-020).
- If parameters are identical yet geometry differs → eliminate this cause.

### 4.2 Rounding Error Inside PCell Calculation

**The mechanism description below is speculative (E5)**; this repository has not inspected the PDK's PCell source code and cannot confirm its implementation:

A PCell computes geometry in SKILL from parameters. If an intermediate quantity hits a half-DBU value, asymmetric rounding (`round` / `floor` / `ceil`) can leave a 1 DBU residual on **one side**.

Possible triggers (also unverified): W/L conversion, finger splitting (total width not divisible by `nf`), odd/even centering of contact arrays.

- Verify: instantiate fresh devices across several parameter combinations (especially odd/even `nf`, W not divisible by `nf`) to check whether it appears **systematically** (Q-021 / Q-023).
- **Only systematic reproduction supports rounding**; a one-off instance cannot be attributed to rounding.

### 4.3 Legacy Data Residue

- Instance generated under an older PDK (PCell definition later changed)
- Manually stretched / merged / flattened previously
- Copied in from another library

- Verify: place a brand-new instance with identical parameters and overlay for comparison (Q-023 / Q-024).

### 4.4 Display / Reflection Artifact (Trivial Case to Rule Out First)

Applying MX / MY flips which side visually looks "longer." Two devices with different transforms can appear asymmetric even when identical.

- Verify: read `orientation` of both instances; set them to the same transform before comparing (Q-022).
- **Cheapest check—always run first.**

### 4.5 Genuine Process Compensation

Foundry intentionally embeds an asymmetric bias inside the PCell (e.g., for lithography/etch directionality). This requires **explicit PDK documentation** to be valid.

- Verify: consult the PDK PCell user guide and techfile defaults.
- Without hard evidence, **never** label it "process compensation."

---

## 5. Debug Steps

### Step 0 · Eliminate Rotation/Reflection Artifacts

Read `orientation` for both instances; unify them before comparing. **Never overlay devices with different transforms directly.**

### Step 1 · Read CDF Parameters

Open instance properties and record **all** parameters (not just W/L). Pay special attention to extension, contact, source/drain, and gate fields.

Diff item by item against the reference instance and highlight every mismatch.

### Step 2 · Read True Edge Coordinates (Fix Sign Convention First)

Do not eyeball with rulers. Read actual poly and active bBox coordinates and compute the delta.

**First confirm "which axis the extension lies along"**—the two orthogonal axes of a MOS device mean completely different things:

| Axis | Which Shape Is Wider | Meaning of the Delta |
|---|---|---|
| **Channel length axis** (poly crossing active, usually horizontal) | Active is wider (source/drain sides) | Delta = source/drain diffusion length, **not** gate extension |
| **Channel width axis** (finger ends, usually vertical) | Poly is wider (extends past active) | Delta = poly end cap / gate extension |

The example below assumes **horizontal poly extending past active at both ends** (left and right end caps). **Both sides must share the exact same sign convention** so they remain comparable:

```
overhang_left  = poly.left  - active.left    # >0 means poly extends left past active
overhang_right = poly.right - active.right   # >0 means poly extends right past active
```

❌ **Incorrect formula from the first draft of this repo** (inconsistent sign convention and counterintuitive):

```
gate_extension_left  = poly.left    - active.left    # negative when poly extends outward
gate_extension_right = active.right - poly.right     # opposite sign convention from left
```

Two bugs existed: the left expression yielded a **negative** value when poly extended outward (easily misread as "no extension"), and one side used `poly - active` while the other used `active - poly`, making direct left-vs-right subtraction meaningless.

**Three prerequisites** (numbers are meaningless if any fails):

1. **Same transform**: MX / MY swaps left and right. Match orientations first (Step 0), otherwise you compare mirror images.
2. **Same finger**: a multi-finger bBox is the union of all fingers; subtracting outer edges cannot measure single-finger overhang. Group and evaluate per finger/segment.
3. **Same layer and purpose**: poly may include dummy poly or resistor variants; active may include tap variants. Mixing them produces fake deltas.

**Interpretation**: the **difference** between `overhang_left` and `overhang_right` proves single-sided asymmetry; their absolute magnitudes give extension length. If the delta is close to 1 DBU, verify the actual DBU first (Q-010)—"0.001 μm" may just be a display or measurement quantization effect rather than a true DB difference.

### Step 3 · Instantiate a Fresh Reference Copy

In open space inside the same cell, create a new instance with **identical parameters** on an on-grid origin:

- If the new instance **also** shows the single-side extension → inherent PCell behavior (parameter or rounding), not legacy data.
- If the new instance **does not** → original instance is legacy residue; investigate §4.3.

### Step 4 · Parameter Sweep (Test for Rounding)

Hold L constant, sweep `nf` (3→4→5) and W (values divisible and non-divisible by `nf`), and watch whether the single-side extension tracks parity or remainder.

- Systematic pattern → strongly supports §4.2 rounding error.
- No pattern → revisit §4.1 parameter-driven.

### Step 5 · Check PDK Documentation

- Check PCell docs for any documented "single-side extension" parameter.
- Check techfile defaults.
- Check known issues / release notes.

### Step 6 · Assess Impact (Do Not Stop at W/L)

| Impact Area | What to Check | Why It Cannot Be Ignored |
|---|---|---|
| DRC | Any minimum extension / spacing / enclosure violation | 1 nm rarely triggers rules, yet **must be tested**, not assumed |
| LVS | Whether extracted W/L changes | Changing W/L alters electrical behavior directly—**a starting point, not the finish line** |
| **Parasitic capacitance** | Cgd / Cgs overlap, gate fringe, junction cap changes | End cap alters poly-to-active overlap edge; parasitics can shift even at fixed W/L, critical for high-speed / low-noise nodes |
| **Gate resistance** | Impact on silicide continuity / gate contact placement | Gate resistance directly affects noise and speed and is invisible to W/L |
| **Stress and proximity effects** | STI-to-gate distance (SA/SB), well proximity, dummy environment | WPE / LOD depend on **neighboring geometry**, not W/L; relevance depends on process → 🔶 PDK-dependent |
| Matching | Whether only one side of a diff pair / current mirror has the extension | Single-sided delta → systematic mismatch even if W/L matches (asymmetry itself causes mismatch) |
| Manufacturability | Whether mfg grid is violated | See CASE-001. DRC passing does not prove compliance (Discipline D1) |
| Maintainability | Whether future PCell updates silently "snap back" the anomaly | Inconsistency causes post-layout simulation and silicon to diverge |

> **Equal W/L ≠ electrical equivalence** (Discipline D2). W/L is the easiest metric for LVS to compare and the first filter against gross errors, but it captures only channel dimensions. The three bolded items (parasitics, gate resistance, stress/proximity) can make two devices behave differently even when W/L is identical. Thus `LVS pass` proves only "no missing devices, sizes match"—not "electrically identical."

---

## 6. Decision Tree

```
Single-side extension observed
├─ Different transforms between the two instances? ──Yes──> Unify and re-measure (possible artifact)
└─ No
   ├─ Reproduced on a fresh same-parameter instance?
   │  ├─ Yes → PCell behavior
   │  │     ├─ CDF has single-side extension param with different value → Parameter-driven (§4.1)
   │  │     ├─ Params identical, varies with nf/W → Rounding error (§4.2)
   │  │     └─ Neither fits → Check PDK docs for built-in bias (§4.5, requires E2 evidence)
   │  └─ No → Legacy residue (§4.3): check stretch/flatten/older version
   └─
```

---

## 7. Disposition Principles

**Do not modify any geometry until the decision tree finishes.**

Explicitly prohibited:

- ❌ Manually stretching the poly to "even out" the 1 nm—breaks PCell parameter binding and plants bigger bugs on future edits
- ❌ Declaring "this is process compensation" without PDK documentation (E2)
- ❌ Declaring "this is a bug"—and equally never declaring "a 1 DBU difference has zero electrical impact." Small size does not guarantee small impact; evaluate per Step 6 (Discipline D2)
- ❌ Deleting/recreating instances just to make them "look alike" (risks losing instance properties and connectivity)

If final evaluation confirms no electrical impact:

- Document in this case as "known difference, no action" with rationale
- For matched pairs, **ensure paired devices share identical transforms and parameters** to avoid systematic mismatch

---

## 8. Open Items / TBD

| Question | ID |
|---|---|
| Actual DBU value | Q-010 |
| Whether PCell exposes single-side extension parameter | Q-020 |
| PCell rounding behavior | Q-021 |
| Which side extends and whether it flips with transform | Q-022 |
| Whether fresh same-parameter instance reproduces it | Q-023 |
| Cross-PDK-version differences | Q-024 |
| DRC/LVS sensitivity (whether W/L changes) | Q-025 |
| Whether matched pairs are affected | Q-026 |

---

## 9. Reuse Guidance

1. **When spotting a ~1 nm delta, test "quantization artifact" first, but never treat it as the conclusion.** Matching magnitude chooses test order, not root cause.
2. **Unify transforms before comparing two devices.** Otherwise you compare mirror images, not geometry.
3. **Lock down a consistent sign convention before computing extensions.** Use the exact same subtraction direction on left and right (the first draft of this repo stumbled here).
4. **Compute left and right separately instead of total width.** "Single-sided" itself must be proven first.
5. **Never fix a PCell with stretch.** It destroys parameter binding so future edits stop updating geometry.
6. **Never restrict impact assessment to W/L.** Equal W/L verifies channel size only; parasitics, gate resistance, stress/proximity, and matching can still differ.

---

## 10. Related

- [CASE-001](CASE-001_mos_instance_grid.md) (grid issue in the same project)
- [grid_fundamentals.md](../01_Virtuoso_Operations/07_grid_and_coordinates/grid_fundamentals.md)
- [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md) Q-020 ~ Q-026
