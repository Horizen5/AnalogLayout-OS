# Differences Between Virtuoso XL / EXL / GXL

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-10 · 3:01 · Original URL: https://www.douyin.com/video/7717599673283841334

## TL;DR

**XL** is the baseline, **EXL** adds electrical awareness and automation, and **MXL** sits at the top; **GXL** is not a tier of its own but a pool of borrowed tokens — per the Virtuoso 23.1 manual, make sure borrowed licenses are properly released when done.

## Key Points

- Core concept: these are not four separate tools, but different feature tiers of the same layout editor — higher tiers unlock more automation (per the Virtuoso 23.1 manual).
- **XL**: starting in 23.1, Layout L is no longer supported, so layout work begins at XL. Key capabilities: schematic-driven connectivity, generate-from-source, flightlines, and synchronized cloning.
- **EXL**: includes everything in XL plus what was formerly Layout EAD — in-design parasitic R/C awareness, electromigration (EM) checks, concurrent multi-user top-level editing, simulation-driven routing, and automated device placement/routing.
- **MXL**: the new highest tier introduced in 23.1, adding standard-cell auto-P&R and cross-node layout migration on top of EXL.
- **GXL**: no longer a standalone tier in 23.1, but a **token pool** — advanced features borrow tokens temporarily from XL or EXL, usually returning them when a command finishes. Example: Margin and Array Assistant borrow 2 tokens from XL (0 extra from EXL); **TiShield** (tying shielding wires to power) borrows 12 tokens.
- Check your current tier: `File → Set Default Application` displays **Current Application** in the first field. Switch tiers via the **Launch** menu or **Open With** when opening a cellview.
- Three pitfalls: (1) a higher-tier license stays checked out until **all** layout windows are closed (leaving one EXL window open holds the license); (2) cellviews default to reopening in the tier they were last saved with — saving in EXL makes future opens default to EXL. To lock opening to XL, set **Save View Subtype** to `NEO` and pick `Layout XL` in **Set Default Application**; (3) cellviews containing saved EXL data cannot be opened in XL — use **Layout Viewer** instead (read-only, consumes no XL license).

## Diagram

![Differences Between Virtuoso XL / EXL / GXL](../../../assets/dy/dy_35_image35.png)
