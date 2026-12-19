# IC618 Official Default Bindkeys (Verified)

> **Status**: Verified (2026-12-19, directly inspected from local VM Cadence IC618 sample files)
> **Evidence Source**:
> - Layout: `/opt/eda/cadence/IC618/tools/dfII/samples/local/leBindKeys.il` (`E1`)
> - Schematics / Symbol: `/opt/eda/cadence/IC618/tools/dfII/samples/local/schBindKeys.il` (`E1`)
> **Environment**: CentOS 7.7.1908 + Cadence `IC618` + `SPECTRE181` + `Calibre 2019.3_15.11`

## Common Layout Default Bindkeys

| Key | Official Function | Description |
|---|---|---|
| `Shift+S` | `leHiSearch()` | Layout search (resolves `T-002`; note it saves in Schematics/Symbol) |
| `Ctrl+Y` | `geCycleSelectNext()` | Cycle selection through overlapping objects |
| `Shift+B` | `leReturn()` | Return up one hierarchy level from Edit-in-Place |
| `Ctrl+B` | `leBalloonToggleOnOff()` | Toggle hover info balloon |
| `a` | `leHiQuickAlign()` | Quick align |
| `c` | `leHiCopy()` | Copy |
| `Shift+C` | `leHiChop()` | Chop geometry |
| `m` | `leHiMove()` | Move |
| `s` | `leHiStretch()` | Stretch |
| `o` | `leHiCreateVia()` | Create via / via array |
| `p` | `_weHiInteractiveRouting()` | Interactive wire routing |
| `Ctrl+P` | `leHiCreatePin()` | Create pin |
| `Ctrl+O` | `geSelectViaPile()` | Select stacked via pile |
| `j` | `geSelObjectsPartiallySelected()` | Select partially selected objects |
| `k` / `Shift+K` | `leHiCreateMeasurement()` / `leHiClearMeasurement()` | Create / clear ruler |
| `q` | `leHiEditProp()` | Edit properties dialog |
| `x` | `leHiEditInPlace()` | Edit in place |
| `e` | `leHiEditDisplayOptions()` | Display options |
| `f` | `hiZoomAbsoluteScale(hiGetCurrentWindow() 0.9)` | Fit view |
| `g` | `leToggleGravity()` | Toggle gravity snap |
| `d` / `Shift+D` / `Ctrl+D` | `geSubSelectPoint()` / `geSubSelectBox()` / `geDeselectAllFig()` | Deselect point / box / all |
| `Ctrl+A` / `Shift+A` | `geSelectAllFig()` / `geSelectArea()` | Select all / area |

## Common Confusion vs. Schematics / Symbol

| Key | Layout (`leBindKeys.il`) | Schematics / Symbol (`schBindKeys.il`) |
|---|---|---|
| `Shift+S` | `leHiSearch()` (Search) | `_schHiSave()` (Save) |

> **Note**: Values above reflect Cadence sample defaults. If your company or personal `.cdsinit` overrides keys, check the live session via `hiGetBindKey("Layout" "...")` in CIW.
