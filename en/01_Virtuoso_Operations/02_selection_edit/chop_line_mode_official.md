# 01-03b · Chop Command: Rectangle / Line / Polygon Modes & Pitfalls

| Meta | Value |
|---|---|
| Entry ID | 01-03b |
| Evidence | `E3` (*VLS L User Guide* IC6.1.8 pp.451–454; *VLS SKILL Ref* pp.128–129, 347) |
| Status | 🟢 verified (closes `Q-040`) |
| Updated | 2026-12-30 |

## Key Conclusion

**IC6.1.8 natively supports Chop `line` mode** to cut multiple selected parallel lines in one stroke. Limitations:

1. **Cannot chop pins** — use `Reshape` (`Shift+R`) or `Stretch` (`s`) instead (SKILL Ref p.347).
2. **ROD objects lose ROD attributes and alignments** when chopped (L UG p.451).
3. Diagonal/anyAngle line chop converts **paths into polygons** (L UG p.453).
4. **Instances** cannot be partially chopped; **vias** only support rectangular chopping (pp.451, 454).

## Steps (L UG p.452)

1. Invoke `Edit → Basic → Chop` (`Shift+C`).
2. Press `F3` to open the Chop form.
3. Choose `Chop Shape`: `line` (or `rectangle` / `polygon`) and set `Snap Mode`.
4. Select one or multiple target shapes and draw the cut line across them.

```skill
leHiChop([ w_windowId ]) => t / nil
leChopShape(d_shapeId l_points g_closed [g_remove] [x_sides]) => l_newShapes / nil
```
