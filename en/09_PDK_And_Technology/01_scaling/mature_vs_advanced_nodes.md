# Process Scaling: Mature vs. Advanced Nodes

> Source: Archived from original layout technical note `N.04`.

Moving from mature planar processes to advanced nodes shifts the focus of layout work: rule counts explode and secondary physical effects dominate.

| Dimension | 180nm / 55nm | Advanced Nodes |
|---|---|---|
| Dominant matching terms | Random mismatch + gradients | + LOD / WPE / stress effects |
| DRC rules | Hundreds | Thousands + DFM recommended rules |
| Metal layers | 4 – 6 | 10+, strict stacked-via constraints |
| Dummy / Fill | Simple density | Stress-aware fill affecting matching |

> **Takeaway**: On mature nodes you can largely "draw by the rules and ship". On advanced nodes, **stress and fill impacts on device behavior** must be treated as design variables and aligned with circuit engineers during floorplanning.
