# Finding Differential Pairs and Current Mirrors in One Click

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-09 · 2:29 · Original URL: https://www.douyin.com/video/7717239745536904482

## TL;DR

**Circuit Prospector** in Schematics XL automatically identifies differential pairs, current mirrors, cascodes, transmission gates, and inverters by topology, then pushes matching constraints straight to the layout.

## Key Points

- Entry point: switch the schematic to **Schematics XL** (via **Launch**), then open `Window → Assistance → Circuit Prospector`. For convenience, switch the workspace to **Constraint Helper** to bring up **Constraint Manager** alongside it.
- Detection: set **Category** to `Structures`. Under **Search for**, choose `MOS Differential Pair` or `MOS Current Mirror` — or pick `All` to list differential pairs, current mirrors, cascodes, transmission gates, and inverters together. Results are grouped below; clicking any group jumps the canvas to highlight those devices and selects them in **Navigator** and **Property Editor**.
- Hierarchical search: enable running across the full hierarchy in **Ground Finder** so differential pairs and current mirrors in every subcell level are grouped cleanly by cell in one view.
- Generate constraints: select the desired groups and click **Run Default Action** to create constraints in **Constraint Manager** (by default, **Margin** constraints for differential pairs and current mirrors). Then open **Constraint Manager** in Layout XL and click **Update Layout Constraints** to push them into the layout.
- Custom patterns: select devices forming a recurring topology and click **Capture Structure** to save it for one-click lookup in future schematics.
- Three pitfalls: if nothing is found, check whether the PDK has registered the transistors (unregistered devices are ignored); detection does not cross hierarchy boundaries — both devices of a differential pair must reside in the same cell; the schematic must be opened in editable (write) mode to generate constraints.

## Diagram

![Finding Differential Pairs and Current Mirrors in One Click](../../../assets/dy/dy_34_image34.png)
