# 04-04 / 04-05 · Common Centroid & Interdigitation

| Meta | Value |
|---|---|
| Entry ID | 04-04 / 04-05 |
| Evidence | `E3` (universal analog IC layout physics, ref. Alan Hastings) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Key Principle

**Interdigitation** breaks local variation and 1-D gradients; **Common Centroid** aligns geometric centroids to cancel **first-order linear process/thermal/stress gradients**. Neither can rescue asymmetric routing or missing dummy boundaries.

```text
1-D Common Centroid:  [D] [A] [B] [B] [A] [A] [B] [B] [A] [D]
2-D Cross-Quad:
   [D]  [A]  [B]  [D]
   [D]  [B]  [A]  [D]
```

## Four Rules to Verify Together

1. **Same orientation** for all matched fingers.
2. **Same current flow direction** where applicable.
3. **Balanced granularity** so routing resistance does not dominate.
4. **Uniform dummy boundary** (surround outer edges to match STI/etch/WPE environment).
