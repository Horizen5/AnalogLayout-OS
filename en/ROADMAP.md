# ROADMAP · Competency Growth Roadmap

> This roadmap is not a syllabus — it is a **checklist of acceptance criteria**. Each level states what you must complete independently before moving to the next.
> Corresponding knowledge-base modules are shown in parentheses.

---

## L0 · Environment & Artifacts Awareness (1–2 Weeks)

**Goal**: Understand what you manipulate every day, where data lives, and why files get locked.

**Acceptance Criteria**
- [ ] Explain the relationship between Library / Cell / View; independently create a new library and attach the PDK properly
- [ ] Explain what causes `.cdslck` files and safely resolve stale locks (01-09)
- [ ] Read `cds.lib` and locate the actual disk path of any library (03-04 / 03-05)
- [ ] Distinguish DBU, Snap Grid, and Manufacturing Grid (01-10)
- [ ] Know when `File → Close Data → All` must be used (01-08)

**Common Blockers**: Missing write permissions on libraries, misconfigured library paths, lock conflicts from multiple open sessions.

---

## L1 · Single Devices & Fundamental Layout (2–4 Weeks)

**Goal**: Independently draw single devices matching the schematic with valid geometry.

**Acceptance Criteria**
- [ ] Properly instantiate MOS / resistor / capacitor / BJT devices and expand them by `finger` and `multiplier` (04-01/02)
- [ ] Understand how PCell parameters map to final geometry and read out true instance coordinates and `bBox` (01-06)
- [ ] Draw Guard Rings, add Well Taps, and explain their distinct roles (04-08)
- [ ] Achieve zero DRC violations (first clean run) and interpret which layer each error references (07-01)
- [ ] Recognize that "DRC pass" and "geometrically compliant" are not identical (01-10)

**Common Blockers**: Misunderstanding PCell parameters, misjudging asymmetric extensions, inconsistent grid settings.

---

## L2 · Matching & Block-Level Floorplanning (1–2 Months)

**Goal**: Independently complete layout for a Current Mirror, differential pair, or simple OTA and justify every layout decision.

**Acceptance Criteria**
- [ ] Build common-centroid and interdigitated arrays, explaining which gradient order each cancels (04-04/05)
- [ ] Route differential pairs symmetrically (length, layers, via count) without degrading post-layout matching (05-02)
- [ ] Complete current-mirror matching and explain area vs. matching trade-offs of shared S/D abutment (04-07)
- [ ] Draft a block floorplan indicating signal flow and power distribution direction (04-11)
- [ ] Trace pre- vs. post-layout simulation deltas back to specific parasitic nodes (07-04)

**Common Blockers**: Devices placed symmetrically but routed asymmetrically; misplaced dummies; guard rings breaking matching uniformity.

---

## L3 · Full Block Delivery (2–4 Months)

**Goal**: Take a complete block (e.g., Charge Pump, Bandgap, Divider) independently from schematic to signoff.

**Acceptance Criteria**
- [ ] 1:1 pin correspondence between layout and schematic; LVS clean with no false device matches (07-02)
- [ ] Handle ERC / Antenna violations and know when layout edits are mandatory (07-03)
- [ ] Pass PEX post-layout simulation and produce a parasitic budget table (07-04)
- [ ] Power network meets IR Drop and EM constraints (06-01~06-04)
- [ ] Complete deliverable package: GDS, netlist, DRC/LVS reports, revision history (02-06)

**Common Blockers**: LVS device filtering masking real bugs; density shortfalls; repeated top-level pin-position churn.

---

## L4 · TOP Integration & Cross-Block Coordination (4–6 Months)

**Goal**: Lead TOP-level integration, coordinating interfaces, power domains, and noise across multiple blocks.

**Acceptance Criteria**
- [ ] Explain the nesting order and area deduction between die / seal ring / pad ring / core (13-01)
- [ ] Plan TOP floorplan: analog/digital partitioning, power domains, and pad placement (04-11 / 13-02 / 13-07)
- [ ] Read package bond diagrams and drive pad locations from pinout rather than circuit convenience (13-06)
- [ ] Know ESD discharge-path requirements for every I/O and verify protection-device layout feasibility (13-03)
- [ ] Define inter-block interface specs (pin location, layer, width, shielding) (13-09)
- [ ] Handle cross-block substrate noise and ground bounce (04-09 / 13-07)
- [ ] Drive a complete signoff run and output a TOP signoff checklist (07-08 / 13-08)
- [ ] Write/use scripts for batch verification (off-grid, floating nodes, density) (08-04/06)

---

## L5 · Cross-PDK Adaptation & Engineering Maturity (6+ Months)

**Goal**: Transition smoothly to new process nodes and abstract experience into reusable methodologies.

**Acceptance Criteria**
- [ ] Bring up the minimal flow (device → DRC → LVS) on a new PDK within 2 weeks (09-06/07)
- [ ] Build a key-difference matrix comparing two technologies (metal stack, grids, strictest rules) (09-06)
- [ ] Maintain personal libraries of check scripts and debug cases (10-04/06)
- [ ] Mentor L1–L2 engineers and distill verbal know-how into structured knowledge entries

---

## Current Position

> Recorded: 2026-11 (update as progress evolves)

- Current stage: **Transitioning from L1 → L2**
- Established: Basic Virtuoso operations, device instantiation, simple DRC clean runs
- Primary gaps: Systematic matching structures, routing conventions, independent LVS/PEX closure
- Focus this quarter: Complete Module 04 (matching) + Module 07 (verification), and close CASE-001/002

---

## Mapping to Knowledge-Base Modules

| Stage | Primary Modules |
|---|---|
| L0 | 01, 03 |
| L1 | 01, 04 (devices), 07 (DRC) |
| L2 | 04, 05 |
| L3 | 05, 06, 07 |
| L4 | 04 (floorplan), 06, 08, 13 (TOP integration) |
| L5 | 09, 10 |
| All Stages | 11 (documenting process), 12 (closing competency gaps) |
