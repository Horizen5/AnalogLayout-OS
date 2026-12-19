# Real-Time DRC While Drawing (DRD)

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-08 · 2:34 · Original URL: https://www.douyin.com/video/7716761622747925794

## TL;DR

In Layout XL, press `Ctrl+E` to toggle real-time DRC checking (off by default): **Enforce** blocks spacing violations outright, **Notify** shows a live halo, and **Post Edit** leaves markers; press `F7` to pick rules, and still run full signoff DRC when done.

## Key Points

- Enable: press `Ctrl+E` inside the layout (off by default; press again to cycle modes — note that in Schematics, `Ctrl+E` returns up one hierarchy level). Three modes: **Enforce** — stops the cursor at minimum spacing so you cannot drag closer, enforcing spacing/width/area rules (pair with Notify for visual cues); **Notify** — does not block movement, draws a halo and arrow highlighting which rule is violated, disappearing on release; **Post Edit** — drops persistent violation markers to step through under the **DRC/DFM** tab of **Annotation Browser**.
- Recommended pairings: **Enforce + Notify** (blocks and explains), or **Notify + Post Edit** (feedback plus recorded markers). Press `F7` to open `DRC Options → Filters` to check only selected rules or layers; columns `E`/`N`/`P` indicate which modes each rule supports.
- Handy tricks: with **Notify** on, enable **Smart Snap** in **DRC Options** — when a halo appears while dragging, press the backtick (`` ` ``) key to lock the shape in place and pull against the halo edge to snap exactly to minimum spacing. When violations pile up, press `Ctrl+Shift+M` and use the Up/Down arrow keys to step through them; press `Esc` to resume your active command without losing it.
- Three pitfalls: (1) it never replaces full signoff DRC — always run a full deck after editing; (2) dragging too fast or zooming too far out pauses real-time checking, so zoom in and drag steadily; (3) do not combine **Enforce** with **maintain connections**, as attached wires moving along can still cause shorts.

## Diagram

![Real-Time DRC While Drawing](../../../assets/dy/dy_33_image33.png)
