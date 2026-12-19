# From New Library to Generate Layout: Virtuoso Layout XL Workflow

> **Status**: draft (general IC618 Layout XL workflow; exact menu labels and PDK library names vary by environment)
> **Related**: [IC618 Official Default Bindkeys](../01_shortcuts_mouse/ic618_verified_bindkeys.md) · [Connectivity & Naming](../../05_Routing_System/01_basic/connection_vs_naming.md)

---

## Step 1 · Create a Library and Attach the PDK

1. Open Library Manager from CIW via `Tools -> Library Manager...`.
2. Click `File -> New -> Library...`, enter a library name (no spaces/non-ASCII), and click `OK`.
3. In **Technology File for New Library**:
   - Select **`Attach to an existing technology library`** (standard choice for PDK-based design).
   - Click `OK` and choose your target PDK technology library (`180nm` / `55nm` / `28nm`, etc.).
   - *Avoid* `Do not need process information`, otherwise layers and display colors will be missing.

## Step 2 · Create Cell and Open Schematic

1. Select the new library in Library Manager and click `File -> New -> Cell View...`.
2. Enter the **Cell** name, set **View** to `schematic`, **Type** to `schematic`, and click `OK`.
3. When wiring ports in the schematic, keep the distinction clear:
   - **Formal Pin** (`p` / `Create -> Pin`, red pentagon): **auto-generated** into layout.
   - **Wire Label** (`l`): only names the schematic net; **does NOT** auto-create a layout `I/O Pin`.
4. Run **`Check and Save`** (`Shift+X`; save-only is `Shift+S`) to clear dangling/floating errors.

## Step 3 · Launch Layout XL and Create Layout View

1. From the schematic menu bar click **`Launch -> Layout XL`**.
2. Choose **`Create New`** for Layout (and keep default or create a `physConfig` as needed).
3. Verify `Library` / `Cell` match the schematic, set `View` to `layout`, and click `OK`.

## Step 4 · Generate Instances (Generate All From Source)

1. In Layout XL, click **`Connectivity -> Generate -> All From Source...`** (also available via the Generate icon on the toolbar).
2. In the **`Generate`** tab of **`Generate Layout`**:
   - Check **`Instances`**
   - Check **`I/O Pins`**
   - Optionally check **`PR Boundary`** (if unchecked, pins appear near the origin/edges—press **`f`** to fit view)
   - Recommended: check **`Extract Connectivity after Generation`** to immediately display flight lines while placing devices.

## Step 5 · Auto-Generating Pins and Labels (Not a `.txt` File!)

> **Common misconception**: Imported pins are **NOT `.txt` files**. Each pin consists of **a metal `pin`-purpose shape (with Terminal electrical metadata)** plus **a `Label` (`text` object) displaying its name**.

Open the second tab **`I/O Pins`**:

1. **Pin Layer**: Choose **`M1` (`pin` purpose)** (or `M2`/`M3` per top-level routing plan).
2. **Enable `Create Label`** (otherwise only tiny unlabeled metal squares are placed and easily missed on a dark grid).
3. **Label Font**: Choose **`roman`** for crisp, legible strokes across zoom levels.
4. **Recommended Label Height by Process Node**:

| Process Node | Suggested Label Height (µm) | Notes |
|---|---|---|
| **180 nm** | `0.4 ~ 0.5` (`0.5 ~ 1.0` for larger blocks) | Wide metal pitches; `0.5` stays readable |
| **55 / 65 nm** | `0.15 ~ 0.3` | Balances legibility and tight spacing |
| **28 / 22 nm** | `0.05 ~ 0.12` | Compact text to avoid overlapping neighbors |

5. **Checklist if pins appear missing**:
   - Press **`f`** (`hiZoomAbsoluteScale`) to fit the whole canvas and check the edges;
   - Verify in **Palette / LSW** that `M1 pin` and `label` / `text` purposes have **`V` (Visible)** turned on;
   - Check the schematic to ensure the port is a formal **`Pin`** (e.g., `VDD`/`GND` drawn only as wire labels will not auto-generate pins).

## Step 6 · Controlling Split (Unchained) vs. Chained Devices

| Desired Result | Setting | Why |
|---|---|---|
| **Split parallel devices individually (ideal for ABBA matching)** | 1. Leave **`Chain` unchecked**<br>2. Use **`m = N, fingers = 1`** in schematic (not `fingers = N, m = 1`)<br>3. Increase `Minimum Separation` to `2 ~ 5` µm | `m = N` spawns `N` separate instances; leaving `Chain` unchecked prevents automatic S/D merging |
| **Auto-merge shared S/D into a compact chain** | Check **`Chain`** | Useful for dense logic or switches not requiring interleaved matching |
| **Flatten a sub-block manually** | Select the sub-block and run **`Edit -> Hierarchy -> Flatten`** (check `Preserve Pins`); avoid flattening PCells | **Flattening a PCell destroys CDF parameters and LVS/XL binding** |

## Step 7 · Quick Shortcut Reference (IC618 Defaults)

| Key | Action | Official Function (`leBindKeys.il`) |
|---|---|---|
| `f` | Fit view (locate pins/devices) | `hiZoomAbsoluteScale(hiGetCurrentWindow() 0.9)` |
| `m` / `s` / `c` | Move / Stretch / Copy | `leHiMove()` / `leHiStretch()` / `leHiCopy()` |
| `a` | Quick align | `leHiQuickAlign()` |
| `q` | Edit/inspect properties (`m`, `fingers`, `w`, `l`) | `leHiEditProp()` |
| `o` | Create via / via array | `leHiCreateVia()` |
| `p` | Interactive routing | `_weHiInteractiveRouting()` |
| `Ctrl+P` | Manually place a Pin (e.g., `VDD`/`GND`) | `leHiCreatePin()` |
| `Ctrl+Y` | Cycle overlapping selection | `geCycleSelectNext()` |
| `Shift+S` | Layout search (saves in Schematic) | `leHiSearch()` |
| `k` / `Shift+K` | Create / clear ruler | `leHiCreateMeasurement()` / `leHiClearMeasurement()` |
| `e` | Display options (pin names, dimming) | `leHiEditDisplayOptions()` |

## Step 8 · Differential / Comparator Core Floorplan Notes

For a typical 5-transistor differential input pair with cross-coupled PMOS load:
1. **Differential input pair (`m=2, fingers=1`)**: Leave `Chain` unchecked to generate 4 independent single-finger instances; place symmetrically (`ABBA` or `2×2`) with length-matched gate routing.
2. **Cross-coupled load pair (positive feedback, NOT a plain current mirror)**: Place tightly and symmetrically; keep both cross-coupled drain-to-gate wires equal in length and parasitic capacitance.
3. **Tail current source (`fingers=2, m=1`)**: Center directly beneath the input pair with balanced, adequately sized GND via arrays.
4. **Supply labels**: If `VDD`/`GND` are only wire labels in the schematic, add formal layout pins with **`Ctrl+P`** or connect at the next hierarchy level.
