# Bending and Cropping Routes Without Redrawing

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-14 · 2:32 · Original URL: https://www.douyin.com/video/7718977419876584714

## TL;DR

To reroute a wire without deleting and redrawing it: press `Ctrl+S` to slice across both ends of the segment you want to move, double-click to finish, then click a reference point and the new destination to pull out a bend.

## Key Points

- Slice and pull (bend): select a wire and press `Ctrl+S`, draw a cut line crossing the wire at both ends of the segment to shift, and double-click to finish — the segment highlights. Press the middle mouse button to toggle between the inner and outer segments; click a reference point, then click the new location to pull the segment out into a jog/bend.
- Attach objects together: press `V`, click the child object first (e.g., a label), then click the parent shape it should follow. Moving, copying, or deleting the parent shape carries the label along, while moving the label alone leaves the shape in place. To detach: select the label, press `V`, and click in empty space.
- Flip/mirror: select the objects and press `Ctrl+J`, click a reference point, move the cursor to the desired side to preview the flipped ghost image, and click to commit. You can also flip during a move (middle-click rotates 90°; `Shift` + middle-click flips).
- Expand partial selection to full shapes: in partial-select mode, dragging a box often catches only a few edges. Press `J` to expand selection to the entire owning shapes so moving shifts the whole block.
- Place repeated same-name pins: while placing pins, press `Ctrl+K` to toggle **Keep First Name** so the first entry in **Terminal Names** is not consumed — type a ground pin name once and click repeatedly to stamp an entire ring of pins.
- One-key hierarchy visibility toggle: `Shift+F` displays all hierarchy levels (draws subcell contents); `Ctrl+F` displays only the current editing level (subcells collapse to bounding boxes), keeping the canvas clean during top-level routing.

## Diagram

![Bending and Cropping Routes Without Redrawing](../../../assets/dy/dy_41_image41.png)
