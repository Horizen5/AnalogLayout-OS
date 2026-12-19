# Finding Devices Quickly in a Dense Layout

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-12 · 2:55 · Original URL: https://www.douyin.com/video/7718247566378388777

## TL;DR

Press `Shift+S` to search by instance name → **Find** → **Select All** → `Ctrl+T` to zoom straight to it; also keep `t`, `Backspace`, `n`, `Ctrl+O`, and the period (`.`) key in muscle memory.

## Key Points

- Search and zoom: press `Shift+S` to open Find/Replace, set **Search for** to `Instance`, click **Add Criteria** to enter the instance name (wildcards allowed for partial names), click **Find** to highlight matches on the canvas, click **Select All**, and press `Ctrl+T` to zoom right onto them (`Ctrl+T` also works anytime to zoom to the current selection).
- Pick active layer from canvas: press `T` and click any nearby shape to switch the active drawing layer to that shape's layer — works even on shapes inside subcells, saving a trip through the layer panel.
- Undo a mis-clicked vertex: while drawing a path, polygon, or wire, do not press `Esc` and start over — press `Backspace` to remove the last point and keep drawing (press multiple times to step back further).
- Switch to 45° routing: press `N` to toggle between 45° and orthogonal (Manhattan) modes (the toolbar icon indicates the active mode).
- Select an entire stacked via: when moving or deleting a multi-level via stack, select one via and press `Ctrl+O` to select all vertically stacked vias on the same net (vias only — intermediate metal pads are excluded).
- Magnifier lens: when zoomed far out and you do not want to lose overall context, press the period (`.`) key to show a live magnifier following the cursor. Use `Ctrl+Shift+Up/Down` to zoom in/out inside the lens, press `.` again to pin it in place (you can keep drawing and editing inside the lens), and press `.` once more to close it.
- Two more handy pairs: `W` returns to the previous view and `Shift+W` goes forward again; `Shift+F11` hides both toolbars and assistant panels for maximum canvas area, and pressing it again restores them.

## Diagram

![Finding Devices Quickly in a Dense Layout](../../../assets/dy/dy_38_image38.png)
