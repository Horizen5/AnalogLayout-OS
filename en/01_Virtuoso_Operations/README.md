# 01 · Virtuoso Operations System

> **Problem solved**: turn "clicking around in the GUI" into "knowing exactly what each action does to the database".
> This module does not chase memorizing every bindkey — it focuses on **predictability**: knowing how geometry will change before you press a key.

---

## Module Goals

- Build stable muscle memory (high-frequency actions become automatic)
- Understand the underlying data model (`instance` / `shape` / `transform` / `bBox`)
- Independently resolve data anomalies: locks, unsaved subcells, hierarchy confusion, coordinate offsets

## Skill Checklist

| Capability | Proficiency Benchmark |
|---|---|
| Mouse + bindkeys | Select, move, copy, and stretch without opening menus |
| Selection mechanics | Accurately pick the target layer/hierarchy without being blocked by upper layers |
| Editing actions | Distinguish the consequences of Move / Stretch / Partial |
| Window management | Navigate multi-level hierarchy cleanly and return up one level effortlessly |
| Data structure | Explain Library/Cell/View and `master`/`instance` relationships |
| PCell | Know which geometry updates when parameters change and which does not |
| Data safety | Save/close cleanly and handle `.cdslck` files |
| Coordinates | Read `bBox` and evaluate on-grid vs. off-grid status |

## Entry Plan

Full list in [INDEX.md](../INDEX.md#01_virtuoso_operations--operations-system). Completed drafts:

- 🟡 [Coordinate System and Grid Fundamentals](07_grid_and_coordinates/grid_fundamentals.md)
- 🟡 [LSW Layer Panel: Shift + Left-Click and the Boundary Between Three "Layer" Concepts](01_shortcuts_mouse/lsw_layer_panel_shift_click.md)
- 🟡 [Mark Net Highlighting and Via Layers: Why M4 Fails to Light Up](08_connectivity_display/mark_net_via_layers.md)

Current efficiency pain points (not yet drafted; tracked in Backlog):

- [T-001 Batch select and chop multiple objects](../12_Learning_Backlog/items/T-001_batch_select_and_chop.md) → maps to 01-02 / chop line mode
- [T-002 How to use Shift+S / search](../12_Learning_Backlog/items/T-002_search_binding.md) → maps to 01-01

## Subdirectory Guide

| Directory | Contents |
|---|---|
| `01_shortcuts_mouse` | Bindkey cheat sheets, mouse gestures, custom bindkeys |
| `02_selection_edit` | Selection filters, hierarchy selection, Move/Stretch/Partial |
| `03_window_management` | Multi-window workflows, hierarchy zoom, design manager |
| `04_library_cell_view` | Lib/Cell/View triad, naming, attaching techlibs |
| `05_pcell_cdf_instance` | PCell parameters, CDF, instance transforms |
| `06_data_save_lock` | Save strategies, Close Data, `.cdslck` |
| `07_grid_and_coordinates` | Grids, coordinates, off-grid handling |
| `08_connectivity_display` | Mark Net highlighting, Via Layers, net-trace display |

## Boundaries with Other Modules

- **Not covered here**: device matching and routing rules → see 04 / 05
- **Not covered here**: DRC rule meanings → see 07; this module covers only "how to modify geometry"
- Grid/coordinate topics span 01 / 07 / 09; **PDK documents in 09 are the final authority**

## Open Questions

| Question | ID |
|---|---|
| Exact Virtuoso version (determines menu paths) | Q-001 |
| Actual DBU and manufacturing grid values | Q-010 / Q-011 |
| Source of the current Snap Grid setting | Q-012 |
| Meaning of "add a via" (highlight rule vs. physical geometry), PDK connectivity definition, LVS cross-check | Q-085 ~ Q-089 |

## Top Pitfalls in This Module

1. Assuming "Save" keeps everything safe — in hierarchical layouts, unsaved subcells lose edits
2. Using Stretch to fix an instance offset and corrupting the PCell (see CASE-001)
3. Editing in a library someone else holds open, creating lock conflicts
4. Overlaying devices with different transforms for direct visual comparison (see CASE-002)
5. Treating "highlight failed to light up" as an "electrical open" — an incomplete Mark Net Via Layers table disables highlighting (see 01-13)
