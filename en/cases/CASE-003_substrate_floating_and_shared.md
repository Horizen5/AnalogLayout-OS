# CASE-003 · Substrate Floating & Sharing: Label Displays VSS but Connects to Another Net

- **Status**: 🟡 Under Analysis (Two "substrate isolation" methods identified and their differences explained; **whether soft connect is harmful still depends on potential difference — not closed**)
- **Date Found**: 2026-11-17 (proactively flagged by user as "needs to be recorded")
- **Environment**: Virtuoso version TBD → Q-001 | PDK name/version and well structure TBD → Q-004 / Q-073 | Specific block / cellview not provided
- **Affected Modules**: 04_Layout_Optimization (03_isolation) / 05_Routing_System (01_basic) / 07_Physical_Verification / 09_PDK_And_Technology
- **Last Updated**: 2026-11-18
- **Revision Log**: 2026-11-18 · Backfilled new user evidence (DNW ring isolates substrate; adding SUBD to non-DNW devices passes LVS, mentor warned about soft connect); status 🔴→🟡; added §2.1 measured evidence, §4.4 difference between the two methods, §5 potential-difference criterion; root cause partially advanced but not closed, linked Q-079~Q-084<br>2026-11-17 · Initial draft · Logged three topics based on user description; decomposed ambiguity of the term "substrate"; all candidate explanations marked as unverified hypotheses (E4/E5) with no conclusions or remediation actions written

---

## 1. Symptom

Verbatim user description split into three observations (**objective record; no inference made on the user's behalf**):

1. **Substrate-related issue** (general reference, not elaborated).
2. **Floating substrate**: at some location, "the text displayed on it says VSS, yet it shows as connected to other lines" — i.e., an object labeled `VSS` appears in the tool as connected to another net.
3. **Sharing between substrates** (general reference, not elaborated).

> ⚠️ This case currently has **only verbal descriptions from the user** — no screenshots, property readouts, net highlight results, LVS/ERC reports, or netlist snippets.
> Therefore, "Confirmed Facts" in §2 stop at "the user observed this display"; **what kind of object the "text" is and which display source shows "connected to other lines" are both unconfirmed** (Q-069 / Q-070).
> This symptom alone is **insufficient to classify as a bug**: depending on the display source, the conclusion may be completely different (see §4).

### 1.1 Follow-up Addition (2026-11-18, User-Tested)

The user found workarounds but noted they "do not know the underlying principle":

- **Method A (DNW device)**: Adding a **DNW ring** in between isolates the substrate; prerequisite is that **the device is a DNW device**.
- **Method B (non-DNW device)**: Same issue occurs; the mentor said **SUBD** can be added to separate the substrate and **LVS will pass**, while also warning "**there might be an issue — soft connect**".
- The user does not understand what "soft connect" means.

> This follow-up is **new evidence**: progressing from "verbal symptom only" to "two explainable methods". However, **whether SUBD is actually safe and what specific failure mode the mentor is worried about remain unconfirmed** (Q-081 / Q-082).

---

## 2. Confirmed Facts

| # | Fact | Evidence | Level |
|---|---|---|---|
| F1 | User observed an object whose label/text is `VSS` | User verbal report | E1 |
| F2 | User observed that the object "shows as connected to other lines" in the tool | User verbal report | E1 |
| F3 | User is concerned with both "floating substrate" and "sharing between substrates" | User verbal report | E1 |
| F4 | The above symptoms involve a substrate / well / body-related object (exact object unspecified) | User verbal report | E1 |
| F5 | For a DNW device, adding a DNW ring isolates the substrate (verified effective by user) | User measurement/test | E1 |
| F6 | For a non-DNW device, adding SUBD allows LVS to pass | User test + mentor suggestion | E1 |
| F7 | Mentor warned that the SUBD approach "might have an issue — soft connect" | Relayed mentor verbal remark | E4 |

> The table above contains **all** reliable facts in this case so far. F1 / F2 are **display-level observations**, not confirmed electrical connectivity conclusions.
> Everything else (which object, which net, whether it is truly an error, and the root cause) remains to be verified.

---

## 3. Disambiguate the Term "Substrate" First (Skip This and Everything Downstream Goes Wrong)

In day-to-day speech, "substrate" in analog layout can refer to **at least six distinct physical/verification things** (plus verification mark layers), each with different isolation criteria, floating consequences, and sharing rules.
This section clarifies terminology only (general device physics, E3) and **does not duplicate existing definitions** — see [GLOSSARY §D](../GLOSSARY.md), [04-12 Nwell Potential Isolation](../04_Layout_Optimization/03_isolation/nwell_potential_isolation.md), and [04-13 DIFF at Different Potentials](../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md).

| Object Often Called "Substrate" | What It Actually Is | Scope | Can It Have an Independent Potential? |
|---|---|---|---|
| **p-substrate (bulk)** | The entire p-type silicon wafer body; in a single-well process, NMOS devices sit directly in it | **One continuous node across the entire die** | Usually no; tied to the lowest potential (VSS/GND) |
| **Pwell** | A locally formed p-type well in a twin-well / triple-well process where NMOS devices reside | Local island | Yes, though commonly tied to VSS |
| **Nwell** | The body of PMOS devices; a local island | Local island | Yes; see 04-12 |
| **Body / Bulk (4th MOS terminal)** | Electrical terminal of the silicon directly beneath the channel (NMOS→p-sub/Pwell, PMOS→Nwell) | Device-level terminal | Depends on the three items above |
| **Substrate Contact / Body Tie / Tap** | Low-resistance path connecting body/substrate to metal via heavily doped region + contact | Contact structure | Determines "which net it is tied to" |
| **Guard Ring** | Ring of contacts surrounding a device to collect carriers and provide a low-resistance return path | Contact structure | **Does NOT cut the well/substrate** (04-12 §7 Step 2) |
| **SUBD / PSUB2 (mark layer)** | An LVS rule **marker layer** that declares the enclosed region as a separate substrate node in the extracted netlist | **Verification layer only**; no physical structure | Changes LVS judgment only; **does NOT physically cut the silicon substrate** (see §4.4 / 04-15) |

Three criteria that must be separated upfront:

1. **Global p-sub sharing ≠ merging local Nwell islands**. In a single-well process, p-sub is inherently one continuous node across the die — that is a **process fact, not a design choice of "whether to merge"**. Only local islands such as Nwell/Pwell involve a merging decision (04-12 §4.2 / §4.4). Applying well-merging rules directly to p-sub is a category error.
2. **Floating substrate ≠ floating well**. A floating global p-sub, a floating individual Nwell, and an unconnected individual device body terminal are three different failures with different debug paths (04-12 §4.1 already covers "a well without a tap is floating").
3. **Geometry/text ≠ electrical connection**. A Label / Net Name is naming only and creates no connection; net membership is determined by geometry + the connectivity database ([05-12](../05_Routing_System/01_basic/connection_vs_naming.md) §4.1). Same layer ≠ same net (04-13 §4.5).

> Therefore, what the user calls "sharing between substrates" has at least four possible meanings that must be clarified first (Q-076):
> ① **Noise/latch-up management** arising from naturally shared p-sub; ② **Whether to merge** multiple Nwell/Pwell islands; ③ **Whether different power domains can share** the same body node; ④ Whether different potentials can share a continuous well/substrate.

---

## 4. Candidate Explanation Directions for the Three Topics (**All Unverified — Do Not Use as Basis for Action**)

> Discipline D3: Matching magnitude or surface appearance ≠ proven causality. Every item below is an E4/E5-level hypothesis; **none is confirmed**. Use them strictly to sequence verification.

### 4.1 On "Text Displays VSS but Connects to Another Line"

Confirm the display source first (Q-069 / Q-070) before discussing mechanisms. Possible candidates:

| # | Candidate Explanation | Corresponding Principle | Level |
|---|---|---|---|
| H1 | The label is **legacy / manual text**, while the shape actually connects to a different metal → mismatch between label text and net assignment | 05-12 §3 / §4.1: naming does not create connectivity | E5 |
| H2 | What is shown is a **flight line / Net Tracer highlight** (logical "should connect"), not a physical connection | 05-12 §4.5, [Fly Pin](../05_Routing_System/06_pin_access/fly_pin_placement.md) | E5 |
| H3 | **Connectivity is stale / not updated** (stale net assignment), or the label is not connectivity-driven | 05-12 §7 Step 1 | E5 |
| H4 | **Global vs. local naming / hierarchical port propagation** causing same name on different nets or different names on the same net (e.g., `!VSS` vs. `VSS`) | 05-12 §11, Q-077 | E5 |
| H5 | In the **LVS extracted netlist**, the body/bulk terminal is merged into another net (wrong tap connection, implant falling in wrong region) | 07-10 / 07-11 | E5 |
| H6 | **Overlapping multi-layer objects** at the same location; the visible text belongs to a different object | 05-12 §8, [LSW Display State](../01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md) | E5 |
| H7 | Visual artifact from display cache / unrefreshed canvas | Same criterion as 01-12 | E5 |

> **Do NOT**: Do not assert "it should be VSS" just because the text reads `VSS`, and do not assert "it is miswired" just because a highlight extends to another line.
> The only reliable criterion is the **extracted netlist / LVS net report**, never on-screen text (04-13 §4.5, 07-11 §"Source Netlist vs. Extracted Netlist").

### 4.2 On "Floating Substrate"

General principle (E3, valid across PDKs): If a body / substrate / well has **no low-resistance DC path to a defined potential**, its voltage floats according to leakage currents, junction capacitance, and neighboring coupling. Consequences include Vth shift via body effect, potential forward biasing of source/drain-to-substrate junctions with carrier injection, latch-up risk, and stronger substrate noise coupling (GLOSSARY §E).

Three distinctions to keep clear:

- **"Looks like no tap is drawn" ≠ "electrically floating"**: judge by whether the body terminal connects to the intended net in the extracted netlist, not visually.
- **"Has a tap" ≠ "connected to the right net"**: a tap in the wrong well/layer, an incomplete implant region, or metal routed to another net all assign the body to the wrong net.
- **ERC / LVS may report floating / unconnected body / soft connect — or may not report anything at all**, depending on the current deck and rule file (Discipline D1, Q-013 / Q-075).

### 4.3 On "Sharing Between Substrates"

General principle (E3):

- In a single-well process, p-sub is one continuous sheet across the die, so all NMOS bodies **share it by default** with an inherent substrate coupling path. Mitigation relies on dense/multi-point taps, guard rings, physical floorplan partitioning, separate power domains, and isolation islands — not "cutting p-sub".
- Two regions requiring **different body potentials** must use process-provided isolation structures (DNW / triple well / SOI, etc.) to separate electrically. Otherwise, placing taps of different nets on the same continuous p-sub shorts those nets through the low-resistance substrate path → LVS may report net merging/shorts.
- Regions at the same potential that can tolerate shared substrate impedance can share (saving area and contacts), at the cost of shared noise injection, ground bounce, and latch-up paths (isomorphic to 04-12 §4.4 "cost of merging", but at a **different level**: local well there vs. global substrate here).

> 🔶 **Do not extrapolate**: Whether this PDK is single-well / twin-well / triple-well, whether DNW is offered, whether independent body biasing is allowed, tap rules, and whether floating checks exist — all depend on the PDK and rule file (Q-004 / Q-061 / Q-073 / Q-075). This knowledge base records no rule values.

### 4.4 Fundamental Difference Between the Two "Substrate Isolation" Methods (Core of New Evidence)

The two methods tested by the user operate at **two different layers** and must not be conflated (see detailed physics in [04-15 Substrate Isolation and Soft Connect](../04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md)):

| Method | What It Changes | Is the Substrate Physically Cut? | Why LVS Passes | Risk |
|---|---|---|---|---|
| **DNW Ring** (DNW device) | Physical silicon structure: deep N-well + two reverse-biased PN junctions | **Yes**; reverse-biased depletion layers block carriers/current | Physically independent by construction; compliant connectivity | Requires PDK support, proper DNW reverse bias, area cost |
| **SUBD / PSUB2** (non-DNW device) | LVS rule judgment: mark layer declares the region as an independent node | **No**; the silicon p-sub remains continuous | Rule suppresses / resolves soft connect or stamping conflict | **If a real potential difference exists, leakage/latch-up/noise remain — and LVS will not catch them** |

> **This is the exact meaning of the mentor's warning "there might be an issue — soft connect"**: LVS passing with SUBD only proves "the tool accepted your declaration", not "there is no physical risk".
> Whether an issue actually exists depends on **whether a real potential difference exists between the two nodes during operation** (Q-081):
> - Identical potentials (e.g., AGND = DGND = 0V) → usually benign; the soft connect is explicitly declared and accepted;
> - Real potential difference (negative rail / noisy domain / different power domain) → leakage, latch-up, and substrate coupling risks persist while LVS stays silent.
> **Do not** conclude from this alone that SUBD is always harmful or always safe — verify the potential difference (Q-081) and the mentor's specific failure concern (Q-082) first.

---

## 5. Diagnostic Steps (**Read-Only; Do Not Modify Any Data**)

Following the "read-only first, capture evidence" principle from [CASE-001 §5 Step 0](CASE-001_mos_instance_grid.md):

| Step | Action | Purpose | Evidence to Capture |
|---|---|---|---|
| 0 | Reproduce the symptom and **record the display source**: screenshot / property window `net` field / which highlight or probe tool was used | Close Q-069 / Q-070 to avoid guessing downstream | Screenshot + tool/window name |
| 1 | **Identify the object**: select the shape and read its layer/purpose, cellview hierarchy, and type (label / pin / shape / instance) | Close Q-071 and determine which of the six "substrate" objects it is | Property readout |
| 2 | **Check connectivity**: update connectivity, re-highlight the net, and compare before vs. after | Rule out H3 / H7 | Before/after highlight results |
| 3 | **Inspect tap / body tie**: verify whether a contact exists, whether implants fully cover the target region, and which net the metal routes to | Locate floating or miswired conditions in §4.2 | Layer-display screenshot + net name |
| 4 | **Cross-check schematic / symbol bulk terminal**: which net is the body declared to connect to | Confirm design intent | Schematic / netlist |
| 5 | **Run LVS and ERC and inspect net reports**: look for floating / unconnected body / net merging / soft connect | The only reliable connectivity criterion | Report snippet (→ Q-075) |
| 6 | **Check PDK well structure**: single/twin/triple well, DNW availability, whether independent body bias is allowed | Determine which isolation methods in §4.3 are valid | PDK documentation section (→ Q-073) |
| 7 | Return to the four meanings in §3 and confirm which one the user means by "substrate sharing" (Q-076) | Avoid answering the wrong question | User confirmation |
| 8 | Only after all items above are confirmed, decide whether an actual bug exists; **stop here for this round** | — | Write conclusion back to this case |
| 9 | **Check potential difference between the two nodes** (across all operating modes): identical → SUBD declaration may be acceptable; non-zero difference → physical isolation required (DNW / triple well / double ring) | Key criterion for SUBD safety (→ Q-081 / Q-082) | Per-mode potential table + designer sign-off |

---

## 6. Root Cause

**Partially advanced, still not closed.** New evidence and confirmed takeaways from this round:

| Item | Status | Evidence |
|---|---|---|
| Original root cause of "text VSS connected to another line" | **Still unlocated** — reproduction evidence for the original symptom (Q-069 / Q-070) has not yet been collected | F1 / F2 are E1 verbal reports only |
| Existence of a requirement to "isolate substrate" | **Confirmed** — encountered by the user on both device types | F5 / F6 E1 |
| Why a DNW ring isolates the substrate | **Principle explained**: deep N-well + reverse-biased PN junctions provide physical isolation (E3) | 04-15 §4.1 |
| Why SUBD lets LVS pass | **Mechanism explained**: it is an LVS mark layer declaring the region as a separate node, not physical isolation (E4) | 04-15 §4.2 / §4.4 |
| Whether the mentor's "soft connect may be a problem" holds | **Conditional conclusion**: depends on whether a real potential difference exists between the two nodes (Q-081); difference → real risk, identical → usually benign | E3 + E4; unverified in this specific project |

Per discipline: E4 covers public-literature mechanisms and E5 covers unverified project-specific consequences; **do not** record "SUBD is definitely harmful" or "SUBD is definitely safe" as conclusions (Discipline D3). This case stays open until the mentor's specific concern (Q-082) and the potential difference (Q-081) are confirmed.

---

## 7. Remediation

**No remediation yet.** Explicitly forbidden at this stage:

- ❌ Editing / deleting / re-placing that `VSS` label or text
- ❌ Adding taps, changing metal routing, or modifying well/substrate shapes
- ❌ Batch-refreshing connectivity or batch-renaming nets
- ❌ Declaring "it is miswired" from screen display alone and editing the layout

Reason: The display source is unconfirmed and the connectivity criterion has not been obtained; any edit risks treating a display state as a data bug (05-12 §8, same lesson as 01-12).

**Additional discipline for the SUBD approach**: Neither accept it because "LVS passed" nor reject it solely because "soft connect exists". Obtain the full-mode potential table for both nodes (Q-081) and the mentor's specific failure mode concern (Q-082) first; when a real potential difference exists, a mark layer cannot substitute for physical isolation (04-15 §4.5).

---

## 8. Open / Pending Items

| Question | ID |
|---|---|
| What exact object type is the "text showing VSS" | Q-069 |
| Which display source shows "connected to other lines" | Q-070 |
| Which exact object "substrate" refers to | Q-071 |
| Whether a tap / body tie exists and which net it connects to | Q-072 |
| Well structure of this PDK and whether independent body bias is allowed | Q-073 |
| Whether connectivity is updated and whether labels participate in pin/port recognition | Q-074 |
| Whether LVS/ERC reports floating / net-merging errors and whether the deck includes that check | Q-075 |
| Which specific meaning "sharing between substrates" refers to | Q-076 |
| Global naming / hierarchical port propagation conventions | Q-077 |
| Whether the symptom reproduces reliably and whether verifiable evidence can be supplied | Q-078 |
| Whether this PDK provides SUBD/PSUB2, exact layer name, and LVS rule definition | Q-079 / Q-080 |
| Whether a real potential difference exists between the two nodes (incl. power-up / negative rail / power-down / ESD) | Q-081 |
| Which specific failure mode the mentor meant by "might have an issue" | Q-082 |
| Which soft-connect category and path LVS soft check reports | Q-083 |
| Project convention for nominal ground domains (AGND/DGND, etc.) | Q-084 |

---

## 9. Reusable Takeaways

1. **When a name does not match what is displayed, question the display source before questioning the circuit.** Label, net name, flight line, highlight, and extracted netlist are five different information sources; conflating them yields opposite conclusions.
2. **Judge whether a body / substrate is floating from the extracted netlist, not visually**; "having a tap" and "connected to the right net" are two separate things.
3. **Separate p-sub (global node) from Nwell/Pwell (local islands)** before discussing "sharing/merging". Isolation rules from one layer cannot be applied directly to the other.
4. Any conclusion about "floating/shared substrate" must be grounded in the PDK well structure and rule deck — never extrapolate across processes.
5. **"LVS passed" has two meanings**: physically independent (DNW), or declared independent by rule (SUBD). The latter provides no physical isolation — do not conflate them (04-15 §4.5).
6. **To judge whether SUBD is safe, check one thing first**: whether a real potential difference exists between the two nodes across all operating modes. Identical potentials are usually benign; any real difference requires physical isolation.

---

## 10. Related

- [CASES.md](../CASES.md) (Case Index) | [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md) Q-069 ~ Q-084 | [GLOSSARY.md](../GLOSSARY.md)
- [05-12 Electrical Connectivity / Physical Connection / Naming System](../05_Routing_System/01_basic/connection_vs_naming.md) (§4.1 Naming creates no connection)
- [04-12 Nwell Potential Isolation for MOS Capacitors](../04_Layout_Optimization/03_isolation/nwell_potential_isolation.md) (Floating and merging wells, §4.1 / §4.2 / §4.4)
- [04-13 DIFF at Different Potentials](../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md) (§4.5 Four criteria for geometry ≠ electrical)
- [04-15 Two Layers of Substrate Isolation and LVS Soft Connect](../04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md) (DNW / SUBD / soft connect principles; derived from this case)
- [07-10 Verification Check Categories & Error Types](../07_Physical_Verification/01_drc/verification_check_categories.md) | [07-11 Verification Artifacts & Common Confusions](../07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md)
- [CASE-001](CASE-001_mos_instance_grid.md) (Read-only diagnostic chain) | [CASE-002](CASE-002_gate_single_side_extension.md) (E5 cannot justify remediation)
