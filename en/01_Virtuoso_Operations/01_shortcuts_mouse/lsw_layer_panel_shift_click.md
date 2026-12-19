# LSW Layer Panel: Shift + Left-Click and the Boundary Between Three "Layer" Concepts

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Version | IC6.1.8 (where LSW has been merged into the **Palette Assistant**, with layers inside the `Layers` panel) 🔷; earlier versions use a standalone LSW window with a different column layout → Q-001 |
| Applicable PDK | PDK-independent (interaction mechanism); visible layer list varies with techfile `valid` attributes 🔶 → Q-004 |
| Evidence Source | Official manual `Virtuoso Layout Suite L User Guide` (IC6.1.8, 2018-10) §Palette Assistant, pp.137–142 (Scope / Active Layer / Control Buttons / Edit toolbar); **the semantics of Shift + left-click on the LSW are not described in this manual** (full-text search for `shift-click` only hits object selection); the gesture itself was observed in this project's environment and its effect awaits reproduction |
| Evidence Level | E3 (panel structure, AV/NV/AS/NS, `v`/`m` columns, invalid items highlighted in red, LSW Info save/load); E4 (Shift + left-click observed, not independently reproduced); E5 (assumption that behavior is identical across versions) |
| Verification Date | Unverified (exact semantics of Shift + left-click awaiting reproduction → Q-059; panel structure and batch buttons verified against the manual) |
| Related Cases | — |
| Revision History | 2026-11-17 · Added user-observed "display effect selection/adjustment" description and item-by-item answers in §4.5 · Emphasized that display color change ≠ actual layout layer change<br>2026-11-17 · Initial draft · Separated "observed gesture" from "manual-verified semantics", logged unverified item as Q-059 |

## 1. Name

LSW Layer List Operations (Layer Selection Window / `Layers` Panel)

## 2. English Name and Abbreviations

Layer Selection Window (LSW); **Layers** panel inside Palette Assistant in IC6.1.8

## 3. Definition

LSW is the "all layers" list next to the layout canvas that controls three things: **which layers are visible**, **which layers are selectable**, and **which layer is the active drawing layer**.

It controls **display and interaction state only** and does not alter any geometry in the database.

> Version note: In IC6.1.8 this panel is named `Layers` (under Palette Assistant); older versions and legacy tutorials call it LSW. Same feature, two names — do not mistake them for two different tools.

## 4. How It Works

### 4.1 Four Control Groups in the Panel (Per Official Manual)

| Group | Controls | Function | Corresponding SKILL (Per Manual) |
|---|---|---|---|
| **Scope** | `Valid` / `Used` / `Routing` | Filters which layers are listed: valid layers only / layers that already contain shapes / routing layers only | — |
| **Active Layer** | Current layer name + history | Shows the active drawing layer; **keeps history of the last 10 active layers** | — |
| **Control Buttons** | `AV` / `NV` / `AS` / `NS` | All Visible / None Visible / All Selectable / None Selectable | `pteSetAllVisible`, `pteSetNoneVisible`, `pteSetAllSelectable`, `pteSetNoneSelectable` |
| **Edit** | `Member` / `Validity` | Displays `m` (membership in current layer set) and `v` (whether the layer-purpose pair is valid in the techfile) columns | `pteSetLayerSetMember`, `pteEditLayerSet`, etc. |

**Batch buttons have three scope levels** (the most commonly overlooked detail). The dropdown applies to:

1. Layers **currently displayed in the panel** (paired with Filter — e.g., filter `metal` then click `NS` to turn off selectability for metals only)
2. All layers in the current **layer set** (regardless of panel filtering)
3. All layers in the **techfile**

### 4.2 `v` and `s` Are Not the Same Thing

| State | Meaning | What Happens When Turned Off |
|---|---|---|
| **visible** | Whether it is drawn on screen | Hidden visually, but still exists in the database; **still checked by DRC/LVS** |
| **selectable** | Whether it can be clicked or box-selected | Cannot be selected or edited, but still seen by DRC/LVS |
| **valid (`v`)** | Whether the techfile recognizes this layer-purpose pair | Invalid pairs are **highlighted in red** and **cannot be set as the active layer** (the manual explicitly states shapes cannot be validly created on invalid layers) |

The independence of these three states is the root cause of most mistakes in §8.

### 4.3 State Persistence

The panel's visible / selectable settings can be **saved to an LSW Info file** (`Save – LSW Info` / `Load – LSW Info` in the `Palette` menu, manual pp.170–171). Therefore, "I can see it on my screen, but my colleague cannot" is often not a data issue — it is **two different LSW Info files being loaded**.

### 4.4 Shift + Left-Click: Observed Locally, Semantics Pending Confirmation

| Item | Record |
|---|---|
| Action | **Shift + left-click** on the left-hand layer list |
| Environment | This project's layout environment (Virtuoso Layout Suite, exact version TBD → Q-001), observed usable in 2026-11 |
| Difference from normal left-click | Normal left-click on a layer name = **switches the active layer**; Shift + left-click was **observed in the user's current environment** to act as **"selecting or adjusting layer display effects"**, another category of state operation (does not change edited geometry) |
| Source of observation | User observation in 2026-11 on this project's layout environment: **Shift + left-click on a layer in the left LSW layer list allows selecting or adjusting layer display effects**. Recorded as an **E1 observation** valid for the current environment only; exactly which dimension (`visible` / `selectable` / `active` / color) it affects **awaits reproduction** |
| Manual support | **None.** A full-text search for `shift-click` in `Layout Suite L User Guide` (1748 pages) only matches "add to object selection"; there is **no** description of Shift semantics on the LSW |
| Conclusion | Logged as a **locally observed shortcut** with unconfirmed semantics → **Q-059**; **behavior on other Virtuoso versions / ISRs is unverified and must not be extrapolated**. Do not promote to standard operating guidance until reproduced; keep logged strictly as an observation |

**Why document something missing from the manual**: Undocumented gestures can silently break assumptions like "I assume my active layer is M1". Recording it and flagging it as unverified is far safer than forgetting it exists.

**Reproduction protocol (2 minutes, anyone can run)**:

1. Open a cell containing multi-layer geometry (e.g., `E0X20_08_lay`)
2. Take a screenshot recording the `visible` / `selectable` state of several rows in the panel
3. Perform a **normal left-click** on one row → record: did it become the active layer? Did `v`/`s` change?
4. Perform **Shift + left-click** → record: did the active layer change? Did `v`/`s` change? Was the scope just that row, a group, or all rows?
5. Draw a short line on the canvas → check **which layer** it lands on (the only hard evidence for the active layer)
6. Write the results back into this section and close Q-059

### 4.5 Point-by-Point Answer: What Does This Gesture Actually Change?

> ⚠️ **Key takeaway (the single sentence to remember from this section)**: **A change in display color / visual appearance does not mean the actual layout layer has changed.**
> The LSW / `Layers` panel governs "how things look", not "what the data is". Even if a color changes, a layer disappears, or a layer becomes unselectable, **not a single byte** of geometry or layer/purpose in the database is modified.

| Question | Answer | Basis / Item to Verify |
|---|---|---|
| **Actual purpose of this action** | User observed it as "selection or adjustment of layer display effects", an operation at the **display / interaction state** layer | E1 (observed in current environment); exact display dimension **pending reproduction** → Q-059 |
| **Difference from normal left-click** | Normal left-click switches the active layer (current drawing layer); Shift + left-click is a separate state operation and **does not alter current edited geometry** | E1 + manual description of active layer |
| **Does it affect display color or visibility?** | The user observed a change in "display effect", which **may** touch color, visibility, or selectability; **which exact dimension is not yet certain** | ⚠️ Pending reproduction: follow §4.4 steps 3–5 and log each dimension → Q-059 |
| **Does it change actual Layer Purpose?** | **No.** Layer / Purpose is an intrinsic property of each shape set at creation; panel actions do not write to the database | General data model; verifiable via §10 "draw a short line and inspect properties" |
| **Does it affect the Technology File?** | **No.** The techfile defines layer lists, color/fill patterns, `valid` flags, DBU, etc.; panel state lives only in session memory / LSW Info files | §7 Step 1; modifying a techfile is a completely separate workflow |
| **Does it affect Layer Mapping?** | **No.** Layer map defines GDS/OASIS layer-number mapping during export/import and is specified at Stream Out / In | §7 Step 1 |
| **Does it affect DRC / LVS / GDS results?** | **No.** Verification tools read the database, not display state | §8 / §10 (turn off display for all layers and run DRC; error count does not change) |
| **Are there differences across Virtuoso versions?** | **Very likely.** In IC6.1.8 the panel is integrated into Palette Assistant (`Layers`), whereas older releases use a standalone LSW window; the manual does not document this Shift gesture | 🔷 Q-001 / Q-059; **all other versions remain unverified** |

**Version tag**: All Shift + left-click descriptions in this section reflect **local observation in the user's environment (2026-11)**; **other Virtuoso versions / ISRs are unverified and must not be extrapolated**. Close Q-059 only after reproduction results are written back to §4.4.

> Mapped to the "Display / Mapping / Definition" triad in §7 Step 1: even when active, this gesture operates strictly on the **outermost layer (Layer Display)** — it cannot touch Layer Mapping, let alone Technology Definition. That is the structural reason why "display changed ≠ layer changed".

## 5. Why It Matters

- **Selection precision**: Accidentally box-selecting adjacent layers happens because `selectable` was not narrowed, not because of shaky hands.
- **Visual decluttering**: With dozens of stacked layers obscuring the structure, `visible` is the lowest-cost noise-reduction tool.
- **Screenshots / reviews**: Images captured for colleagues or design reviews rely directly on display state.
- **Preventing false judgments**: Treating "hidden" as "deleted" or "unselectable" as "non-existent" is the most common self-inflicted mistake for beginners.

## 6. When to Use (and Not Use)

**Good uses**

- Before editing a specific layer, keep only that layer `selectable` to avoid accidental edits
- When inspecting a DRC violation, temporarily show only the relevant layers
- Quickly toggle between two layer combinations while comparing geometry (save as two LSW Info files)

**Wrong uses / ineffective**

- Trying to "exclude a layer from DRC/LVS" → **impossible**; verification reads the database, not the screen
- Trying to change physical layer properties (color/stipple/validity) → that is the techfile, not the panel
- Trying to change exported stream layer numbers → that is the layer map, not the panel

## 7. Practical Operations in Virtuoso / Calibre

### Step 1 · Distinguish the Three "Layer" Concepts (Core of This Document)

| Concept | Short Name | What It Actually Is | Where It Lives | Consequence of Getting It Wrong | Reversibility |
|---|---|---|---|---|---|
| **Layer Display** | Display | `visible` / `selectable` / `active` state in the panel | Session memory + optional LSW Info file | Cannot see, cannot select, draw on wrong layer; **database unchanged** | Fully reversible; reopen to reset |
| **Layer Mapping** | Mapping | Mapping between **layer number : datatype** and **layer name : purpose** during GDS/OASIS export/import | Stream layer map file (specified during `Stream Out` / `Stream In`) | Shapes written to the **wrong stream layer**; tape-out receives wrong layers; read-back shows "missing/extra layer" | Must re-export; delivered GDS must be regenerated |
| **Technology Definition** | Definition | Layer list, purpose, `valid` attribute, color/fill, DBU & `userUnit`, and physical rules inside the techfile | `techfile.tf` (provided by PDK) | Library-wide baseline shifts; validity, grids, and layer properties all change | **Nearly irreversible**; impacts every library referencing this techfile |

One-line mnemonic:

> **Display = whether you see it; Mapping = what number it exports as; Definition = what the layer actually is.**

Relationship: **Definition** decides which layers exist → **Mapping** decides what numbers they leave the database with → **Display** decides whether you look at them right now. **Only the first two affect tape-out; the third does not.**

### Step 2 · Routine Operations (Manual-Verified)

| Goal | Action | What to Check |
|---|---|---|
| Set active drawing layer | Left-click layer name (or pick from Active Layer history) | Row highlights; draw a short segment to confirm actual layer |
| Hide a layer | Click the row's `visible` toggle | Layer disappears on canvas; database unchanged |
| Disable selection on a layer | Click the row's `selectable` toggle | Box-selection ignores it |
| Batch all visible / none selectable | `AV` / `NS` buttons | Check the 3-level dropdown scope (panel / layer set / techfile) |
| Show valid layers only | Check `Valid` under Scope | Invalid pairs are hidden; uncheck to see invalid pairs **in red** |
| Show used layers only | Check `Used` under Scope | Note: counts shape objects only by default; to include blockages/markers, set `pteShowUsedSystemLpps` and re-filter |
| Show routing layers only | Check `Routing` under Scope | Routing layers are identified at session start and can be adjusted via constraints/env vars |
| Save/load a display preset | `Palette – Save/Load – LSW Info` | Check here first when display differs across machines |

### Step 3 · Use `selectable` as a Safety Lock to Edit One Layer Only

1. Click `AS` (All Selectable) → `NS` (None Selectable)
2. Check `selectable` only for the target layer
3. Box-select and edit → physically impossible to touch other layers
4. Restore your previous display state afterwards (or `Load` the saved LSW Info)

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| "I deleted this layer", when it is actually only hidden | Confusing `visible` with deletion | Data remains; DRC still flags it; colleagues still see it |
| New lines always land on the wrong layer | Active layer is not what you assumed, or a Shift-type gesture changed active | Mis-layered geometry requiring batch re-layering later |
| Box-selection keeps grabbing adjacent layers | `selectable` was not narrowed | Accidental edits to neighboring geometry |
| Displaying only M1 and running DRC expecting fewer errors | DRC reads the database, not display state | Wasted run and false confidence that "the issue is fixed" |
| Changing layer color/name thinking it updates the process | Treating the techfile like display preferences | Library-wide side effects; risks breaking PDK consistency |
| GDS export has completely wrong layer numbers or "extra layer" on read-back | Wrong layer map used (e.g., from another PDK) | Wrong-layer tape-out — one of the most severe accidents |
| Colleague says "the layout is missing" | Different LSW Info / layer sets loaded | False alarm about data loss |
| Cannot set a layer as active (click does nothing) | Layer-purpose pair is invalid (red) in the techfile | Cannot draw on it; must resolve at techfile/PDK level |

## 9. Troubleshooting

Check in order: **Display → Mapping → Definition**. **Do not skip steps**:

1. **Display**: Click `AS` and `AV`, then see if the shapes appear. If yes → pure display issue, done.
2. **Layer set / LSW Info**: Load a known-good LSW Info, or open the same cell in a fresh window to compare.
3. **Mapping**: `Stream Out` then `Stream In` into a scratch library and check if layers round-trip properly. If not → check the layer map.
4. **Definition**: Check `Valid` to see if the pair turns red; inspect the layer-purpose `valid` attribute in `techfile.tf`.

## 10. Verification Methods

| Objective | Method | Pass Criterion |
|---|---|---|
| Confirm active layer | Draw a short line in empty space, select it, and read its properties | Property layer/purpose matches expectation (**the only hard evidence**; do not rely on panel highlighting alone) |
| Confirm display state does not affect data | Turn off visibility for all layers and run DRC | Error count is unchanged |
| Confirm LSW Info works | Save a preset → scramble toggles → `Load` | Restores identically |
| Confirm export mapping | Read exported GDS back into a scratch library, or inspect the GDS layer report | Layer numbers match the PDK layermap |
| Confirm gesture semantics (Q-059) | Follow the §4.4 reproduction protocol | Record before/after differences across `active` / `v` / `s` |

## 11. PDK or Tool Version Differences

| Item | Difference | Tag |
|---|---|---|
| Panel layout | IC6.1.8 uses the `Layers` panel inside Palette Assistant; older releases use a standalone LSW window where `v`/`m` columns may be hidden by default | 🔷 Q-001 |
| Shift / Ctrl gestures | **Not described in the manual**; may vary across versions/ISRs or have no effect | 🔷 Q-059 |
| Valid layer list | Governed by techfile `valid` attributes; varies by PDK | 🔶 Q-004 |
| Routing layer detection | Detected at session start by function (`metal`/`cut`/`poly`) + purpose; overridable via `validRoutingLayers` / `validRoutingLPPs` constraints | 🔶 |
| Layer map | Supplied by the PDK or company flow; **never mix across PDKs** | 🔶 🟣 |

## 12. Related Links

- Internal: [Layer / Purpose Naming System (09-02)](../../09_PDK_And_Technology/README.md)
- Internal: [Techfile: Grids, Layer Definitions, Rule Parameters (09-03)](../../09_PDK_And_Technology/README.md)
- Internal: [Coordinate System and Grid Fundamentals (01-10)](../07_grid_and_coordinates/grid_fundamentals.md)
- Internal: [Automatic Fly Pin Placement (05-11)](../../05_Routing_System/06_pin_access/fly_pin_placement.md) (uses `selectable` to isolate the pin layer)
- External: `Virtuoso Layout Suite L User Guide` (IC6.1.8) §Palette Assistant, pp.137–142 (panel & batch buttons), pp.170–171 (LSW Info save/load)
