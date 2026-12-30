# 04-06 / 04-07 · Differential Pair & Current Mirror Layout Practices

| Meta | Value |
|---|---|
| Entry ID | 04-06 / 04-07 |
| Evidence | `E3` (universal analog IC layout physics, ref. Alan Hastings) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Differential Pair Checklist

- Equal length, layer, corners, via count, and neighbor coupling on `IN+`/`IN-` and `OUT+`/`OUT-`.
- Symmetric tail-current extraction from the array center.
- Continuous symmetric well/guard ring around both devices.
- Place away from hotspots; orient the symmetry axis toward any unavoidable heat source.
- Verify extracted parasitics (`C_in+` vs `C_in-`, `C_out+` vs `C_out-`) in PEX.

## Current Mirror Checklist

- Build ratios using **unit devices** instead of scaling a single device's `W`.
- Add outer dummies even for `B B A B B` style arrays.
- Evaluate source-rail IR drop carefully on high-ratio or high-current mirrors.
- Balance abutment area savings against routing symmetry.
