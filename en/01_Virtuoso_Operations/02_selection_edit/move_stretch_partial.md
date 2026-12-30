# 01-03 · Move vs. Stretch vs. Partial Select

| Meta | Value |
|---|---|
| Entry ID | 01-03 |
| Evidence | `E3` (Cadence Virtuoso IC6.1.8 & VLS L FAQ p.8) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Summary

- **`Move` (`m`)**: Translates the whole object without altering shape dimensions.
- **`Stretch` (`s`)**: Pulls selected edges/vertices to change size (PCells only stretch via handles).
- **`Partial Select` (`F4`)**: Controls whether box-selection grabs an edge/vertex or the entire shape.
- **VLS L FAQ p.8 tip**: If stretching a path still drags an overlapping rectangle even with `Maintain Connections` off, check **`Keep Wires Connected To`** in the Stretch form.
- In **Schematics**, `m` is `schHiStretch()` (keeps wires) and `Shift+M` is `schHiMove()` (disconnects).
