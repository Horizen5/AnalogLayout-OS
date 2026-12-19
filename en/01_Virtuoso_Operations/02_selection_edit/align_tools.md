# Layout Alignment Operations

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-13 · 3:11 · Original URL: https://www.douyin.com/video/7718754991481064746

## TL;DR

Do not nudge objects into alignment manually: select them, press `a`, click the reference edge, then click the target edge to snap flush — relative spacing among multi-selected objects is preserved.

## Key Points

- Align: select the objects to move (multi-selection preserves their mutual spacing) → press `A`; edges and centerlines highlight as the cursor approaches → click a reference edge, then click the target edge, and the selection snaps over flush. Press `F3` and choose **Mean Spacing** to automatically leave minimum layer spacing instead of touching edge-to-edge.
- Equal-pitch copy: press `H`, click the object to copy, and place the first duplicate to lock in direction and pitch. Each subsequent press of the period (`.`) key drops another copy at the same pitch. For exact spacing, press `F3`, enter X and Y under **Delta**, click **Apply XY**, and press `Esc` when done.
- Draw by coordinates: while drawing a rectangle (`R`), press `Shift+N`, enter X and Y for the two corners, and click OK to create the rectangle directly at those coordinates. Prefix a coordinate with `@` for a relative offset from the previous point. When not actively drawing, `Shift+N` pans the viewport to that coordinate.
- Cross-cellview copy: select objects and press `Y` to copy, switch to the target layout window and press `Shift+Y`, then click to paste (keep clicking to drop more copies). Press the middle mouse button to rotate or mirror while placing. To extract a cutout region: press `F4` for partial select, press `Y` with nothing selected, and drag a box — everything inside is copied, and shapes crossing the box edge are clipped to the portion inside.
- Inspect hierarchy: press `Shift+T` and click OK to display the hierarchy tree — each subcell lists its library and cell name, instance count in parentheses, and indentation showing parent-child nesting without drilling down manually.
- Minimap (Worldview): when zoomed in too far to orient yourself, press `Shift+V` to open **Worldview**. The entire layout appears in a small window with a yellow box marking the current viewport; drag the yellow box to pan, or drag the black bars on its edges to zoom. Bonus shortcut: `Ctrl+V` jumps focus to the CIW, and pressing Enter after running a command returns focus to the layout.

## Diagram

![Layout Alignment Operations](../../../assets/dy/dy_40_image40.png)
