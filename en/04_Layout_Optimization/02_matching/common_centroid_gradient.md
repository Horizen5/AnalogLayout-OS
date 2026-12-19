# Gradient Cancellation Principles of Common-Centroid Arrays

> Source: Consolidated and archived from original layout technical note `N.01`.

## 1. Relationship Between Linear Gradient and Mismatch

Along any direction across a wafer, process parameters (gate oxide thickness, doping concentration) drift approximately linearly. Given a gradient `g` and spacing `d` between two nominally identical devices, the mismatch contribution is proportional to `g·d`.

```text
ABBA: x̄(A) = x̄(B) ⇒ ΔVth(gradient) -> 0
```

## 2. 1D / 2D Common-Centroid and Cross-Coupling

By arranging device groups `A` and `B` with mirror symmetry about the same center point, their **average coordinates coincide**, causing first-order gradient terms to cancel in the differential path.

- In 2D layouts, use a `2×2` array of `ABBA / BAAB` to cancel gradients along both `x` and `y` simultaneously;
- Cross-coupled parallel connections further suppress second-order residuals;
- The practical limit is set by the intrinsic random mismatch term `AVth ∝ 1/√(WL)` — which is why, even after common-centroid layout, you must still return to the fundamental lever of increasing area.

> **Tip · Interactive Demo**: For an interactive diagram illustrating mirror symmetry of the two groups around the center when hovering devices, see `layout.html#match` on the main site.
