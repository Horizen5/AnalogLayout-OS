# Exporting APR Boundary and Pins from Virtuoso to DEF Format

> **Status**: 🟡 draft (compiled from public discussions on EDA1024; exact menu names may vary slightly across IC / Innovus versions)
> **Source**: `eda1024.com` layout discussion board `thread-8` (Author: Xinzuobiao, 2026-08-04)

## Applicable Scenarios

In mixed-signal chips where the analog side owns TOP integration or defines sub-block boundaries, the block's `P&R boundary`, port `Pin` coordinates, and power nets (`Special Net`) must be handed off accurately to the digital backend team (e.g., Innovus).

## Basic Flow

1. **Draw the APR boundary**: In Virtuoso, use `Create -> P&R objects -> P&R boundary` to define the physical outline of the block.
2. **Create Pins properly**:
   - First draw a rectangular metal shape (`rectangle shape`), then generate a formal `Pin` object via `Create -> Pin`;
   - **Avoid** using only plain `shape + label` as a substitute, otherwise port information may be lost when exporting DEF.
3. **Export DEF**: Use `File -> Export -> DEF...` to write out the `.def` file.
4. **Import on the digital side**: Run `defIn xxx.def` in Innovus to read in the boundary and port coordinates.

## Checklist

- After import on the digital side, verify that each Pin's metal layer, direction, and port name match the netlist;
- Verify that the coordinate origin and `Manufacturing Grid` are aligned to prevent downstream off-grid DRC violations.
