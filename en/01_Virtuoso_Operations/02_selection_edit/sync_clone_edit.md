# Synchronized Editing: Edit One, Update All

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-07 · 2:21 · Original URL: https://www.douyin.com/video/7716506745123671337

## TL;DR

Use `Connectivity → Generate → Clones` to link identical circuit channels into a **Synchronized Family**: edit one instance, and every other member updates automatically.

## Key Points

- Prerequisite: working in **Layout XL** with schematic-driven connectivity (devices bound to schematic instances), and both source and target clones reside in the same layout cellview.
- Run `Connectivity → Generate Clones`: select the completed channel (devices together with its routing) → open **Generate Clones** → click **Search** to find structurally identical schematic channels not yet placed in the layout (listed under **Clones Found**). Set **Create Clones As** to `Synchronized Family`, select the desired entries in the list, and click on the canvas to place each clone one by one (you may rotate or flip before placing).
- After placement, each channel becomes a group whose name starts with `clone family`, visible in **Navigator**. To edit, select one member and press `X` for Edit-in-Place (confirm the prompt stating it is a member of a synchronized family): moving a device moves its counterparts across all other clones, along with routing and vias; adding a new device adds it to every sibling automatically. Press `Shift+B` to exit.
- To modify one clone independently: remove it from the family first via `Connectivity → Update Clone Families`.
- Three pitfalls: canvas **labels** do not synchronize and must be added individually; device **pin swaps** do not synchronize; actions inside **Update Clone Families** cannot be undone.

## Diagram

![Synchronized Editing: Edit One, Update All](../../../assets/dy/dy_32_image32.png)
