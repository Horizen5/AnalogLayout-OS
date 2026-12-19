# Physical Verification Check Categories and Error Types Overview (DRC Rule Families / LVS Error Families / Other Checks)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Version | ⚠️ TBD → Q-002 (**terminology follows Calibre / SVRF conventions**; rule names, report fields, and switch names in Assura, PVS, ICV, Innovus built-in verification, etc. are not interchangeable → Q-063) |
| Applicable PDK | 🔶 Strongly dependent: which rules are included in the deck, rule values, and whether antenna / density / grid checks run separately all vary by PDK and company flow → Q-004 / Q-013 |
| Evidence Source | General physical verification concepts and error taxonomy (E3, industry-standard terminology); this project's rule deck contents, runset configuration, and report formats have not been obtained or tested |
| Evidence Level | E3 (concepts and taxonomy) / E5 (specific coverage of this project's deck, unverified) |
| Verification Date | Unverified (this article is a conceptual index, not a report walkthrough from the local environment) |
| Related Case | [CASE-001](../../cases/CASE-001_mos_instance_grid.md) (DRC clean ≠ manufacturing grid compliant) |
| Revision History | 2026-11-17 · Initial draft · Added DRC/LVS check categories and error taxonomy; clarified the three non-extrapolable boundaries: tool, rules, and flow |

## 1. Title

Physical Verification Check Categories and Error Types Overview

## 2. English Name and Abbreviations

Physical Verification Check Categories and Error Types (DRC / LVS / ERC / PEX / Antenna / Density / EM-IR / Signoff)

## 3. Definition

This document splits "verification" into three non-interchangeable checklists: **DRC rule families** (checking geometric legality), **LVS error families** (checking layout-versus-schematic equivalence), and **other verification items** (checking electrical rules, parasitics, reliability, and signoff). It defines each item's meaning and boundaries **without providing any foundry rule values**.

## 4. How It Works

### 4.1 DRC Rule Families (Geometry Rule Families)

> DRC takes **geometry** as input and reports "shapes on a layer violate a rule." It does not understand nets or circuit function.

| Rule Family | What It Checks | Typical Triggers | Common Misconceptions |
|---|---|---|---|
| **Width** | Minimum/maximum width of a single shape | Thin wires, narrow poly, narrow active | Max-width rules are often overlooked and trigger downstream slotting or density handling |
| **Spacing** | Spacing between shapes on the same layer (or specified layer pairs) | Wires too close, wire-to-corner proximity, stricter different-net spacing | Same-net vs. different-net spacing may differ; **DRC does not know nets—it distinguishes via layers and markers** |
| **Enclosure** | Margin by which one layer encloses another (e.g., metal over via, active over contact) | Via placed too close to metal edge, insufficient contact margin | Often confused with Extension; Enclosure means "surrounding on all sides," Extension means "protruding in a specific direction" |
| **Extension** | Distance one shape protrudes beyond another (e.g., poly extending past active end cap) | Insufficient gate end cap | Strongly directional; see the sign-reference discussion in [CASE-002](../../cases/CASE-002_gate_single_side_extension.md) |
| **Overlap** | Overlap amount between two shapes ("must overlap by at least" or "must not overlap") | Inter-layer alignment, implant covering active | Unrelated to adjacency: touching/adjacent does not equal overlapping |
| **Notch** | Minimum width/depth of a concave cutout in a polygon | Inner corner of a routed jog, polygon indentation | Unlike Spacing, a Notch is a cutout **within the same shape** |
| **Area** | Minimum/maximum area of a single shape | Tiny contact/metal islands | Often checked together with Width; sufficient area does not guarantee sufficient width |
| **Density** | Area ratio of shapes on a layer within a checking window | Locally too sparse or too dense, affecting CMP | **Global compliance ≠ every window compliant**; typically paired with Density Fill |
| **Via / Cut** | Via dimensions, spacing, arrays, stacking, and metal enclosure | Vias too dense, misaligned stacked vias, missing enclosure | Some decks fold via checks into Enclosure/Spacing rather than listing them separately |
| **Well / Implant** | Width, spacing, coverage, and different-potential spacing of wells and implants | Insufficient well spacing, implant not fully covering active | **Well spacing rules and active/STI spacing rules are two separate sets**; see [Nwell Potential Isolation](../../04_Layout_Optimization/03_isolation/nwell_potential_isolation.md) |
| **Antenna** | Ratio of metal/poly area to gate oxide area (antenna ratio) | Long metal directly tied to a gate without jumper or protection diode | Some flows check it inside DRC, others as a standalone antenna check; **placement varies by flow** |
| **Latch-up** | Spacing/tap rules preventing parasitic SCR turn-on | Well taps too far from active, missing guard ring | **Latch-up is usually not a single rule**, but a reliability target jointly enforced by tap spacing, well spacing, and guard ring rules; whether it is grouped separately depends on the deck |
| **Grid / Off-grid** | Whether coordinates are integer multiples of the manufacturing grid | Imported data, off-grid moves | **Many decks do not check this at all**—the core risk behind [CASE-001](../../cases/CASE-001_mos_instance_grid.md) → Q-013 |

> ⚠️ The table above describes **generic meanings of rule families**, not this PDK's deck catalog. To verify whether a family exists in this project, its rule ID, and its value, always check the rule deck / PDK documentation (Q-004). **Never assume rule names from different foundries or EDA tools are identical.**

### 4.2 LVS Error Families (LVS Error Types)

> LVS takes **two netlists** (schematic/source netlist and layout-extracted netlist) and checks whether connectivity and devices match.

| Error Family | Typical Appearance in Report | Common Root Causes |
|---|---|---|
| **Open** | A single net is split into two or more disconnected pieces in layout | Missing metal segment, missing via, pulled-apart abutment (see CASE-001) |
| **Short** | Two nets that should be separate are merged | Different-net DIFF merged, different-potential wells merged, accidental metal bridge |
| **Device Mismatch** | Device type or terminal connections do not match | NMOS drawn as PMOS, swapped terminals, bulk tied to wrong net |
| **Missing Device** | Present in schematic, absent in layout | Omitted device, unrecognized after flattening, excluded by filter |
| **Extra Device** | Present in layout, absent in schematic | Duplicate device, dummy misidentified as active device, extracted parasitic transistor |
| **Port Mismatch** | Port count or names disagree | Pin label differs from schematic terminal name (case, bus index, global net `vdd!`); see [Fly Pin Placement](../../05_Routing_System/06_pin_access/fly_pin_placement.md) §8 |
| **Net Mismatch** | Net merging/splitting relationships disagree | Incorrect label, same name on separate nets, hierarchy port not propagated |
| **Property Mismatch** | Extracted device attributes disagree | **Extracted W/L, R, C, area/perimeter, or m** differs from source netlist; most commonly slight W/L error |
| **Parameter Mismatch** | Discrepancy at parameter/model level | Broader category: model, simulation, or PCell parameter representations differ in netlists |

> ⚠️ **The boundary between Property and Parameter is not universal across tools.** The table provides a practical distinction (the former = extracted device attributes, the latter = broader parameter representation), but **which category is reported, what the field is called, and whether it is compared are strictly determined by the LVS rule file of your tool** (→ Q-063). Do not apply Calibre "property error" labels blindly to another tool's report fields.

> ⚠️ **Matching W/L is only the starting point** (README discipline D2). Parasitics, gate resistance, stress/proximity effects, and matching quality are outside LVS comparison scope; see CASE-002 §5 Step 6.

### 4.3 Other Verification Items

| Item | What It Does | Boundary vs. DRC/LVS | Dependency |
|---|---|---|---|
| **ERC** | Floating nodes, power/ground shorts, floating wells / untied bulk, multi-driven nets | Checks **electrical topology**, not geometry; some checks are optional switches | 🔶 deck / switches |
| **PEX** | Extracts R/C (and optionally L, coupling caps) from layout to generate post-layout netlist | It is **extraction**, not **comparison**; accuracy and corner affect post-sim conclusions | 🔶 Q-034 |
| **Antenna Check** | Antenna ratio, jumper/protection diode checks | See §4.1 note: may be bundled into DRC or run standalone | 🔶 flow |
| **Density Fill** | Inserts/verifies fill shapes to satisfy metal/poly density | Fill **alters parasitics**; rerun DRC/LVS/PEX after inserting fill | 🔶 PDK |
| **EM / IR** | Current density, IR drop, electromigration | Requires current information absent in DRC/LVS | 🔶 Module 06 |
| **Runset / Rule Deck** | Configuration for a single run vs. the rule collection itself | See [Verification Artifacts and Confusions](../06_calibre_runset/verification_artifacts_and_confusions.md) | 🔶 Q-063 |
| **SPICE Netlist** | Textual circuit netlist (source / extracted / post-layout) | It is **data**, not a **rule** | 🔶 |
| **Device Filtering** | Ignoring, merging, or equating devices during LVS comparison | A **comparison behavior** that modifies neither layout nor schematic; can hide real bugs | 🔶 Q-063 |
| **RVE** | Visual result locator (coordinates, layers, highlighting) | Just a **viewer UI**, not a verification run | 🔷 Q-002 |
| **Signoff** | Aggregates all checks, versions, and waivers to decide release readiness | A **flow decision**, not any single run | 🟣 Q-032 / Q-056 |

## 5. Why It Is Needed

- "DRC clean" and "LVS clean" are **conditional** statements. Without knowing the check list, you cannot answer "what was actually checked and what was skipped."
- Similar-sounding error names require opposite actions: `Missing Device` means fixing the layout, `Property Mismatch` may be an extraction model or sizing issue, while errors masked by `Device Filtering` require disabling filters first.
- This document establishes a shared terminology foundation for the 9 follow-up items in Module 07 (07-01 ~ 07-09) so each item does not invent its own naming.

## 6. When to Use

**Use when**

- Receiving a DRC/LVS report and classifying violations by family before deciding whether to inspect layout, netlist, or setup
- Onboarding onto a new PDK or EDA tool and verifying which checks the flow actually runs
- Writing verification checklists or compiling signoff reviews item by item

**Do not use when**

- Attempting to infer specific rule values for this PDK (none are recorded here, nor should they be—see §10 redaction rules)
- Treating report field names from one tool as exact equivalents in another tool

## 7. Practical Workflow in Virtuoso / Calibre

> ⚠️ The steps below describe **review order only**, without menu paths or commands; project tool versions are unrecorded → Q-002.

**Step 1 · Confirm "which setup was run"**: record deck name and version, runset file, input data (GDS/OASIS + source netlist), major switches, and run timestamp. Without these five items, a "pass" is not reproducible.

**Step 2 · Group DRC violations by rule family**: map every violation to a family in §4.1 and count occurrences per family. Clusters in the same family usually point to one layout root cause.

**Step 3 · Group LVS errors by error family**: inspect Open/Short/Port/Net (connectivity layer) first, then Missing/Extra/Device (device layer), and finally Property/Parameter (parameter layer). **Do not reverse this order**—parameter comparisons are meaningless when connectivity is wrong.

**Step 4 · Check for "disabled checks"**: inspect commented-out/disabled rules in the runset, filtered devices, and waived violations. This determines how trustworthy the "pass" really is.

**Step 5 · Verify data consistency**: confirm the run used the **latest exported** layout, the project-required deck version, and a source netlist matching the current schematic.

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| Shipping upon seeing "DRC clean" | Unaware the deck omits grid / antenna / top-level rules | Violates discipline D1: no errors ≠ full manufacturing compliance |
| Editing the netlist to silence an LVS property error | Treating a layout sizing bug as a netlist parameter issue | Masks real geometry defects; post-sim and silicon disagree |
| Using device filtering to make LVS clean | Filtering out devices that should be checked | False pass; missing devices discovered after tapeout |
| Assuming antenna check is always inside DRC | Placement differs across flows | Check silently skipped |
| Searching for latch-up as a single standalone rule | Usually implemented as a group of spacing/tap rules | Cannot find "the rule" and falsely assumes it is unchecked |
| Passing a `.sp` file as an LVS rule file | Confusing data with rules | Misconfiguration; run fails or executes wrong rules |
| Copying old report field names after switching tools | Fields are not portable across EDA tools | Misreading reports |
| Checking only global density percentage | Skipping window-based checks | Local sparse/dense hotspots missed |

## 9. Troubleshooting Method

1. **Layer first**: connectivity (Open/Short/Port/Net) → devices (Missing/Extra/Device) → parameters (Property/Parameter). Never tune a lower layer while an upper layer is broken.
2. **Route by domain**: geometry issues → Modules 01/04/05; netlist issues → schematic; setup issues → runset / rule file.
3. **Check coverage**: verify whether any rules were disabled, devices filtered, or violations waived.
4. **Check data freshness**: confirm GDS/OASIS is the latest export and source netlist comes from the latest schematic.
5. **Check versions**: confirm deck, tool, and PDK versions match project requirements.
6. **Full regression**: after any layout edit, rerun DRC → LVS → PEX (if parasitic-sensitive) in order—never rerun only the previously failing check.

## 10. Verification Method

| Check | Procedure | Pass Criteria |
|---|---|---|
| Reproducibility | Rerun using identical runset + identical inputs | Violation count and coordinates match |
| No hidden exclusions | Audit disabled rules / filters / waiver list in runset | Every item has documented justification and approval (Q-032) |
| Connectivity valid | LVS | Zero Open/Short/Port/Net errors |
| Devices valid | LVS (**with non-essential filters disabled**) | Zero Missing/Extra/Device errors |
| Parameters valid | LVS + spot-check extracted netlist | W/L, R, C match schematic; any deltas are explained |
| Geometry compliant | DRC | Zero errors under the current deck (**does not mean "fully compliant,"** discipline D1) |
| Remaining checks complete | Signoff checklist | Antenna / density / ERC / EM-IR / PEX each have a result or documented "not run this release" rationale |

## 11. PDK or Tool Version Differences

| Item | Point of Variation | Tag |
|---|---|---|
| Rule family completeness | Some decks omit dedicated grid / antenna / latch-up checks | 🔶 Q-013 |
| Rule naming | Width/Spacing family names are generic; **rule IDs vary by foundry** | 🔶 Q-004 |
| Report fields & error taxonomy | Not interchangeable across Calibre / Assura / PVS / ICV | 🔷 Q-002 / Q-063 |
| Property vs. Parameter | Whether distinguished and how named is determined by the LVS rule file | 🔶 Q-063 |
| Antenna / Density placement | Bundled into DRC vs. standalone depends on company flow | 🟣 |
| Rule values | Process-specific; **not recorded in this repository** | 🔶 README §10 |

> **Repository Convention**: This article uses only generic family names for indexing. For specific rule IDs, report fields, switches, and numerical thresholds, always consult your local PDK / tool rule deck and documentation—**never extrapolate across tools or PDKs**.

## 12. Related Links

- Internal: [Verification Artifacts and Eight Commonly Confused Concept Pairs](../06_calibre_runset/verification_artifacts_and_confusions.md) (boundaries among Runset / Rule Deck / Netlist / Device Filtering / Pass)
- Internal: [Module 07 README](../README.md) | [Verification Check Overview](../README.md#verification-check-overview)
- Internal: [CASE-001](../../cases/CASE-001_mos_instance_grid.md) (DRC clean ≠ grid compliant) | [CASE-002](../../cases/CASE-002_gate_single_side_extension.md) (identical W/L ≠ electrically equivalent)
- Internal: [Nwell Potential Isolation](../../04_Layout_Optimization/03_isolation/nwell_potential_isolation.md) | [Diffusion Potential Isolation](../../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md) (two high-frequency sources of Shorts)
- Internal: [GLOSSARY §F Verification](../../GLOSSARY.md) | [OPEN_QUESTIONS Q-002 / Q-013 / Q-063](../../OPEN_QUESTIONS.md)
- External: Foundry DRC/LVS rule deck documentation for this project (⚠️ filenames and sections TBD → Q-004)
