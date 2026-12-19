# Is Arranging Devices in ABBA All You Need?

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus/hotkeys and process numbers against your local Virtuoso/PDK version)
> **Source**: 2026-12-01 · 2:01 · Original link: https://www.douyin.com/video/7714278094097468715

## One-Line Takeaway

ABBA only cancels linear gradients: side-by-side 3.05% -> interdigitated 1.53% -> ABBA 0.08%. Random mismatch depends only on area, and edge effects require dummies (9.8% without dummies, down to 1.2% with one dummy per side).

## Key Points

- Mismatch between devices has two sources: gradients that vary slowly with position (larger separation means larger error) and random mismatch (depends purely on area, Pelgrom's law). Common-centroid placement aligns the centers of gravity of A and B at the same point, canceling linear gradients to first order.
- Assuming threshold voltage shifts by 1 mV per position step: side-by-side `AB` produces 3.05% error, interdigitated `ABAB` drops to 1.53%, and `ABBA` leaves only 0.08%.
- However, `ABBA` cancels only first-order linear gradients: if the gradient is curved, `ABBA` still leaves a residual term. It also does nothing for random mismatch — across 1,000 Monte Carlo runs, σ stays at 3.31% regardless of placement. Small devices are dominated by random mismatch; placement order matters most when devices are large and gradients are strong.
- Easily overlooked edge effects: the closer a transistor sits to the active-area boundary, the more its current deviates; when both edges are exposed, current drops by 12.4%. `ABBA` puts `A` at both outer ends: without dummies, error hits 9.8% — worse than side-by-side placement under a 1 mV gradient. Adding one dummy on each side cuts error to 1.2%, and adding two dummies eliminates it in this model.
- Simulation pitfall: writing `m=2` as a single instance erases positional information, so neither gradients nor edge effects can be applied — split into unit devices instead. `ABBA` handles linear gradients, area handles random mismatch, and dummies handle edge effects — all three are required for a properly matched layout.

## Diagram

![Is arranging devices in ABBA all you need?](../../../assets/dy/dy_18_image18.png)
