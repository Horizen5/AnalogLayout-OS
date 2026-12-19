# Verification Artifacts and Eight Commonly Confused Concept Pairs (Boundaries of Runset / Rule Deck / Netlist / Device Filtering / Pass)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Version | ⚠️ TBD → Q-002 (**using Calibre / SVRF terminology as examples**; meanings and availability of `Ignore / Filter / Reduce / Remove` differ in other EDA tools, and this document maps to no specific commands → Q-063) |
| Applicable PDK | 🔶 Strongly dependent: who provides the runset, the rule deck version, and which devices are filtered all vary by PDK and company flow → Q-004 |
| Evidence Source | General division of responsibilities and common misuses of physical verification artifacts (E3, industry-standard concepts); this project's runset, rule deck, LVS rule file, and sample reports have not been obtained or tested |
| Evidence Level | E3 (conceptual distinction) / E5 (specific project configuration, unverified) |
| Verification Date | Unverified (conceptual disambiguation, not a run log from the local environment) |
| Related Cases | [CASE-001](../../cases/CASE-001_mos_instance_grid.md), [CASE-002](../../cases/CASE-002_gate_single_side_extension.md) |
| Revision History | 2026-11-18 · Added boundary note in §4.8: Mark Net highlighting is a visual inspection aid, not a verification criterion, and its Via Layers setting does not affect LVS extraction → [01-13](../../01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md)<br>2026-11-17 · Initial draft · Disambiguated eight high-frequency confusion pairs and defined tool/PDK variation boundaries |

## 1. Title

Verification Artifacts and Eight Commonly Confused Concept Pairs

## 2. English Name and Abbreviations

Verification Artifacts and Commonly Confused Concepts (Runset / Rule Deck / Source Netlist / Extracted Netlist / LVS Rule File / Device Filtering / Waiver / Signoff)

## 3. Definition

A single physical verification run produces and consumes a pile of files that "all look like rule files." This article groups them into five categories—**Rules**, **Configuration**, **Data**, **Results**, and **Flow Decisions**—and disambiguates the eight most frequently confused pairs.

> ⚠️ Repository Discipline: **File extensions and filenames are not proof—contents and purpose are.** A `.sp` file may be a netlist, report, or arbitrary text across different flows; "runset" may refer to a configuration file in one tool or colloquially to the rule file itself in another.

## 4. How It Works

### 4.0 Five Categories of Artifacts

| Category | What It Is | Typical Carrier | Consequence If Wrong |
|---|---|---|---|
| **Rule** | Defines "what to check, how to judge, how to recognize devices" | DRC rule deck; LVS rule file (SVRF, etc.) | Wrong check scope or criteria; a clean run is meaningless |
| **Configuration** | Inputs, options, switches, and output paths for a single run | Runset / control file / saved Interactive settings | Running wrong data, missing switches, or pointing to an old deck |
| **Data** | Objects being checked or compared | Layout (GDS/OASIS), source netlist (SPICE, etc.), schematic | Verifying stale data |
| **Result** | Violations, extracted netlist, reports, visualizations | DRC/LVS report, extracted netlist, RVE database | Misreading, missing errors, mistaking filtered output for everything |
| **Flow Decision** | Aggregated verdict and release approval | Signoff checklist, waiver log, archive manifest | Nobody owns skipped checks |

**In one sentence**: Rules define *what to judge*, configuration defines *how to run it*, data defines *what is being judged*, results define *what you see*, and flow decisions define *whether you may ship*.

### 4.1 DRC Runset vs. Rule Deck

| | **Rule Deck** | **DRC Runset** |
|---|---|---|
| Essence | Foundry-provided **rule collection** | **Configuration** for a single run |
| Contents | Layer definitions, rule statements, checks, threshold values | Which deck to invoke, input layout file, switches, output paths |
| Maintained By | Foundry / CAD; designers normally **do not edit** | Designers / CAD per project |
| Version Impact | Changing the deck changes the acceptance criteria | Changing the runset may mean running a different subset of rules |
| Common Misuse | Crediting a clean run to runset tweaks while ignoring deck version | Assuming a check commented out in the runset "does not exist in the deck" |

> ⚠️ In everyday speech, "runset" and "rule file/deck" are frequently swapped. **This repository uses the definitions above**; when reading external scripts or docs, confirm which one is meant (→ Q-063).

### 4.2 LVS Runset vs. LVS Rule File

| | **LVS Rule File** | **LVS Runset** |
|---|---|---|
| Essence | Rule file defining **device recognition, layer-to-device mapping, connectivity extraction, and comparison rules** | **Run configuration** invoking that rule file |
| Key Contents | Device extraction statements, layer maps, property comparison definitions, filter/reduce declarations | Source netlist path, layout path, rule file path, switches, output paths |
| Who Decides "What Counts as a Device" | **The rule file** | Does not decide |
| Consequence of Misuse | Mistaking "device not extracted" for "device not drawn" | Updating the source netlist without updating the runset, comparing against an old netlist |

> Note: Device Filtering / Reduce **declarations** usually live in the LVS rule file, while whether they are **enabled** may be controlled by runset switches. Both affect which devices enter comparison, so inspect both when debugging.

### 4.3 Source / Schematic Netlist vs. Extracted / Layout Netlist

| | **Source / Schematic Netlist** | **Extracted / Layout Netlist** |
|---|---|---|
| Origin | Exported from schematic (SPICE/CDL, etc.) | **Recognized** from layout geometry + LVS rule file |
| Contents | Design intent: devices, connectivity, parameters | What was actually drawn: devices, connectivity, extracted W/L/R/C, etc. |
| How It Can Be Wrong | Schematic wiring error, symbol pin mismatch, wrong parameter | Missing layout geometry, short, wrong label, simplified extraction model |
| What LVS Does | **Checks consistency between the two**—not which one is functionally right | Same |

> "LVS clean" only proves **both netlists agree under the comparison rules**. If the schematic itself is wired wrong or an extraction model simplifies a structure, both sides can be wrong together (echoing README disciplines D1/D2 and the "false pass" pattern in Module 07).

### 4.4 `.sp` File vs. LVS Rule File

| | **`.sp` File** | **LVS Rule File** |
|---|---|---|
| Typical Role | SPICE **netlist** (source, simulation, or post-layout netlist) | **Rule text** defining extraction and comparison behavior (SVRF, etc.) |
| Category | Data | Rule |
| Opening Content Clues | Device instances, `.subckt`, `.ends`, connectivity | Layer definitions, device recognition statements, rule/comparison directives |
| If Mixed Up | Feeding a netlist as rules → tool errors or empty run | Feeding rules as a netlist → missing comparison source |

> ⚠️ **Extensions are unreliable**: `.sp`, `.spi`, `.cdl`, and `.net` can all hold netlists, and rule files can use various extensions. **Check by opening the file and reading its contents, not by extension** (→ Q-063). This repository records no specific project filenames.

### 4.5 Device Filtering vs. Ordinary Design Device Selection

| | **Device Filtering (LVS Comparison Stage)** | **Ordinary Device Selection (Design Stage)** |
|---|---|---|
| Occurs During | LVS comparison | Layout editing / schematic capture |
| Modifies | **Set of objects entering comparison** | **Actual design data** |
| Impact on Layout/Netlist | **Changes neither**—just skips comparing it this time | Actually adds or removes devices |
| Typical Purpose | Ignoring intentional non-functional dummies; merging parallel devices for comparison | Removing unwanted devices; adding dummies for matching |
| Risk | **Can mask real errors**: real devices ignored or distinct devices merged, yielding clean LVS with a broken layout | Normal design iteration |

> Test: disable non-essential filters and rerun. If errors reappear, the earlier "clean" result was filtered into existence—the #1 source of "false pass" in Module 07's result classification.

### 4.6 Differences Among Ignore / Filter / Reduce / Remove

**This group is often treated as four synonyms, but conceptually they perform completely different operations:**

| Term | Conceptual Action | Effect on Connectivity | Typical Intent |
|---|---|---|---|
| **Ignore** | Object/rule **does not participate** in checking or comparison at all | Usually leaves established connectivity unchanged | Explicitly known-benign differences |
| **Filter** | **Excludes** matching devices/nets from the comparison set | Generally preserves connectivity, but excluded devices are no longer verified | Excluding dummies or specific device classes |
| **Reduce** | **Merges multiple equivalent devices/nets into one** prior to comparison (e.g., parallel transistors) | **Alters topological representation** (reduces node/device count) | Making parallel/series structures comparable across netlists |
| **Remove** | **Deletes** the object from data/netlist | **Can directly break connectivity** (deleted nodes become opens) | Rarely used in comparison; mainly data preprocessing |

> ⚠️ **Red Line**: The table above is a **conceptual distinction, not a command reference**. Whether these four words are standard keywords, have corresponding directives, what their defaults are, and how broadly they apply **depend strictly on your EDA tool and PDK LVS rule file** (Calibre SVRF, Assura, PVS, and ICV all differ). **Never port directives or defaults across tools** (→ Q-063). See §7 Step 4 for how to verify.

> ⚠️ Another red line: **Reduce alters topological representation**. An "LVS clean" achieved with heavy reduction demands extra scrutiny—a missing transistor and "two merged transistors" can both pass silently in the report.

### 4.7 DRC Pass vs. Full Manufacturing Compliance

| | **DRC Pass** | **Full Manufacturing Compliance** |
|---|---|---|
| Meaning | Zero violations under **current deck + current data + current switches** | Satisfies all foundry and company release requirements |
| Coverage | Only rules written into that deck | DRC + LVS + ERC + antenna + density + grid/mfg grid + top-level rules + EM/IR + waivers + version/data consistency |
| Typical Gaps | Deck omits grid checks (CASE-001); density or antenna run separately; top-level rules excluded from block deck | — |
| Accurate Wording | "This data shows zero errors under the current deck" | "All signoff items have documented conclusions" |

> This is README discipline **D1**. A DRC report is the **outcome of one run**, not **proof of manufacturing compliance**.

### 4.8 LVS Pass vs. Complete Layout Quality

| | **LVS Pass** | **Complete Layout Quality** |
|---|---|---|
| Guarantees | Connectivity matches; device types and (compared) parameters match | Also requires matching, symmetry, controlled parasitics, reliability, and manufacturability |
| Does Not Cover | Matching/symmetry, parasitic R/C, gate resistance, WPE/LOD proximity effects, dummy environment, antenna, density, EM/IR, ESD, package interface | — |
| Classic Counterexample | Two transistors have identical W/L, but one side has an extra 1 nm end cap (CASE-002): LVS clean, electrically inequivalent | — |
| Accurate Wording | "LVS matches under the current rule file" | "Layout meets all circuit and release quality requirements" |

> This is README discipline **D2**. LVS is an indispensable filter, but **not a quality verdict**.

## 5. Why It Is Needed

- Confusing any one of the eight pairs turns a configuration bug into a layout hunt (or vice versa), wasting hours in the wrong direction.
- `Ignore / Filter / Reduce / Remove` and Device Filtering directly determine whether an LVS "clean" is genuine.
- The two "Pass" statements are the most overused and overstated claims in this repository; standard wording is essential.

## 6. When to Use

- Inheriting another engineer's verification setup or reading an unfamiliar runset / rule file
- Debugging "why is it clean for me but failing for someone else?"
- Authoring signoff checklists, reviewing waivers, or handing off a verification environment
- Switching EDA tools or PDKs and re-verifying terminology

**Do not use for**: copying scripts, commands, or concrete switch values—this document intentionally provides none.

## 7. Practical Workflow in Virtuoso / Calibre

> ⚠️ **Verification order only**—no menu paths or commands; tool versions unrecorded → Q-002.

**Step 1 · List all artifacts**: enumerate the rule files, config files, both netlists, reports, and RVE databases involved in this run, along with paths and versions. **Make the list before diagnosing.**

**Step 2 · Read contents, not extensions**: confirm whether every "suspected rule file" is rule text or a netlist (§4.4).

**Step 3 · Separate rules from configuration**: verify which deck / rule file is intended, confirm the runset points to it, and check for disabled switches (§4.1 / §4.2).

**Step 4 · Verify filter-related terminology** (for §4.6):
1. Look up exact definitions and defaults in **your tool's** LVS documentation;
2. Inspect what transformations are declared in **your PDK's LVS rule file**;
3. Check whether the runset contains overrides enabling/disabling them;
4. **If these disagree, trust the tool documentation + project rule file verbatim** rather than forum posts or scripts from other projects (→ Q-063).

**Step 5 · Audit the quality of "Pass"**: rerun with non-essential filters disabled (on a copy); confirm deck version, data freshness, and waiver records (§4.7 / §4.8).

**Step 6 · Phrase conclusions accurately**: write scoped statements like "zero errors under the current deck / rule file," **never "fully compliant" or "completely correct."**

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| Archiving a runset as the rule deck | Confusing config with rules | Cannot reproduce after version updates |
| Using a `.sp` file as a rule file | Confusing data with rules | Empty run or runtime error |
| Updating source netlist without editing config | Comparing against an old netlist | False pass |
| Using Device Filtering as "delete dummy" | Confusing comparison behavior with design edits | Real missing devices masked |
| Signing off right after heavy Reduce | Topological representation changed | Missing/extra transistors hidden in report |
| Copying filter statements from another project's script | Cross-tool / cross-PDK reuse | Unpredictable behavior; entire device classes silently skipped |
| Reporting "DRC/LVS all pass, layout compliant" | Violating D1/D2 | Unrun and quality items overlooked |
| Waiver says only "ignore" with no rationale | Confusing waiver with ignoring | Equivalent to skipping verification |

## 9. Troubleshooting Method

1. **Ask "which artifact category?" first**: Rule / Configuration / Data / Result / Flow Decision (§4.0). Misclassifying derails everything downstream.
2. **Ask "who owns it and which version?"**: decks and rule files typically come from foundry/CAD; runsets come from the project.
3. **When a run looks "suspiciously clean"**: check filters, reduce directives, disabled checks, and stale inputs before suspecting a tool bug.
4. **When two runs disagree**: align deck version, runset, input data, and switches before inspecting layout geometry.
5. **When switching tools or PDKs**: re-read documentation for all four terms in §4.6; **never carry over old assumptions**.

## 10. Verification Method

| Check | Procedure | Pass Criteria |
|---|---|---|
| Artifact completeness | Check off all five categories in §4.0 | Every category has an identified file/record with traceable version |
| Rule-config alignment | Open the runset and verify the target deck path | Matches the project-required deck version |
| Data freshness | Compare GDS/OASIS export time and source netlist timestamp | Neither predates the latest layout/schematic edit |
| No masking | Rerun (on a copy) with non-essential filters off | Violation set matches expectations; new items are explained |
| Terminology verified | Follow §7 Step 4 against tool docs + PDK rule file | Backed by primary documentation, not cross-project scripts |
| Wording check | Review report language | Uses "zero errors under the current deck," never "compliant / completely correct" |

## 11. PDK or Tool Version Differences

| Item | Point of Variation | Tag |
|---|---|---|
| Runset format & carrier | Varies widely across tools and flows | 🔷 Q-002 / Q-063 |
| `Ignore / Filter / Reduce / Remove` | Keyword validity, semantics, and defaults | 🔷🔶 Q-063 |
| Where Device Filtering is declared | Rule file vs. runset switch depends on flow | 🟣 |
| Rule family & netlist formats | SPICE / CDL / other; extracted netlist format is tool-defined | 🔶 |
| Waiver & signoff process | Defined by company / project | 🟣 Q-032 / Q-056 |
| Specific filenames, rule IDs, values | **PDK-specific; not recorded in this repository** | 🔶 README §10 |

> **Boundary Statement**: The conceptual distinctions here form a **tool-agnostic mental model**, whereas every concrete keyword, field, and switch name is **tool/PDK-specific**. Treating this mental model as a command manual is the exact mistake this article aims to prevent.

## 12. Related Links

- Internal: [Physical Verification Check Categories and Error Types Overview](../01_drc/verification_check_categories.md)
- Internal: [Module 07 README](../README.md) | [Result Severity Classification](../README.md#result-severity-classification-core-method-of-this-module)
- Internal: [GLOSSARY §F Verification / §I Common Confusion Pairs](../../GLOSSARY.md) | [CONTRIBUTING §Prohibitions](../../CONTRIBUTING.md)
- Internal: [CASE-001](../../cases/CASE-001_mos_instance_grid.md) | [CASE-002](../../cases/CASE-002_gate_single_side_extension.md)
- Internal: [OPEN_QUESTIONS Q-002 / Q-063](../../OPEN_QUESTIONS.md)
- External: LVS documentation for this EDA tool (⚠️ title and sections TBD → Q-002) | Foundry LVS rule file for this project (⚠️ TBD → Q-004)
