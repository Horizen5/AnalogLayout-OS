# Two Levels of Substrate Isolation and LVS Soft Connect (DNW Ring / SUBD·PSUB2 / Soft Connect)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Versions | Concepts are tool-independent (physical isolation is at the device layer; soft connect is LVS connectivity modeling); Calibre SVRF syntax varies by version → Q-002 |
| Applicable PDK | 🔶 Strongly dependent: whether `SUBD`/`PSUB2` layer names exist, DNW availability, how `SCONNECT`/`SOFTCHK` are defined in the deck, and potential-domain conventions all vary by PDK → Q-004 / Q-079 / Q-080 |
| Evidence Source | Reverse-biased PN junction isolation and high-resistivity layer connectivity: general device physics (E3); Calibre `SCONNECT` / `LVS SOFTCHK` and `PSUB2`/`SUBD` acting as LVS mark layers: cross-verified from multiple public technical articles and patents (E4); **whether this project's PDK defines them this way is unverified** |
| Evidence Level | E3 (isolation physics and concepts) / E4 (tool syntax and mark-layer mechanism from public references) / E5 (specific consequences in this project, unverified) |
| Verification Date | Unverified (concept level reviewed; layer names, rules, and potential domains of this PDK not yet checked) |
| Related Cases | [CASE-003](../../cases/CASE-003_substrate_floating_and_shared.md) (user observation: a DNW ring isolates the substrate; adding `SUBD` on a non-DNW device lets LVS pass, and the mentor warned "might have an issue, soft connect") |
| Revision History | 2026-11-17 · Initial draft · Established the two levels of "physical isolation vs. verification-layer declaration," soft-connect/`SUBD` mechanism, and why "LVS pass ≠ safe" depends on potential difference |

## 1. Name

Two Levels of Substrate Isolation and LVS Soft Connect

## 2. English Name and Abbreviations

Substrate Isolation / Soft Connect (Soft Check / SCONNECT) / Stamping Conflict / PSUB2 / SUBD / Deep N-Well Isolation

## 3. Definition

There are **two completely different levels** for "separating" two substrate/body nodes that are supposed to be independent; confusing them is the most frequent mistake on this topic:

- **Physical isolation**: Uses doped structures (DNW / triple-well / reverse-biased PN junctions) to **genuinely cut** low-impedance paths in silicon.
- **Verification-layer declaration**: Uses a **mark layer** (such as `PSUB2` / `SUBD`) to tell the LVS tool to "treat this region as an independent node," **silencing the tool error**, while the physical substrate in silicon **is not cut at all**.

> **Soft Connect**: The way LVS models connectivity across **high-resistivity layers** such as wells and substrates—two nets communicate through a resistive layer rather than low-resistance metal. Whether this counts as an error depends on tool rules and the potential relationship between the nets.

**One-sentence takeaway (core of this document)**:
> **A DNW ring changes physics, so the separation is real; `SUBD`/`PSUB2` changes only LVS rule evaluation, so "LVS pass" only means the tool accepted your declaration—it does not guarantee there is no leakage, latch-up, or noise path in silicon.** Your mentor's warning ("might have an issue") is spot on—whether there is an actual problem depends on **whether a real potential difference exists between those two nodes during operation**.

## 4. Operating Principle

### 4.1 Level 1: Physical Isolation (DNW / Triple-Well / Reverse-Biased Junction)

General device physics (E3):

```text
Cross-section (DNW isolating a local p-well island):

  p-well (local, tied to its own potential, e.g., negative rail / noise domain)
   │  ══════ reverse-biased PN junction ══════   ← junction between p-well and DNW
  n-type DNW (Deep N-well, tied to high potential, reverse-biased)
   │  ══════ reverse-biased PN junction ══════   ← junction between DNW and p-substrate
  p-substrate (global, usually VSS)
```

- Two **back-to-back reverse-biased PN junctions** form depletion regions; as long as reverse bias is maintained, no low-impedance path exists → genuinely isolated in physics.
- Mandatory prerequisites (all four required):
  1. The process provides DNW / triple-well layers (🔶 Q-073 / Q-061);
  2. The device **itself is a DNW device**—which is exactly what "requires a DNW device" means: without that physical structure, isolation cannot exist;
  3. The DNW is tied to a **sufficiently high, well-defined reverse-bias potential** and is never left floating (echoing the floating-well risk in 04-12 §4.1);
  4. The isolated p-well has its own tap / body tie connected to the target net.
- Costs: area, process cost, PDK support requirement, and reverse-bias potential planning.

> This level provides **real isolation**: DRC/LVS merely confirm geometry and connectivity follow the rules, while the isolation itself is guaranteed by semiconductor physics.

### 4.2 Level 2: Verification-Layer Declaration (`SUBD` / `PSUB2` Mark Layer)

Cross-verified from public references (E4):

- **`PSUB2` / `SUBD` / `ASUB`** is a **mark layer / dummy layer** defined by the foundry in LVS rules. It is **not** a real implant/doping layer, creates no physical structure on silicon, and is consumed only during LVS netlist extraction.
- Typical mechanism (illustrative snippet from public articles; exact syntax and values vary by tool/PDK and are **not this project's configuration** → Q-079):
  ```text
  RING  = SIZE PSUB2 BY <small_value> NOT PSUB2  # generate a thin ring along the mark-layer boundary
  pwell = (BULK NOT NW) NOT RING                 # logically "cut" the substrate into separate nodes using that ring
  DEVICE MN(nch) ngate polynsd nsd pwell         # assign the separated region as the MOS body terminal
  ```
- Effect: The region enclosed by `SUBD`/`PSUB2` is treated as an **independent substrate node in the extracted netlist**. Consequently, the soft-connect / stamping conflict previously triggered by "multiple nets tied to the same p-sub" disappears → LVS passes.
- Critical distinction: **The ring cuts only the LVS rule evaluation, not the silicon substrate.** The physical p-sub on the wafer remains continuous and resistive.

> Different foundries name this mark layer differently: `PSUB2`, `SUBD`, `ASUB`, etc. Public sources note explicitly that some foundries define `SUBD` with the exact same role as `PSUB2` (E4; the exact name in this project is TBD → Q-080).

### 4.3 What Soft Connect Actually Is

In Calibre / SVRF terminology (E4):

| Concept | Meaning |
|---|---|
| **Resistive layer** | A **high-resistivity** semiconductor layer such as N-well / P-well / substrate / DNW—not an ideal conductor. Different nets can contact different spots on the same resistive layer. |
| **`SCONNECT`** | An LVS rule command defining a "soft connection," formatted like `SCONNECT upper lower [BY contact]`. Connectivity propagates **one-way** from upper to lower and does not back-propagate—preventing different nets sharing one high-resistivity well/substrate from cross-polluting each other's net connectivity. |
| **Soft Check / `SOFTCHK`** | `LVS SOFTCHK ...` **detects and reports** problematic soft-connect conflicts, listing the involved nets and paths (e.g., "through PSUB" / "through NWELL"). |
| **Stamping Conflict** | Multiple nets try to "stamp" (assign a net name to) the same resistive layer, and the tool cannot decide which net owns it → conflict error. |

**Soft connect itself is not a bug—it is a modeling construct.** Whether it represents a real hazard or an acceptable design intent depends on the potential relationship:

- **Acceptable**: When two nodes are **equipotential during operation** (e.g., `AGND = DGND = 0 V`, physically sharing the substrate anyway), there is no potential difference across the high-resistivity path → no leakage; the soft connect is simply declared acceptable. Patent literature documents this exact scenario (E4).
- **Real risk**: When a **real potential difference** exists between the two nodes (e.g., negative supply, noisy domain, or different power domains at different potentials), the resistive path conducts leakage current and can trigger latch-up or substrate-noise coupling.

### 4.4 Why "LVS Pass" Can Still "Have an Issue"

Putting the three concepts together explains the exact situation encountered:

```text
Add SUBD/PSUB2
   ↓
LVS treats the region as an independent node → stops reporting soft connect / stamping conflict
   ↓
LVS PASS ✅
   ↓
Yet the p-sub in silicon is still continuous (SUBD is not a physical structure)
   ↓
If a real potential difference exists → leakage / latch-up / noise-coupling risks remain ❌
If potentials are identical (e.g., both 0 V) → usually harmless
```

This is another concrete example of discipline **D1 (verification pass ≠ data compliance)**: **LVS passing only means "the tool accepted the declaration under its rules," not "there is no physical risk."** Therefore:

- Never conclude isolation is safe just because "adding `SUBD` made LVS pass";
- Nor assume every soft-connect warning is a fatal flaw—check the potential difference first.

### 4.5 Comparison of the Two Methods

| Dimension | DNW Ring (Physical Isolation) | `SUBD` / `PSUB2` (Verification-Layer Declaration) |
|---|---|---|
| What it modifies | Silicon physical structure (doping + reverse-biased junctions) | LVS rule evaluation (node partitioning in extracted netlist) |
| Is the substrate physically cut? | **Yes** (blocked by reverse-biased depletion regions) | **No** (silicon remains continuous) |
| Why LVS passes | Physically independent; connectivity obeys rules | Rules declare the region independent, suppressing soft-connect reports |
| Prerequisites | Process supports DNW, device is a DNW device, proper reverse bias, complete taps | PDK rules define the mark layer and accept the declaration |
| Potential issues | Area/cost/bias planning; isolation fails if reverse bias collapses | **Leakage / latch-up / noise if real potential difference exists; invisible to LVS** |
| Applicable scope | Real isolation of different potentials / noise domains | Formal declaration for equipotential domains (e.g., `AGND`/`DGND` both at 0 V) |

> **Do not mix the criteria**: `SUBD` solves the problem of "LVS refuses to pass"; DNW solves the problem of "physics requires separation." When you need the latter, using only `SUBD` **masks a physical flaw with a verification trick**.

## 5. Why It Is Needed

- In mixed-signal and multi-domain designs, the question "can different grounds/substrates be shared?" almost always arises—and LVS blocks sign-off immediately.
- Both approaches look identical on the surface ("LVS passed!"), yet their physical meanings are worlds apart; failing to distinguish them leads to hiding real leakage/latch-up risks behind a mark layer.
- A mentor's warning ("might have an issue, soft connect") is essentially asking you to separate **tool sign-off pass** from **physical safety**—the dividing line between "running LVS" and "understanding layout quality."

## 6. Applicable Scenarios

**Use physical isolation (DNW / triple-well / double guard ring)**

- A real potential difference exists between the two domains (including negative rails or different power domains)
- Noise-sensitive blocks (bandgap / VCO / LNA) require blocking substrate coupling
- Latch-up risk exists and a genuine isolated island is mandatory

**Verification-layer declaration (`SUBD` / `PSUB2`) may be used**

- The two domains are equipotential by design (e.g., `AGND = DGND = 0 V`), separated only at pads/routing
- Goal is to let LVS accept them as two nominally distinct grounds after confirming no potential difference or noise hazard exists

**Not applicable**: Treating it as a "universal isolation tool"—when potentials differ or noise coupling matters, a mark layer provides zero physical isolation.

## 7. Practical Virtuoso / Calibre Workflow

> ⚠️ The steps below give only the decision order; exact layer names, command syntax, and switch names vary by version and PDK → Q-002 / Q-079. This library does not record paths or rule values unverified in the local environment.

**Step 1 · Confirm the intent behind "separating"**: Are the two nodes equipotential, or must they operate at different potentials / isolate noise? This is the sole criterion for picking the method.

**Step 2 · Inspect the LVS report**: Open the soft-check section and verify whether the flag is a soft connect or stamping conflict, and identify the path (`through PSUB` / `NWELL` / `DNW`, → Q-083).

**Step 3 · Locate in RVE**: Highlight the relevant nets and mark-layer region; inspect `SUBD`/`PSUB2` coverage and tap positions.

**Step 4 · Evaluate potential difference**: Check the potential relationship between both nodes across **all operating modes** (power-up, negative rail, power-down, ESD → Q-081).

**Step 5 · Choose the method**: Real potential difference → physical isolation; equipotential → declaration is allowed with design/front-end confirmation (→ Q-082).

**Step 6 · Regress**: After adding DNW, run DRC (reverse-bias spacing, well rules) + LVS + ERC (floating well); after adding a mark layer, run LVS + soft check to confirm the pass did not come from globally disabling soft checks.

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| "Added `SUBD`, LVS passed, so it must be safe" | Treating a verification-layer declaration as physical isolation | Leakage / latch-up / noise under real potential differences; invisible to LVS |
| "Every soft connect is a bug and must be eliminated" | Treating soft-connect modeling as a physical defect | Unnecessary rework on equipotential domains |
| Globally disabling soft checks to pass LVS | Blanket suppression of checks | Hides real leakage paths; sign-off hazard |
| Adding DNW without reverse bias / left floating | Reverse bias not established | Isolation fails; floating island behaves unpredictably |
| Putting a DNW ring around a non-DNW device | Process/device lacks structural support | Invalid structure or DRC errors |
| Assuming a mark layer is taped out onto silicon | Mistaking a dummy/mark layer for a physical mask layer | False expectations about physical isolation |

## 9. Debugging Procedure

1. **Ask about potential first**: Does a real potential difference exist between the two nodes? — This decides everything.
2. **Ask about the method next**: Are you currently using a physical structure (DNW) or a verification declaration (`SUBD`)?
3. **Read the report**: Inspect the LVS soft-check section and the path in RVE.
4. **Verify prerequisites**: Confirm DNW is properly reverse-biased and taps are complete; confirm the mark layer is properly consumed by this PDK's LVS rules.
5. **Assess risks**: Evaluate latch-up, substrate noise, and leakage paths (→ 07 ERC / post-sim).
6. **Regress**: Re-run DRC → LVS → ERC in order.

## 10. Verification Methods

| Check | Method | Pass Criteria |
|---|---|---|
| Effective physical isolation | Verify DNW reverse bias, junction-isolation geometry, complete taps | Reverse bias maintained; no low-impedance path |
| Declaration accepted | LVS + soft check (not globally disabled) | Target conflict resolved; all other checks remain active |
| Potential relationship | Full-mode potential check | Equipotential (declaration OK) or physically isolated (potential difference present) |
| No latch-up / leakage | ERC / post-sim / silicon measurement if needed | No latch-up; no abnormal substrate current |

## 11. PDK or Tool Version Differences

| Item | Variation | Marker |
|---|---|---|
| Mark-layer name | `PSUB2` / `SUBD` / `ASUB`, etc., differ by foundry | 🔶 Q-080 |
| Whether mark layer is defined | Some PDK LVS decks lack it and require NW ring / Isolate Ring instead | 🔶 Q-079 |
| `SCONNECT` / `SOFTCHK` syntax | Varies with Calibre version and deck | 🔶 Q-002 |
| DNW / triple-well availability | Determines whether physical isolation is feasible | 🔶 Q-073 |
| Nominal ground convention | Whether `AGND`/`DGND` are strictly equipotential is decided by system architecture | 🔶 Q-081 |

> **Scope statement**: This document covers **conceptual boundaries and decision logic** that hold across tools and PDKs. The public SVRF snippet and mark-layer mechanism are illustrative only (E4) and are **not this project's rule configuration**; exact layer names, commands, and numerical values must always come from the active PDK and tool documentation (→ Q-079 / Q-080).

## 12. Related Knowledge Links

- This library: [CASE-003 Floating and Shared Substrate](../../cases/CASE-003_substrate_floating_and_shared.md) (this document derives from that field finding)
- This library: [04-12 N-well Potential Isolation for MOS Capacitors](nwell_potential_isolation.md) (fundamentals of floating/merged/reverse-biased wells)
- This library: [04-13 DIFF at Different Potentials](diffusion_potential_isolation.md) (isolation criteria for active area vs. wells)
- This library: [05-12 Connection vs. Naming System](../../05_Routing_System/01_basic/connection_vs_naming.md) (connectivity vs. physical vs. naming)
- This library: [07-10 Overview of Check Categories and Error Types](../../07_Physical_Verification/01_drc/verification_check_categories.md) | [07-11 Verification Artifacts and Common Confusions](../../07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md)
- This library: [GLOSSARY §F Verification / §I Confusion Pairs](../../GLOSSARY.md) | [Module 04 Overview](../README.md)
- External: `PSUB2`/`SUBD`, `SCONNECT`, and `SOFTCHK` chapters in this PDK's LVS rule deck (⚠️ TBD → Q-079 / Q-080); public technical articles and patent CN116029258 (E4, mechanism reference only)
