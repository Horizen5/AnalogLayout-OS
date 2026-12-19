# Cycling Through Stacked Objects: Ctrl+Y

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-05 · 2:40 · Original URL: https://www.douyin.com/video/7715747677887139123

## TL;DR

When overlapping objects are hard to click, click the topmost one and press `Ctrl+Y` to cycle through the stack underneath — pair it with **Dynamic Selection** (`Ctrl+H` to freeze) to see everything beneath the cursor, plus a few default layout shortcuts that save extra clicks.

## Key Points

- Cycle stacked objects: click the topmost object once, then press `Ctrl+Y` repeatedly to step through each overlapping object underneath without hiding layers one by one.
- Inspect the stack at a glance: open Windows Assistant → **Dynamic Selection** to list every object under the cursor (showing layer and net). Hover over the stack, press `Ctrl+H` to lock/freeze the list, and click any entry in the list to select it on the canvas.
- Stretch multiple wires together: press `F4` to enter partial-select mode (a `P` appears before `Select` in the status bar), box-select the wire ends, and press `S` to stretch them together while keeping corner angles intact; press `F4` again to exit.
- Change layers mid-route: while routing with `P`, press `Space` at the layer-transition point to open **Select Via**, choose the target layer, click the canvas to drop the via, and continue routing; clicking multiple layers in sequence places a stacked via.
- Drop vias on overlapping metals: press `O`, set **Mode** to `Auto`, and click the overlap region — via count and spacing are computed from minimum process rules. During preview, `Ctrl` + scroll adds/removes rows and `Shift` + scroll adds/removes columns (the form stays hidden in `Auto` mode; press `F3` to open it).
- Place a row of pins: press `Ctrl+P`, enter space-separated names in **Terminal Names**, set **Mode** to `Auto`, check **Create Label**, and click wire ends in order — one name per pin, automatically inheriting layer and width from each wire.
- Edit subcell in place: select a subcell and press `X` for Edit-in-Place; press `E`, go to the **Dimming** tab, check **Enable Dimming**, and set **Scope** to `Outside` to dim surrounding context. Press `Shift+B` when done to return (do not press `Ctrl+B`, which opens the hover balloon info popup).
- Handy defaults: `K` adds a ruler, `Shift+K` clears rulers one by one, and `G` toggles snap/gravity.

## Diagram

![Cycling Through Stacked Objects: Ctrl+Y](../../../assets/dy/dy_28_image28.png)
