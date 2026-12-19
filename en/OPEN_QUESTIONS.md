# OPEN_QUESTIONS · Master List of Open Questions

> This is the knowledge base's "open-items ledger." Any fact that cannot be confirmed on the spot is parked here—**do not fill gaps with guesses**.
> When closing an item, preserve its conclusion and evidence and move it to the "Closed" section at the end rather than deleting it.

**Status**: 🔴 Blocking (affects conclusions) / 🟡 Pending / 🟢 Confirmed / ⚪ Obsolete

---

## 1. Environment and Version Baseline

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-001 | Exact Virtuoso version number (IC6.1.8 / ICADVM18.1 / other ISR) | Menu paths, PCell behavior, and SKILL APIs all vary by version | 🔴 | 01 |
| Q-002 | Calibre version number | Runset syntax and option names vary by version | 🟡 | 07 |
| Q-003 | Linux distribution and kernel version (affects process/permission troubleshooting) | Differences in diagnostic utilities | 🟡 | 03 |
| Q-004 | Name and version of the current 180nm PDK | Prerequisite for all process-specific conclusions | 🔴 | 09 |
| Q-005 | Name, version, and layer-stack definition of the two-layer aluminum process PDK | Baseline for cross-process comparison | 🟡 | 09 |

---

## 2. Grids and Coordinates (Derived from CASE-001)

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-010 | What is the DBU of this project's PDK (1nm? 5nm?) | Determines whether a "0.001μm difference" equals 1 DBU | 🔴 | 01/09 |
| Q-011 | What is the official Manufacturing Grid value for this project | The sole basis for judging off-grid status | 🔴 | 09 |
| Q-012 | What Snap Grid is configured in the editing environment, and who set it | Explains why off-grid coordinates appear | 🟡 | 01 |
| Q-013 | Does this 180nm PDK's DRC deck include grid / off-grid checks | Determines whether "DRC pass ≠ compliant" applies | 🔴 | 07 |
| Q-014 | Were legacy projects edited using a different Snap Grid (0.001 or 0.01) | Explains the origin of legacy coordinates | 🟡 | 01/02 |
| Q-015 | If instance coordinates are off-grid but DRC passes, does the foundry snap them during mask generation | Evaluates actual tape-out risk | 🟡 | 09 |
| Q-016 | Are there measured samples with "instance origin off-grid while internal geometry is on-grid" | Core criterion for CASE-001 | 🟡 | 01 |
| Q-017 | Will batch alignment break abutment or source/drain-sharing connectivity | Go/no-go threshold for batch operations | 🔴 | 08 |

---

## 3. PCell Geometry (Derived from CASE-002)

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-020 | Do the MOS PCell's CDF parameters include a single-sided gate/poly extension parameter | Determines whether the 0.001μm offset is parameter-controlled | 🔴 | 09 |
| Q-021 | Does the PCell snap to DBU when generating geometry, and with what rounding mode (round/floor/ceil) | Explains the source of 1nm-level differences | 🟡 | 09 |
| Q-022 | On which side does the 0.001μm extension appear (source/drain/fixed side), and does it flip with transform | Distinguishes "intrinsic geometry" from "display/mirror artifact" | 🟡 | 01 |
| Q-023 | Does a newly instantiated device with identical parameters reproduce this extension | Distinguishes inherent PCell behavior from legacy data residue | 🔴 | 01 |
| Q-024 | Does the PCell geometry differ across PDK versions | Determines whether this is a version difference | 🟡 | 09 |
| Q-025 | Are DRC / LVS sensitive to this 1nm difference (does extracted W/L change) | Determines whether a fix is required | 🔴 | 07 |
| Q-026 | Does this extension affect matched pairs (geometric asymmetry across differential pair halves) | Evaluates systematic mismatch risk | 🟡 | 04 |

---

## 4. Processes and Standards

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-030 | Does the company enforce mandatory version-naming and directory standards | Prerequisite for all Module 02 entries | 🟡 | 02 |
| Q-031 | Who defines the deliverable list (GDS / netlist / report formats) | Dependency for 02-06 | 🟡 | 02 |
| Q-032 | What is the DRC waiver approval workflow | Affects the "waivable" criteria in 07-01 | 🟡 | 07 |
| Q-033 | Is there an internal Layout checklist / review sheet | Could be directly reused for 02-06 | 🟡 | 02 |
| Q-034 | Agreed corners and frequency range for PEX extraction | Dependency for 07-04 | 🟡 | 07 |

---

## 5. Technical Hypotheses Pending Verification (E4/E5 Level — Do Not Execute Directly)

| ID | Hypothesis | Risk | Verification Method | Status |
|---|---|---|---|---|
| H-001 | "DRC pass means manufacturing grid compliance is satisfied" | Tape-out data may be rejected by the foundry | Check whether the rule deck contains grid checks; run an independent grid check | 🔴 Unverified |
| H-002 | "The 0.001μm extension is process compensation (e.g., etch bias)" | Misjudgment masks actual PCell behavior | Inspect PCell parameters + compare with a newly placed instance | 🔴 Unverified |
| H-003 | "Batch-snapping instances to the 0.005 grid will not break the layout" | May break abutment, introduce DRC errors, or degrade matching | Small-scope dry-run + DRC/LVS regression | 🔴 **Do NOT execute directly** |
| H-004 | "An off-grid instance origin necessarily means internal geometry is also off-grid" | Misjudgment causes unnecessary rework | Read `bBox` and compare against internal shape coordinates | 🟡 Unverified |

---

## 6. Tool Operations (Derived from Learning Backlog)

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-040 | Does the local Virtuoso version support Chop command line mode | Determines whether cutting multiple wires at once is possible (T-001 Option A) | 🟡 | 01 |
| Q-041 | What is `Shift+S` bound to locally (or is it unbound) | Determines whether T-002 is "learn search" or "bind the key first" | 🟡 | 01 |
| Q-042 | Does a single Undo revert an entire Chop line-mode operation | Determines recovery cost after an accidental cut | 🟡 | 01 |
| Q-043 | Does the company enforce a unified bindkey standard (can users customize) | Custom bindings may conflict with teammates or shared environments | 🟡 | 01/02 |

---

## 7. TOP Integration (Derived from Module 13)

> **None of this group can be answered** until PDK and packaging specifications are available; therefore, Module 13 entries may contain only frameworks, not numerical values.

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-050 | What are the official PAD dimensions and pitch | Directly determines pad-ring width and usable core area | 🔴 | 13 |
| Q-051 | Which section of the PDK documentation defines ESD rules? What is the max distance from protection devices to protected nodes | Determines whether IO placement is feasible | 🔴 | 13 |
| Q-052 | Does the PDK provide a reference Seal Ring cell? Width, clearance to die boundary, and break/gap handling | Determines die size and reliability | 🔴 | 13 |
| Q-053 | What is the Scribe Lane width? Added by design team or foundry? What is allowed or forbidden inside it | Determines wafer stepping and test-key placement | 🟡 | 13 |
| Q-054 | Package type for this project (QFN / BGA / other) and bond diagram | Determines pad placement, wire-loop arcs, and exit directions | 🔴 | 13 |
| Q-055 | Are analog and digital grounds separated? If so, where is the tie point and who specifies it | Determines TOP ground-network topology and noise paths | 🟡 | 13 |
| Q-056 | Who defines the TOP signoff checklist (company / foundry / project) | Defines signoff scope and prevents missed checks | 🟡 | 13 |
| Q-057 | What drives die-size constraints (package form factor / cost / customer spec) | First input to TOP floorplanning | 🟡 | 13 |

---

## 8. Tool Operations and Device Parameters (Derived from Entries Added on 2026-11-17)

> Items in this group share the trait "**the operation works, but its semantics/parameters lack authoritative documentation**." Therefore, entries record only observable behavior and reproduction protocols, not parameter tables.

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-058 | Full parameter list and cross-version behavior of `_vfpPlacePin()`? Is it the official entry point for the Pin Placement form | Leading underscore = internal function, undocumented in SKILL Reference; scripting it as a public API will break on upgrade | 🟡 | 05 |
| Q-059 | Exact semantics of **Shift + Left-Click** in the LSW layer list (changes active? visible/selectable? scope: single row / group / all?) | This gesture alters baseline assumptions like "current drawing layer"—guessing wrong means drawing on the wrong layer | 🔴 | 01 |
| Q-060 | Semantics of `Segment` (fixed total length folded / fixed length per segment in series), `Connection` options, and default dummy tie-offs for this project's resistor PCell | Determines whether changing segment count alters total resistance; getting it wrong shifts the entire bias point | 🔴 | 04 |
| Q-061 | Minimum Nwell-to-Nwell spacing, Deep Nwell / triple-well availability, and Nwell sheet resistance in this PDK | Determines whether two wells at different biases can truly be separated, and the area/resistance cost of merging | 🔴 | 04 |
| Q-062 | DIFF/OD layer names and purposes, minimum STI width, and whether direct DIFF abutment is allowed in this PDK | Determines whether active regions can be broken and separated cleanly | 🟡 | 04 |

---

## 9. Derived from Nightly Autonomous Maintenance (2026-11-17)

> These questions arose from a full-repository audit and documentation pass. **None have authoritative confirmation yet**; per policy they live here and must not enter conclusions or recommendations of any entry.

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-063 | Does this project's EDA tool match Calibre / SVRF LVS terminology: are `Ignore / Filter / Reduce / Remove` standard keywords, how are Property vs. Parameter error fields separated, and what is the runset carrier format | Determines whether conceptual distinctions in 07-11 apply directly here; mismatch leads to misread reports or broken scripts | 🔴 | 07 |
| Q-064 | Do these public-community (E4) claims about Fly Pin hold in this environment: target wire must carry the matching net name, lower-level cell type must be `softMacro`, "current / next level = Display Level 0/1", pins and labels auto-match layer and width | Affects Fly Pin preconditions and result checks, but sources are personal blogs/reposted articles with both `_vfpPlacePin` and `vfpPlacePin` spellings | 🟡 | 05 |
| Q-065 | Specific page / section numbers cited from the IC6.1.8 manual (e.g., pp.41–51, p.472, p.657, pp.137–142, pp.170–171, "SKILL Reference 2442 pages") were not independently re-verified in this pass | Inaccurate citations weaken E3 evidence; must be cross-checked against local manual originals and backfilled | 🟡 | 01 / 05 |
| Q-066 | Which MOS capacitor structures this PDK provides (Nwell / accumulation / inversion), how C–V models handle them, plus well sheet resistance and tap rules | Determines how the general principles in 04-12 §4.5 map to this process; this repo stores no numerical values | 🟡 | 04 / 09 |
| Q-067 | Do this project's tools and PDK define separate Routing Grid / Placement Grid values, and whether they match Snap Grid / Manufacturing Grid | Determines whether those two items in CASE-001 §3.4's ten-concept comparison exist here; flows vary widely | 🟡 | 01 / 09 |
| Q-068 | The task prompt ended mid-sentence at "do not conflate different processes ..."; interpreted from context as "do not conflate features across different processes / PDKs / EDA tools" (consistent with Part 4 requirements), original intent to be confirmed | If another requirement was intended, an uncovered work item may exist | 🟡 | Global |

---

## 10. Substrate / Body Potential and Label Display (Derived from CASE-003, Added by User on 2026-11-17)

> This group stems from a verbal field observation: "a text label shows VSS, yet it appears connected to another net," along with three topics: "floating substrate" and "shared substrate."
> **Currently only verbal notes exist—no screenshots, property readouts, net-highlight captures, or LVS/ERC reports** (CASE-003 §1). Therefore every item here is a question to clarify first, not a conclusion; per discipline, never judge a wiring error solely from on-screen display.

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-069 | What exact object is the text showing "VSS": manual label / connectivity-driven net name / pin name / property-window net field / schematic annotation / RVE report text | Each object has a different source of truth; a label only names and does not create connectivity (05-12 §4.1)—treating it as a net yields opposite conclusions | 🔴 | 05 |
| Q-070 | Which **display source** shows it "connected to another net": net highlight / Net Tracer / flight line / XL Probe / LVS net report / property-window net field | A flight line indicates "logically should connect," not "physically connected" (05-12 §4.5); without knowing the display source, we cannot tell if a bug exists | 🔴 | 05 / 07 |
| Q-071 | Which of six things does "substrate" refer to here: p-substrate / Pwell / Nwell / MOS body terminal / tap / guard ring | Isolation criteria, floating consequences, and sharing rules differ across all six (CASE-003 §3); wrong level invalidates all downstream reasoning | 🔴 | 04 |
| Q-072 | Does the region have a tap / body tie, does the implant fully enclose the target region, and which net do the contacts and metal actually connect to | "Has a tap" ≠ "tied to the right net"; direct evidence for floating or misconnected body | 🔴 | 04 |
| Q-073 | Is this PDK single-well / twin-well / triple-well; does it offer DNW / SOI; is independent body biasing permitted | Determines whether bodies at different potentials can truly be isolated; without isolation, taps on different nets short through the substrate | 🔴 | 09 / 04 |
| Q-074 | Has connectivity been updated (is XL net assignment stale), and do labels participate in LVS port recognition in this flow | Rules out stale-display or manual-text artifacts; related to Q-063 with a different focus | 🟡 | 05 / 07 |
| Q-075 | Do LVS / ERC reports contain floating / unconnected body / net-merging / soft-connect errors; does this deck include such checks | The extracted netlist is the source of truth for connectivity; ERC may or may not report it (Discipline D1); related to Q-013 | 🟡 | 07 |
| Q-076 | Which of four meanings does "**shared substrate**" refer to: (1) noise/latch-up management on the naturally shared p-sub; (2) whether multiple wells/islands should merge; (3) whether different power domains may share one body node; (4) whether different potentials may share a continuous well/substrate | Remediation differs completely for each meaning; without clarification, any answer risks missing the mark | 🔴 | 04 / 13 |
| Q-077 | Global net naming and hierarchical port-passing conventions in this netlist format (e.g., `!VSS` vs. `VSS`), and whether same-name different-net or different-name same-net cases exist | Name mismatch may simply be a naming convention rather than an electrical error (05-12 §11) | 🟡 | 05 / 07 |
| Q-078 | Is the phenomenon reproducibly observable, and can screenshots / property readouts / net-highlight captures / LVS report excerpts be provided | Upgrading E1 from verbal report to verifiable evidence is prerequisite for advancing CASE-003 past 🔴 open | 🟡 | Global |

> Related existing questions: Q-004 (PDK baseline), Q-061 (Nwell spacing and DNW availability), Q-062 (layer names and purposes), Q-013 (deck checks), Q-063 (LVS terminology). This group **does not duplicate** their definitions; it only adds the substrate / body / display-source layer.

---

## 11. Substrate Isolation and Soft Connect (Derived from New Evidence in CASE-003, 2026-11-18)

> The user found two ways to "separate the substrate": adding a DNW ring around DNW devices (works); adding `SUBD` to non-DNW devices (LVS passes, but mentor cautioned "may be problematic, soft connect"), without knowing the underlying principle.
> Public sources (E4) explain the mechanism: DNW provides physical reverse-biased junction isolation; `SUBD`/`PSUB2` is an LVS mark layer (verification declaration, not physical isolation).
> **This group confirms how this project behaves and whether it is harmful—not the general mechanism itself**; for the mechanism see [04-15](04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md).

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-079 | Does this PDK's LVS deck define isolation mark layers like `SUBD` / `PSUB2`, and how are they consumed in the rules | Determines whether adding `SUBD` actually takes effect in this environment or is simply ignored | 🔴 | 07 / 09 |
| Q-080 | What is the exact layer name (`SUBD` / `PSUB2` / `ASUB` / other) and purpose for this mark layer in this foundry | Guessing the wrong layer name causes LVS to ignore it or misuse another layer | 🔴 | 09 |
| Q-081 | Is there any real potential difference between the two "separated" nodes across **all operating modes** (power-up, normal, power-down, negative voltage, ESD) | **The single critical question for `SUBD` safety**: identical potential is usually benign; a potential difference causes leakage/latch-up invisible to LVS | 🔴 | 04 / 13 |
| Q-082 | Which failure mode did the mentor mean by "may be problematic, soft connect": substrate leakage / latch-up / noise coupling / post-layout vs. silicon mismatch / other | Determines what to guard against and how to verify; risk severity cannot be rated without it | 🔴 | 04 / 07 |
| Q-083 | Does the LVS soft-check report show a soft connect or a stamping conflict, and is the path through `PSUB` / `NWELL` / `DNW` | Different soft-connect types require different fixes; the path indicates which layer to inspect | 🟡 | 07 |
| Q-084 | Project domain conventions for nominally separate grounds (e.g., AGND / DGND / AVSS / DVSS): are they equipotential, where do they tie together, and who defines it | Determines whether a `SUBD` declaration matches design intent; related to Q-055 (TOP analog/digital ground) | 🟡 | 13 / 04 |

> Related: Q-061 (DNW availability), Q-073 (well structure), Q-075 (LVS/ERC checks), Q-055 (TOP ground network). Public sources for the mechanism are E4 and **must not** be used to assert project-specific conclusions (Discipline D3).

---

## 12. Mark Net Highlighting and Via Layers (Derived from 01-13, Added by User on 2026-11-18)

> Field observation: during Mark Net highlighting, "M4 fails to light up"; mentor suggested "you can add a via." Screenshot shows `MarkNet Options → Via Layers`, where `(M3)(V3)(M4)` already exists with Enable checked, and `Add Via Layers` has `M3 / V3 / M4` filled in.
> Mechanism (E3, Cadence official community): Mark Net propagates by shapes, Via Layers is seeded from the techfile, and it can be edited via F3. However, **the exact cause and effect in this project are not reproduced**; items below remain open—see [01-13](01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md).

| ID | Question | Why It Matters | Status | Owner |
|---|---|---|---|---|
| Q-085 | Which action did the mentor mean by "add a via": (1) add an `(M3)(V3)(M4)` highlight rule under MarkNet Options → Via Layers; or (2) physically place a V3 geometry in the layout | Consequences differ completely: (1) alters highlight display only, (2) alters physical connectivity. Confusing them mistakes a display issue for a connectivity bug or vice versa | 🔴 | 01 / 05 |
| Q-086 | Exact reproduction of "M4 fails to light up": which net, which layer clicked, where highlighting stopped, and step-by-step sequence | Pinpoints "missing cross-layer rule" vs. "click/display issue"; entry conclusions cannot be validated without reproduction | 🔴 | 01 |
| Q-087 | Does this PDK's techfile connectivity define `M3–V3–M4`; why are `CT` combinations to diffusion/poly unchecked in the screenshot (PDK default or manually disabled) | Via Layers seeds from the techfile, defining expected rows; affects whether highlights bleed into the substrate | 🟡 | 09 / 04 |
| Q-088 | LVS / extracted netlist verdict on the same net: does LVS pass both before and after adding the rule, and are M3/M4 on the same net in the netlist | Distinguishes a highlight configuration issue from a real connectivity break; LVS is the final arbiter | 🔴 | 07 / 05 |
| Q-089 | Exact Virtuoso version, Mark Net menu path, and F3 options form in this project; whether the team maintains a shared `marknet.tf` / constraint group and permits personal techfile edits | Determines whether operational guidance can be standardized; editing shared tech configs requires authorization | 🟡 | 01 / 09 / 🟣 |

> Related: Q-001 (version), Q-004 (PDK baseline), Q-059 / Q-061 (display and wells), Discipline D1 (verification pass ≠ physical correctness). Mechanism is E3, screenshot and verbal report are E1; **must not** assert from this that "M4 is electrically open" or "adding the rule fixes it" in this project (Discipline D3).

---

## Closed

(None yet. Format when closing: `Q-0xx · Conclusion · Evidence · Close Date`)
