# INDEX · Knowledge Index

> This table is the master entry point to the knowledge base. For general definitions of the `Status` column, see [README §6 Status Marker System](README.md#6-status-marker-system);
> Chapters 11 and 12 use their own module-local status definitions (project in progress / backlog not started, etc.)—do not confuse the two.
> Links are relative paths; unwritten entries do not carry links. Each module's `README.md` entry point is listed under "Module Overview" beneath its chapter heading.

---

## 0. Global Files

| File | Purpose |
|---|---|
| [README.md](README.md) | Project positioning, conventions, and usage guide |
| [ROADMAP.md](ROADMAP.md) | L0→L5 competency growth roadmap |
| [GLOSSARY.md](GLOSSARY.md) | Chinese–English terminology glossary |
| [CASES.md](CASES.md) | Engineering case index |
| [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md) | Master list of open questions |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Writing and Git guidelines |
| [docs/KNOWLEDGE_TEMPLATE.md](docs/KNOWLEDGE_TEMPLATE.md) | 12-field knowledge entry template |
| [NIGHTLY_REPORT.md](NIGHTLY_REPORT.md) | Nightly autonomous maintenance execution log (excluded from knowledge entry numbering) |

---

## 01_Virtuoso_Operations · Operations System

> Module Overview: [01 · Virtuoso Operations](01_Virtuoso_Operations/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 01-01 | **Master table of shortcuts & interactive explorer** | `01_shortcuts_mouse` | 🟢 verified → [bk_full_reference.md](01_Virtuoso_Operations/01_shortcuts_mouse/bk_full_reference.md) |
| 01-02 | Selection mechanics: point / box / hierarchy selection / selection filters | `02_selection_edit` | ⬜ todo (pain point see [T-001](12_Learning_Backlog/items/T-001_batch_select_and_chop.md)) |
| 01-03 | **Differences and misuse of Move / Stretch / Partial Select** | `02_selection_edit` | 🟢 verified → [move_stretch_partial.md](01_Virtuoso_Operations/02_selection_edit/move_stretch_partial.md) |
| 01-03b | **`chop` command: rectangle / line / polygon modes & pitfalls** | `02_selection_edit` | 🟢 verified (closes Q-040) → [chop_line_mode_official.md](01_Virtuoso_Operations/02_selection_edit/chop_line_mode_official.md) |
| 01-04 | Window and view management, zoom hierarchy, multi-layer editing | `03_window_management` | ⬜ todo |
| 01-05 | Library / Cell / View three-tier structure and naming | `04_library_cell_view` | ⬜ todo |
| 01-06 | PCell / CDF / Instance Transform (R0-R270 / MX / MY) | `05_pcell_cdf_instance` | ⬜ todo |
| 01-06b | **Layout XL Synchronous Clones** | `05_pcell_cdf_instance` | 🟢 verified → [synchronous_clones_xl.md](01_Virtuoso_Operations/05_pcell_cdf_instance/synchronous_clones_xl.md) |
| 01-07 | **Save / Check & Save / Refresh / Close Data** | `06_data_save_lock` | 🟢 verified → [cdslck_and_save_safety.md](01_Virtuoso_Operations/06_data_save_lock/cdslck_and_save_safety.md) |
| 01-08 | **`File → Close Data → All` and residual data risks** | `06_data_save_lock` | 🟢 verified → Same file |
| 01-09 | **`.cdslck` lock mechanism, multi-user access, stale lock handling** | `06_data_save_lock` | 🟢 verified → Same file |
| 01-10 | **Coordinate System: Origin / DBU / Snap Grid / Manufacturing Grid** | `07_grid_and_coordinates` | 🟡 draft → [grid_fundamentals.md](01_Virtuoso_Operations/07_grid_and_coordinates/grid_fundamentals.md) |
| 01-11 | Off-Grid checking and coordinate alignment methods | `07_grid_and_coordinates` | 🟡 draft → Same file §7 |
| 01-12 | **LSW Layer List: Shift + Left-Click and Boundaries Between Layer Display / Mapping / Definition** | `01_shortcuts_mouse` | 🟡 draft (Shift semantics not reproduced → Q-059) → [lsw_layer_panel_shift_click.md](01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md) |
| 01-13 | **Mark Net Highlighting and Via Layers** (M4 fails to light up / via-adding rules / shape propagation) | `08_connectivity_display` | 🟡 draft (exact meaning of "adding a via" and root cause in this project unconfirmed → Q-085~Q-089) → [mark_net_via_layers.md](01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md) |
| 01-14 | **VLS L Official FAQ & DRD Editing Essentials** | `01_shortcuts_mouse` | 🟢 verified → [vls_l_faq_and_drd_tips.md](01_Virtuoso_Operations/01_shortcuts_mouse/vls_l_faq_and_drd_tips.md) |
| 01-15 | **Virtuoso Schematic Editor (VSE) Productivity Shortcuts** | `01_shortcuts_mouse` | 🟢 verified → [schematic_productivity_shortcuts.md](01_Virtuoso_Operations/01_shortcuts_mouse/schematic_productivity_shortcuts.md) |

---

## 02_Project_And_Version_Management · Project and Version Management

> Module Overview: [02 · Project and Version Management](02_Project_And_Version_Management/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 02-01 | Library planning: BASE / WORK / TEST / RELEASE four-tier split | `01_library_structure` | ⬜ todo |
| 02-02 | Backup and restore strategies (full library / single cell / incremental) | `02_backup_restore` | ⬜ todo |
| 02-03 | Version naming conventions and evolution rules | `03_version_naming` | ⬜ todo |
| 02-04 | Hierarchy dependency check (cell reference tree, missing views) | `04_dependency_check` | ⬜ todo |
| 02-05 | PDK / technology library dependency verification | `04_dependency_check` | ⬜ todo |
| 02-06 | Delivery checklist (GDS / netlist / reports / version consistency) | `05_delivery_checklist` | ⬜ todo |

---

## 03_Linux_Workflow · Linux Productivity Workflow

> Module Overview: [03 · Linux Workflow](03_Linux_Workflow/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 03-01 | Directory and file management (`find` / `du` / `ln` / `rsync`) | `01_file_ops` | ⬜ todo |
| 03-02 | Permissions: `chmod` / `chown` / `umask` and team collaboration conflicts | `02_permissions` | ⬜ todo |
| 03-03 | ACL (`setfacl` / `getfacl`) usage in shared libraries | `02_permissions` | ⬜ todo |
| 03-04 | `cds.lib` structure and common errors | `03_cds_lib` | ⬜ todo |
| 03-05 | Path resolution: `cds_root` / PDK paths / actual library locations | `03_cds_lib` | ⬜ todo |
| 03-06 | Process inspection and hung process handling (`ps` / `top` / `kill`) | `04_process_logs` | ⬜ todo |
| 03-07 | Log and error troubleshooting (Virtuoso log / Calibre transcript) | `04_process_logs` | ⬜ todo |
| 03-08 | **Common command quick reference** | `01_file_ops` | 🟢 verified → [linux_ic_daily_cheatsheet.md](03_Linux_Workflow/01_file_ops/linux_ic_daily_cheatsheet.md) |

---

## 04_Layout_Optimization · Layout Optimization

> Module Overview: [04 · Layout Optimization](04_Layout_Optimization/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 04-01 | MOS layout: source/drain sharing, AABB, multi-finger, W/L vs. finger conversion | `01_devices` | ⬜ todo |
| 04-02 | BJT / resistor / capacitor layout essentials and common structures | `01_devices` | ⬜ todo |
| 04-03 | Trade-offs among Finger / Multiplier / Dummy | `01_devices` | ⬜ todo |
| 04-04 | **Common Centroid** | `02_matching` | 🟢 verified → [common_centroid_and_interdigitation.md](04_Layout_Optimization/02_matching/common_centroid_and_interdigitation.md) |
| 04-05 | **Interdigitation** | `02_matching` | 🟢 verified → Same file |
| 04-06 | **Differential pair matching (including routing symmetry)** | `02_matching` | 🟢 verified → [differential_pair_and_current_mirror.md](04_Layout_Optimization/02_matching/differential_pair_and_current_mirror.md) |
| 04-07 | **Current mirror matching** | `02_matching` | 🟢 verified → Same file |
| 04-08 | Guard Ring / Well Tap / Deep N-well isolation | `03_isolation` | ⬜ todo |
| 04-08b | **Fluid Guard Ring (FGR) Official FAQ** | `03_isolation` | 🟢 verified → [fluid_guard_ring_faq.md](04_Layout_Optimization/03_isolation/fluid_guard_ring_faq.md) |
| 04-09 | Device isolation and noise partitioning (analog / digital / RF) | `03_isolation` | ⬜ todo |
| 04-10 | Parasitic control: routing length, layer selection, shielding | `04_parasitics` | ⬜ todo |
| 04-11 | Block layout and TOP Floorplan | `05_floorplan` | ⬜ todo |
| 04-12 | **MOS Capacitor Nwell Potential Isolation** (Nwells at different potentials must not merge) | `03_isolation` | 🟡 draft → [nwell_potential_isolation.md](04_Layout_Optimization/03_isolation/nwell_potential_isolation.md) |
| 04-13 | **DIFF Regions at Different Potentials** (conceptual boundaries of DIFF/OD/Active, Implant, Well, STI) | `03_isolation` | 🟡 draft → [diffusion_potential_isolation.md](04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md) |
| 04-14 | **Resistor Segment and Connection** (series/parallel equivalence, dummy tie-offs) | `01_devices` | 🟡 draft (PCell semantics untested → Q-060) → [resistor_segment_connection.md](04_Layout_Optimization/01_devices/resistor_segment_connection.md) |
| 04-15 | **Two Levels of Substrate Isolation and LVS Soft Connect** (DNW ring / SUBD·PSUB2 / Soft Connect) | `03_isolation` | 🟡 draft (PDK layer names and rules unverified → Q-079 / Q-080) → [substrate_isolation_soft_connect.md](04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md) |

---

## 05_Routing_System · Routing System

> Module Overview: [05 · Routing System](05_Routing_System/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 05-01 | Single net / bus / bus expansion | `01_basic` | ⬜ todo |
| 05-02 | **Differential routing: equal length, equal spacing, symmetry** | `02_differential` | 🟢 verified → [differential_and_shield_routing.md](05_Routing_System/02_differential/differential_and_shield_routing.md) |
| 05-03 | **Clock and bias routing (shielding, avoiding noisy regions)** | `02_differential` | 🟢 verified → Same file |
| 05-04 | Fundamental principles of power and ground routing | `04_power_ground` | ⬜ todo |
| 05-05 | VIA selection, stacking, arrays, and rule constraints | `05_via` | ⬜ todo |
| 05-06 | Cross-layer routing and layer-switching strategies | `05_via` | ⬜ todo |
| 05-07 | Pin Access and pin exit direction planning | `06_pin_access` | ⬜ todo |
| 05-08 | Congestion identification and resolution | `06_pin_access` | ⬜ todo |
| 05-09 | Estimation and control of routing parasitic R/C | `01_basic` | ⬜ todo |
| 05-10 | TOP-level routing and inter-block interfaces | `07_top_routing` | ⬜ todo |
| 05-11 | **Fly Pin Auto-Placement** (Pin Placement / `_vfpPlacePin` / flight line) | `06_pin_access` | 🟡 draft → [fly_pin_placement.md](05_Routing_System/06_pin_access/fly_pin_placement.md) |
| 05-12 | **Electrical Connectivity / Physical Connectivity / Naming System** (Net / Pin / Label / Terminal / Layer / Hierarchy) | `01_basic` | 🟡 draft → [connection_vs_naming.md](05_Routing_System/01_basic/connection_vs_naming.md) |

---

## 06_Power_And_High_Current · Power and High Current

> Module Overview: [06 · Power and High Current Design](06_Power_And_High_Current/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 06-01 | Power Distribution topologies (ring / mesh / tree) | `01_power_distribution` | ⬜ todo |
| 06-02 | **IR Drop sources, estimation, and layout countermeasures** | `03_electromigration` | 🟢 verified → [ir_drop_em_via_array.md](06_Power_And_High_Current/03_electromigration/ir_drop_em_via_array.md) |
| 06-03 | **Electromigration principles and layout constraints** | `03_electromigration` | 🟢 verified → Same file |
| 06-04 | **Current Density calculation and metal width selection** | `03_electromigration` | 🟢 verified → Same file |
| 06-05 | **VIA Array design and current sharing** | `03_electromigration` | 🟢 verified → Same file |
| 06-06 | Current Crowding and corner/contact layout | `05_current_crowding` | ⬜ todo |
| 06-07 | Metal layer selection and stack-up planning | `01_power_distribution` | ⬜ todo |

---

## 07_Physical_Verification · Physical Verification

> Module Overview: [07 · Physical Verification](07_Physical_Verification/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 07-01 | DRC flow and result triage (must-fix / waivable / false positive) | `01_drc` | ⬜ todo |
| 07-02 | LVS flow, netlist generation, and Device Filtering | `02_lvs` | ⬜ todo |
| 07-03 | ERC / Antenna checks | `03_erc_antenna` | ⬜ todo |
| 07-04 | PEX extraction and post-layout simulation handoff | `04_pex` | ⬜ todo |
| 07-05 | Density Fill / Dummy Fill | `05_density_fill` | ⬜ todo |
| 07-06 | Calibre Runset and Rule Deck structure | `06_calibre_runset` | ⬜ todo |
| 07-07 | RVE result analysis and localization techniques | `07_rve` | ⬜ todo |
| 07-08 | Verification data management and Signoff criteria | `08_signoff` | ⬜ todo |
| 07-09 | EM / IR signoff | `08_signoff` | ⬜ todo |
| 07-10 | **Landscape of Physical Verification Checks and Error Types** (DRC rule families / LVS error families / other checks) | `01_drc` | 🟡 draft → [verification_check_categories.md](07_Physical_Verification/01_drc/verification_check_categories.md) |
| 07-11 | **Verification Artifacts and Eight Easily Confused Concepts** (Runset / Rule Deck / Netlist / Device Filtering / Pass boundary) | `06_calibre_runset` | 🟡 draft → [verification_artifacts_and_confusions.md](07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md) |

---

## 08_SKILL_And_AI_Automation · Scripting and Automation

> Module Overview: [08 · SKILL and AI Automation](08_SKILL_And_AI_Automation/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 08-01 | **SKILL IDE Quick Start & Pitfalls** | `01_basics` | 🟢 verified → [skill_ide_and_core_apis.md](08_SKILL_And_AI_Automation/01_basics/skill_ide_and_core_apis.md) |
| 08-02 | **Verified Core APIs & Layout Object Access** | `01_basics` | 🟢 verified → Same file |
| 08-03 | Common scripts: batch property edit, batch alignment check, coordinate export | `02_scripts` | ⬜ todo |
| 08-04 | Risk control for batch operations (dry-run before execution) | `03_batch_ops` | ⬜ todo |
| 08-05 | Parameterized design and PCell customization | `03_batch_ops` | ⬜ todo |
| 08-06 | Automated check scripts (off-grid / floating / density) | `04_auto_check` | ⬜ todo |
| 08-07 | Error diagnostics and log output | `04_auto_check` | ⬜ todo |
| 08-08 | Workflow and verification accountability for AI-assisted script development | `05_ai_assisted` | ⬜ todo |

---

## 09_PDK_And_Technology · PDK and Technology

> Module Overview: [09 · PDK and Technology](09_PDK_And_Technology/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 09-01 | PDK directory structure and key files | `01_pdk_structure` | ⬜ todo |
| 09-02 | Layer / Purpose naming scheme | `02_layer_purpose` | ⬜ todo |
| 09-03 | **Techfile Essentials & `markNetOptions` Precedence** | `03_techfile` | 🟡 draft → [techfile_and_marknet_config.md](09_PDK_And_Technology/03_techfile/techfile_and_marknet_config.md) |
| 09-04 | PCell and CDF parameter system | `04_pcell_cdf` | ⬜ todo |
| 09-05 | Organization of process design rules | `05_rules` | ⬜ todo |
| 09-06 | Difference checklist across PDKs (180nm vs. two-layer aluminum) | `06_porting` | ⬜ todo |
| 09-07 | Cross-process porting checklist | `06_porting` | ⬜ todo |

---

## 10_AI_Knowledge_Assistant · AI Knowledge Assistant

> Module Overview: [10 · AI Knowledge Assistant](10_AI_Knowledge_Assistant/README.md)

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 10-01 | **Cadence IC618 Official Manuals: Four Reading Tracks** | `01_doc_management` | 🟢 verified → [cadence_doc_roadmap.md](10_AI_Knowledge_Assistant/01_doc_management/cadence_doc_roadmap.md) |
| 10-02 | Knowledge retrieval strategies (keyword / semantic / hybrid) | `02_retrieval` | ⬜ todo |
| 10-03 | Terminology base construction | `03_termbase` | ⬜ todo |
| 10-04 | Issue case library structure | `04_case_library` | ⬜ todo |
| 10-05 | SKILL code library | `05_skill_library` | ⬜ todo |
| 10-06 | DRC / LVS error case library | `06_drc_lvs_cases` | ⬜ todo |
| 10-07 | Process rule index (turning a rule deck into a lookup table) | `06_drc_lvs_cases` | ⬜ todo |

---

## 11_Project_Logs · Project Field Logs

| # | Entry | Content | Status |
|---|---|---|---|
| 11-00 | [Module Overview](11_Project_Logs/README.md) | Roles of the three record types and logging discipline | ✅ |
| 11-01 | [Project Card / Log / Retrospective Template](11_Project_Logs/_TEMPLATE/PROJECT.md) | Copy and use | ✅ |
| 11-02 | [PROJ-001 · 180nm Analog Block](11_Project_Logs/PROJ-001_180nm_analog/PROJECT.md) | Current project, in progress | 🟡 |

---

## 12_Learning_Backlog · Learning Backlog

| # | Entry | Pain Point | Priority | Status |
|---|---|---|---|---|
| 12-00 | [Module Overview](12_Learning_Backlog/README.md) | Difference from `OPEN_QUESTIONS` and closure criteria | — | ✅ |
| 12-01 | [T-001 Batch select and chop multiple objects](12_Learning_Backlog/items/T-001_batch_select_and_chop.md) | Shift-clicking one by one; cutting 10 wires takes 20 clicks | High | 🟡 Trying |
| 12-02 | [T-002 How to use Shift+S / Search](12_Learning_Backlog/items/T-002_search_binding.md) | Pressing it does nothing; unsure what can be searched | High | 🔴 Not started |
| 12-03 | T-003 Selection filter (select only a specific layer) | Box select accidentally grabs adjacent layers | Medium | 🔴 Not started |
| 12-04 | T-004 Exact coordinate entry and relative move | Dragging by mouse always misses by a bit | Medium | 🔴 Not started |
| 12-05 | T-005 Hierarchical editing (descend / return sub-cells) | Constantly opening and closing windows to edit sub-blocks | Medium | 🔴 Not started |
| 12-06 | T-006 Batch property editing | Pressing `q` on every single wire to edit | Medium | 🔴 Not started |
| 12-07 | T-007 Ruler management | Pile of rulers, cannot tell which is which | Low | 🔴 Not started |

---

## 13_TOP_Integration · Chip-Level Integration

> Covers everything "outside the blocks, inside the chip": die boundary, pad, ESD, seal ring, package interface, TOP power domains.
> **This module provides only frameworks and criteria, not numerical values**—all widths and spacings depend on the PDK and package (see OPEN_QUESTIONS §7).

| # | Entry | Subdirectory | Status |
|---|---|---|---|
| 13-00 | [Module Overview and Entry Plan](13_TOP_Integration/README.md) | — | ✅ |
| 13-01 | [**Chip Space Hierarchy and Boundary Order**](13_TOP_Integration/01_die_boundary/space_hierarchy.md) (Die Boundary / Seal Ring / PAD Ring / Scribe Lane) | `01_die_boundary` | 🟡 draft |
| 13-02 | PAD Placement and PAD Ring planning | `02_pad_placement` | ⬜ todo (Q-050 / Q-054) |
| 13-03 | ESD protection structures and layout constraints | `03_esd` | ⬜ todo (Q-051) |
| 13-04 | Seal Ring | `04_seal_ring` | ⬜ todo (Q-052) |
| 13-05 | Scribe Lane | `05_scribe_lane` | ⬜ todo (Q-053) |
| 13-06 | Package / Bonding Interface | `06_package_bonding` | ⬜ todo (Q-054) |
| 13-07 | TOP power domains and ground networks | `07_power_domain` | ⬜ todo (Q-055) |
| 13-08 | TOP Signoff | `08_top_signoff` | ⬜ todo (Q-056) |
| 13-09 | Inter-block interface definition (pin location / layer / width / shielding) | `07_power_domain` | ⬜ todo |

---

## Appendix: Cases

| ID | Title | Status |
|---|---|---|
| [CASE-001](cases/CASE-001_mos_instance_grid.md) | MOS Instance Coordinates and Grid (some instances off the 0.005μm grid) | 🟡 Analyzing |
| [CASE-002](cases/CASE-002_gate_single_side_extension.md) | MOS PCell Gate Single-Side 0.001μm Extension | 🟡 Analyzing |
| [CASE-003](cases/CASE-003_substrate_floating_and_shared.md) | Floating and Shared Substrate: Label Shows VSS but Connects to Another Net | 🟡 Analyzing |
