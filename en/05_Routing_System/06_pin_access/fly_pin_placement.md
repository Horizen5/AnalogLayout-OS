# Fly Pin Auto Placement (Pin Placement / `_vfpPlacePin`)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Version | IC6.1.8 (Virtuoso Layout Suite XL / L, manual dated 2018-10) 🔷; options marked ICADVM18.1 are available only in that release → Q-001 |
| Applicable PDK | Mechanism is PDK-independent; pin layer, size, and spacing rules 🔶 depend on the PDK → Q-004 |
| Evidence Source | Official `Virtuoso Custom Digital Placer User Guide` (IC6.1.8, 2018-10) §Pin Planning, pp.41–51; `Virtuoso Layout Suite XL User Guide` §Flight Lines, §Place As In Schematic (p.472); `_vfpPlacePin` verified in project CIW, full-text search of official `Virtuoso Layout Suite SKILL Reference` (2442 pages) found **no such symbol** |
| Evidence Level | E3 (menu paths / form fields / boundary prerequisites, all backed by manual text); E4 (`_vfpPlacePin` entry point, run personally but not independently reproduced in this repo); E5 (cross-version behavior inference) |
| Verification Date | 2026-11-17 (documentation check only; form actions not individually reproduced in this repo's environment) |
| Related Cases | — |
| Revision History | 2026-11-17 · Added public community notes in Step 1 (E4, direction-check only) and post-placement Pin position/Net Name checks in Step 8<br>2026-11-17 · Initial draft · Built from IC6.1.8 manuals; all unverified items logged as Q-058 |

## 1. Name

Fly Pin Auto Placement (Pin Placement / Flying Pins)

## 2. English Name and Abbreviations

Pin Placement (Pin Planner); the line connecting an unconnected pin and its terminal is called a **Flight Line** in Cadence documentation

## 3. Definition

A **fly pin is the state where a pin figure already exists, but no real geometric connection has been drawn to its target terminal yet**—only a flight line is visible on screen.

The form opened by `Place – Pin Placement` is used to **place existing pins**: along a boundary edge, in sequence, at fixed coordinates, or directly onto lower-level instance terminals. It does not "invent" new pins from the schematic.

> Terminology note: `fly pin` is informal engineering slang; the formal Cadence concepts are **pin (figure) + flight line (unconnected indicator)**. This note clarifies whenever both terms appear.

## 4. How It Works

Three things must be kept distinct, otherwise you will mistakenly assume something is already connected:

| Layer | What It Is | Determined By | How It Appears on Screen |
|---|---|---|---|
| **Connectivity** | Logical association of pin to net and net to instance terminal | Generated/updated from schematic | Flight line present = logically same net, physically open |
| **Pin figure** | Real geometry: shape + label on a layer/purpose | Pin Placement positioning + manual / Create Pin | Visible; subject to DRC / extraction |
| **Physical metal connection** | Metal/via joining pin and terminal | Routing | Flight line **disappears** only when physically connected |

Key mechanism: **Flight lines are driven by connectivity, not geometry.** Therefore, seeing a pin placed with its flight line still visible is **normal and expected**—it specifically means metal has not been drawn yet.

Two hard constraints from the manual:

- Flight lines are visible in **VLS XL and VLS GXL** (`Layout Suite L User Guide` p.657 note); pure L lacks this connectivity display.
- Before placement, a pin's layer / width / height are taken from **net property (net PRO) constraints**; entering a value smaller than the net PRO `minWidth` causes it to **revert to the previous value** without applying.

## 5. Why It Is Needed

- Manually drawing and aligning pins to the boundary for dozens or hundreds of pins is slow and prone to misalignment, wrong layers, and typos.
- Auto placement turns "which edge, what order, what spacing" into **constraints** applied in batch with one Apply and repeatable on future re-place runs.
- For block-level design, pin locations are inputs to upper-level routing. Wrong locations only surface with high rework cost during TOP integration.

**Consequence of skipping it**: Pins stay scattered near devices (PAS drops unbound pins below the boundary), upper levels cannot route cleanly from the boundary, and everything ends up moved by hand.

## 6. Applicable Scenarios

**When to use**

- Block / soft block already has a P&R boundary and pins need alignment to its edges
- A group of pins needs ordering (`order`) or fixed spacing (`spacing`)
- Placing pins directly onto **lower-level instance terminals** (same layer, floating, fly-pin state)
- Batch placement based on relative schematic / symbol positions (`Place As In` → Schematic / Symbol)

**When not to use / alternatives**

- No corresponding terminal exists in the schematic → the pin will never appear in the form; see §8 item 1
- Trying to actually **wire** two endpoints together → that is routing (making the flight line disappear), not Pin Placement
- Pure L environment without connectivity → no pin table available

## 7. Practical Virtuoso / Calibre Workflow

### Step 0 · Prerequisites (All Mandatory)

| Condition | How to Satisfy | Consequence If Missing |
|---|---|---|
| Layout bound to schematic (XL/GXL session) | Open via schematic `Launch – Layout XL`, or bind inside layout | No pin table, no flight lines |
| **Place and route boundary exists** | `Connectivity – Generate – All From Source` (method specified in manual) | Pin planner unusable: no boundary to align to, Edge list meaningless |
| Pin exists in connectivity | Update connectivity / re-Generate first | Pin missing from table, cannot be placed |

> Manual quote: *"You can use the pin planner functionality only if there is a place and route boundary available in the layout view. To generate a place and route boundary, use the `Connectivity – Generate – All From Source` command."*

### Step 1 · Open the Form (Two Entry Points)

**Entry A (Menu)**: Layout window menu `Place – Pin Placement`.

**Entry B (CIW Command Line)**: Type in the CIW:

```skill
_vfpPlacePin()
```

Press Enter to open the same form (tested in this project).

⚠ **Important boundaries for this function to prevent misuse**:

1. Leading underscore = Cadence **internal function**; full-text search of `Virtuoso Layout Suite SKILL Reference` (2442 pages) **does not list it**. Therefore, **this repo does not record its argument list and advises against passing arguments**—signatures are undocumented contracts that can change across ISRs.
2. Internal functions carry no compatibility guarantee and may disappear or be renamed on upgrades.
3. **Treat the menu-opened form as the source of truth for all fields and behavior**; the function is just a shortcut to avoid two menu clicks. For scripting, consult the manual section `Setting Pin Placement Constraints using SKILL Functions` (public API) instead of guessing internal functions.

### Step 1 Addendum · Public Community Notes (E4, Verification Leads Only)

Community posts retrieved on 2026-11-17 describing "fly pins" broadly match the prerequisites above and can serve as **reproduction leads**, but are graded **E4** (not official Cadence documentation):

| Community Claim | Relation to This Note | Repo Handling |
|---|---|---|
| Layout must be in **XL mode** and enclosed by a **P&R Boundary** (lower level also needs a boundary when involved) | Consistent with Step 0 | Mutually supportive; verify in local environment |
| **Pins to be flown must already be generated and present in layout** | Consistent with §7 Step 7 ("does not invent pins") | Mutually supportive |
| **Target routing wire must carry the corresponding pin's net name, otherwise fly pin fails** | Not previously recorded here | ⚠️ Marked unverified; suggests **net name match may be a prerequisite**, see Step 8 |
| Flown **pin and label automatically match the target layer**, and pin size matches target wire width | Directionally consistent with §7 Step 6 ("re-layered and re-sized") | ⚠️ Exact behavior pending verification |
| "Current level" = **Display Level 0**, "next lower level" = **Display Level 1** | Clarifies "level" wording in §7 Step 6 | ⚠️ Terminology to be verified locally |
| Lower-level fly pin requires block **cell type set to softMacro** and checking Soft Blocks under Objects | Not previously recorded here | ⚠️ Pending verification; check manual before changing cell type |

> ⚠️ The same batch of sources showed both `_vfpPlacePin()` and `vfpPlacePin()` (the latter likely a transcription typo). That itself confirms: **this is an undocumented internal symbol; community transcriptions must not be used as argument tables or call specs**.
> This section only records that these claims exist; **it provides no parameters, return values, or copy-paste SKILL examples**.
> Next verification steps: (1) test invocation in local CIW and observe if the form opens; (2) check the public API in manual sections `Pin Placement` / `Setting Pin Placement Constraints using SKILL Functions`; (3) record the local Virtuoso version (Q-001). → **Q-058**

### Step 2 · Select Pins in the Pin Table

The form opens to the **Pin Planner tab**, listing all pins in the current scope.

| Entry Format | Meaning |
|---|---|
| `termName:pinName:figName` | Terminal name : pin name : pin figure name (**the pin figure is the physical entity being placed**) |
| `termName:pinName` | Shorthand when the pin has only one figure |

- Sorting: Click the `Pin Name` header for alphabetical sorting—`APIN` before `BPIN`, `APIN2` before `APIN19`, bus bit `APIN<4>` before `APIN<18>` (**string order, not numeric order**).
- Filtering: `Status` / `Type` dropdowns, e.g., select `Unplaced` to show only unplaced pins (the fly-pin set).
- Buses: Use `Expand` in the `Iterated Pins` group to split `A<7:0>` into individual pins for separate constraints.
- Multi-pin nets: `gnd.1 gnd.2 gnd.3` are listed individually.

### Step 3 · Choose Target Location (Four Typical Cases)

| Target | Edge Setting | Placement Status Constraint | Result |
|---|---|---|---|
| Place on a boundary edge | `Left / Top / Right / Bottom` (rectilinear); for **rectilinear polygons**, use `Left/Top/Right/Bottom/Any/Level-1 pin/As is` plus **edge number** | As needed | Pin aligns to that edge |
| Place on any boundary edge | `Any` | As needed | Tool chooses edge |
| Order along an edge | Above edge + `Order` field index | As needed | Ordered per table |
| **Place onto lower-level instance terminal** | **`Level-1 pin`** | **`No Constraint (Floating)`** | Pin overlaps corresponding instance terminal, floating |

Edge numbering rule (per manual): Start at index 0 on the edge at the **top-right vertex** and increment **counter-clockwise**.

### Step 4 · Set Size and Fixing Mode

- `Layer / Width / Height`: Auto-populated from net PRO when selecting a pin; manually editable, but **values below net PRO `minWidth` revert silently** (the reason edits appear ignored).
- To pin at a fixed spot away from an edge: drag the unplaced pin to the target location with `Edit – Move`, reselect it in the form, set `Placement Status Constraint` to **`Fix at Placed Location`**, and click Apply.
  - If an edge is also specified, the pin stays fixed while its width and design rules **project** onto that edge to reserve external routing access.

### Step 5 · Re-Place Scope and Execution

- `Re-Place Pins` dropdown: Controls **which pins the tool is allowed to move** during Apply (prevents overwriting hand-placed pins).
- `Apply` executes; `Defaults` resets selected pins to default locations.
- `Close` closes the form.

### Step 6 · Fly Pins Between "Current Layer" and "Hierarchy Level"

This is the easiest section to misunderstand—separated into four aspects:

| Term | Exact Meaning | What to Observe |
|---|---|---|
| **Same layer** | Pin layer/purpose equals instance terminal layer/purpose; manual requires *on the same layer* for snapping onto lower terminals | Pin overlaps terminal; manual notes pins are automatically **re-layered and re-sized** |
| **Cross layer** | Pin on M1, terminal on lower-cell M2, etc.; flight line appears diagonally across layers | Flight line exists, but **different layers ≠ open**, only that metal is not drawn yet |
| **Current cell (edit level)** | Pin figure belongs to the cellview currently being edited | Descending (`e`) hides the pin; returning up shows it |
| **Cross hierarchy** | Pin in top/current cell, target terminal inside lower instance | `Level-1 pin` targets lower-level terminals; flight lines span hierarchy |

**Core criterion**: **A flight line only means "logically same net, physically unconnected".** Same layer or same hierarchy never removes a flight line automatically—only drawing real metal connects it.

### Step 7 · Auto Placement ≠ Auto Creation of Missing Pins (Important)

| Case | Tool Behavior |
|---|---|
| Pin exists in connectivity (schematic terminal exists and updated) | Appears in pin table, ready to place |
| New terminal added in schematic, layout connectivity not updated | **Absent from table; tool will not invent it** → update / re-Generate first |
| No terminal for this net in schematic | Never created automatically; add terminal in schematic or draw manually via `Create – Pin` |
| Exception: soft/top pin connecting to **multiple hard block pins** | With `Edge = To Hard Block Multi Pin` + `No Constraint (Floating)`, tool **creates extra pins** to match hard block pin count (**ICADVM18.1 only**) and reports in CIW |

> This exception proves the default rule: **not creating pins is the norm; creating them is an explicit special case.**

### Step 8 · Post-Placement Verification: Pin Location and Net Name

Pin Placement only moves existing pins into position. **Verify every item afterward** to catch "right location, wrong name" or "placed, not actually connected":

| Check Item | How to Check | Pass Criterion |
|---|---|---|
| **Pin location** | Filter Pin Planner by `Status`; check coordinates / visually confirm Edge / Order / fixed spot | `Unplaced` count is 0; coordinates match constraints; not overwritten by later `Apply` |
| **Pin layer and size** | Inspect pin figure properties (layer / purpose / width / height) | Matches target wire/terminal layer; dimensions not silently reverted by net PRO `minWidth` |
| **Net Name (pin's assigned net)** | Highlight net / cross-probe with Net Tracer or XL Probe between schematic and layout; read pin's net property | Pin belongs to the **intended net**, not merged to a neighbor |
| **Label text** | Read label text on pin and compare **character-by-character** to schematic terminal | Exact match (case, bus bits `<n>`, global suffix `!`) |
| **Target wire / terminal net name** | Highlight target wire and confirm it carries the same net name | Matches pin; if unnamed or mismatched, fly pin may fail (community claim, E4 unverified) |
| **True connectivity** | Confirm flight line disappears; run LVS | Flight lines gone + LVS clean of port/net errors |
| **Hierarchy ownership** | Descend/ascend (`e` / `^e`) to verify which cellview owns the pin | Pin belongs to intended cellview; `Level-1 pin` targets correct object |

> ⚠️ **Do not invert the order**: Verify net names match *before* asking why a flight line persists. With mismatched names, exact positioning still won't register as the same net.
> ⚠️ **Placed ≠ connected** (§7 Step 6 / §10): Flight lines are connectivity-driven and only vanish once real metal is drawn; LVS port/net reports are the final criterion. See [Connection and Naming System](../01_basic/connection_vs_naming.md).

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| Pin missing in form | Connectivity not updated, or missing terminal in schematic | Assuming tool is broken and manually drawing stray pins |
| Width/Height edit does not stick | Value below net PRO `minWidth`, silently reverted | Blaming a "form bug" instead of the constraint |
| Pin placed, but LVS still reports missing port | Pin/label name differs from schematic terminal (case, bus syntax, global `vdd!`) | LVS treats net as internal; port count mismatch |
| Pins piled beside devices instead of boundary | Missing P&R boundary, or pins are unbound | Upper level cannot route out from boundary; rework |
| Using Pin Placement as wiring | Confusing flight lines with real metal | Flight lines persist; DRC density/connectivity fail |
| Pins repeatedly jump back to defaults | `Re-Place Pins` not restricted during Apply, overwriting manual placement | Manual positions repeatedly lost |
| Mixing Pin Placement form and Constraint Manager | Two concurrent constraint sources | Conflicting/redundant constraints; unpredictable behavior (manual warns to pick one) |
| No-constraint pins reported as "reinitialized" | Manual: pins with status `none` / `unplaced` are **not reinitialized**, only warned | Thinking it failed when it was intentionally skipped |

## 9. Troubleshooting Method

1. **Check the pin table before the canvas**: `Place – Pin Placement` → filter by `Status`; count of `Unplaced` equals count of remaining fly pins.
2. **Separate "missing pin" from "unplaced pin"**: Absent from table = connectivity issue (schematic / update); in table but Unplaced = placement issue.
3. **Check boundary**: Does `Connectivity – Generate – All From Source` create a boundary? If not, fix binding first.
4. **Check names**: Compare pin label text character-by-character with schematic terminal (including `<n>` and `!`).
5. **Check layer**: Confirm pin layer/purpose matches terminal; check whether auto re-layer triggered on cross-layer cases.
6. **Check flight lines**: Disappeared = physically connected; still there = placed only.

## 10. Verification Method

| Check | Procedure | Pass Criterion |
|---|---|---|
| Placement completeness | Filter pin table `Status` = `Unplaced` | Count is 0 (or exceptions explicitly documented) |
| Location accuracy | Visual + boundary coordinate readout | All pins on boundary edges/target spots in expected `Order` |
| Naming accuracy | Label text vs. schematic terminal | Exact match including bus bits and global suffixes |
| Electrical connectivity | LVS | Port count and names match schematic; zero unconnected ports |
| Geometric compliance | DRC (pin layer min width / spacing / boundary rules) | Clean under current deck (**≠ full compliance**, Discipline D1) |
| Correct hierarchy | Descend/ascend (`e` / `^e`) to verify ownership | Pins reside in expected cellview |

## 11. PDK or Tool Version Differences

| Item | Difference | Tag |
|---|---|---|
| Menu / form fields | Based on IC6.1.8 manual; older releases differ in LSW and form layout | 🔷 Q-001 |
| `To Hard Block Multi Pin`, Connectivity column, buried pins | Explicitly marked **ICADVM18.1 Only** in manual | 🔷 |
| `_vfpPlacePin` | Internal function, absent from SKILL Reference, not guaranteed across versions | 🔷 Q-058 |
| Pin layer/purpose naming | `M1 pin` / `MET1:PIN` etc. defined by PDK layer-purpose map | 🔶 Q-004 |
| Pin min width / spacing | Governed by net PRO constraints + DRC deck | 🔶 |
| Label layer syncing with pin | Manual mentions `matchLabelLayerWithPin` env var (`t`) updates label layer with pin | 🔷 |

## 12. Related Links

- Internal: [TOP Module Interface Definition (13-09)](../../13_TOP_Integration/README.md) | [Routing System Overview (05)](../README.md)
- Internal: [Layer / Purpose Naming System (09-02)](../../09_PDK_And_Technology/README.md) (where pin layers come from)
- Internal: [LSW Layer Panel and Shift + Click](../../01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md) (using selectability to pick only pin layers)
- External: `Virtuoso Custom Digital Placer User Guide` (IC6.1.8) §Pin Planning / §Pin Placement Constraints
- External: `Virtuoso Layout Suite XL User Guide` (IC6.1.8) §Flight Lines, §Place As In Schematic
