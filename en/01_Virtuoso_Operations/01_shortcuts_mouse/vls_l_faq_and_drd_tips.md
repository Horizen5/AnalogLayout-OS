# 01-14 · Virtuoso Layout Suite L FAQ & DRD Editing Essentials

| Meta | Value |
|---|---|
| Entry ID | 01-14 |
| Evidence | `E3` (Cadence IC6.1.8 Official PDFs) |
| Sources | *Virtuoso Layout Suite L Frequently Asked Questions* (IC6.1.8, 18p)<br>*Virtuoso Design Rule Driven Editing User Guide* (IC6.1.8, 252p) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## 1. High-ROI `.cdsenv` / `.cdsinit` Settings (VLS L FAQ)

| Pain Point | Official Setting | Page |
|---|---|---|
| Auto-enable `Used` filter in Palette | `layout pteUsedOnlyScope boolean t` | p.5 |
| Reset Copy rows/cols on subsequent copy | `layout copyResetRowCol boolean t` | p.7 |
| Disable Mark Net color cycle & thicken | `layout markNetAutoColorCycle boolean nil`<br>`layout markNetThickline boolean t` | pp.5–6 |
| Default Create Label mode to `auto` | `layout labelMode cyclic "auto"` | p.9 |
| Show pin name labels | `layout displayPinNames boolean t` | p.10 |
| Default 2×2 via cuts | `layout viaRows int 2`, `viaColumns int 2`, `viaUseRowColDefault boolean nil` | pp.13–14 |
| Incomplete `Edit → Hierarchy → Tree` | Raise Display Options `Display Level` to `32` first | p.8 |
| Cycle snap target in Ruler / Quick Align | Press **`Spacebar`** | p.16 |
| Find `.cdsenv` var for any form field | `Window → Assistants → Search` | p.17 |

## 2. DRD Modes & Advanced Features (DRD UG pp.22–25, 60–61, 82–83)

- **Enforce / Notify / Post Edit**: Toggle via **`Ctrl+E`** (`leToggleDrdMode()`).
- **Targeted Enforce** (p.60): Enforce spacing only against designated DRD targets (`drdAddTarget` / `drdRemoveTarget`).
- **Relaxed Enforce** (p.61): Pointer may enter violation area; snaps to nearest legal spot on click.
- **Interactive 1-D Compactor** (pp.82–83): `Ctrl+Shift+H/J/N/U` (left/right/bottom/top); supports rectangles, polygons, wires, vias, instances (not paths or derived layers).

> Reminder: Clean DRD ≠ clean Calibre signoff DRC.
