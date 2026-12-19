# Reshaping Layout Geometry Without Redrawing

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-06 · 2:40 · Original URL: https://www.douyin.com/video/7716136391171755300

## TL;DR

Modify shapes in place instead of deleting and redrawing: `Shift+R` to reshape (add/notch; middle-click swaps the two outcomes), `Shift+C` to chop (optionally split into two kept pieces), and `Shift+M` to merge; when too many layers clutter the screen, middle-click a Layer Set to isolate just a few.

## Key Points

- Add and notch (Reshape): press `Shift+R` (`Edit → Advanced → Reshape`) and click the target shape. Rectangle mode is default: drag a rectangle overlapping an edge, press the middle mouse button to toggle between the two resulting shapes, and click the canvas to confirm. For irregular contours, press `F3`, switch **Mode** to `Line`, click along the new outline, and double-click to finish (when reshaping a path, start on its centerline).
- Chop/split: press `Shift+C` (`Edit → Basic → Chop`), select the shape, and drag a box to cut away the enclosed region. In `F3`, **Remove Chop** is checked by default (deletes the chopped portion); uncheck it to split the shape into two and keep both halves. **Chop Shape** can also be switched to `Line` (set **Type** to `Mean Spacing` for a minimum-spacing gap), polygon, or circle.
- Merge: if you chopped too many pieces and want them reunited, press `Shift+M`, select touching shapes on the same layer, and merge them into one.
- Isolate metal layers when dozens are visible: right-click the toolbar of the `Layers` panel in Palette → **Layer Set → Save As** to create a named set; right-click again → **Edit Layer Set Members**, revealing an `M` column where you check the layers to include and uncheck the rest; then **Layer Set → Save**. Right-click → **Show Tools** to open **Layer Set Manager**, middle-click your set name to show/select only those layers and hide everything else, and middle-click **All Layers** to restore the full stack. Naming a set `default` loads it automatically when opening layouts.
- Remember the trio: `Shift+R` reshape, `Shift+C` chop, `Shift+M` merge; middle-click a Layer Set to focus on specific layers.

## Diagram

![Reshaping Layout Geometry Without Redrawing](../../../assets/dy/dy_30_image30.png)
