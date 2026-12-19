# Batch Device Property Editing and Wire Labeling

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-06 · 2:01 · Original URL: https://www.douyin.com/video/7716037324504665371

## TL;DR

To batch-edit parameters: select devices, press `Q`, switch **Apply To** to **All Selected** (second dropdown `Instance`, third dropdown filtered by Master). To batch-label wires: press `L`, type space-separated names at once, and click wires in order.

## Key Points

- Batch-edit parameters: select all target devices → press `Q` → change **Apply To** at the top from `Only Current` to `All Selected`; set the second dropdown to `Instance`; set the third dropdown to `C Master` to modify only identical devices (use `Any Master` if mixing NMOS and PMOS). Change `W` to the new value and click OK — every selected device updates together.
- Only parameters you explicitly touch are written; all others remain untouched, and devices that lack a given parameter are skipped. Watch out for the first dropdown: choosing `All` (entire cellview) edits unselected devices across the whole layout too.
- Spot mismatched values across a group: open Window Assistant → **Property Editor**. Parameters whose values differ across the selection turn red and show `Various`; type a value into that cell to unify all selected devices. Unique attributes such as instance names are blocked from batch editing.
- Batch wire labeling: press `L`, type all names separated by spaces in **Names** (e.g., `bit0 bit1 bit2 bit3`), then click each wire sequentially to apply them in order.
- Bus labeling: enter `Data<0:7>` (i.e., `Data` 0 through 7) and check **Expand Bus Names** to expand into `Data<0>` ... `Data<7>` sequentially. Check **Attach to Multiple Wires** and drag a line across a row of parallel wires to label them all in one stroke.
- Two keys cover most cases: `Q` with **All Selected**, and `L` with spaces.

## Diagram

![Batch Device Property Editing and Wire Labeling](../../../assets/dy/dy_29_image29.png)
