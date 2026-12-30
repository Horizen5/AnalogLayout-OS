# 04-08b · Virtuoso Fluid Guard Ring (FGR) Official FAQ

| Meta | Value |
|---|---|
| Entry ID | 04-08b |
| Evidence | `E3` (*Virtuoso Fluid Guard Ring FAQ*, IC6.1.8, 24p) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Key Takeaways

- FGR is a dynamically evaluated **Fluid PCell** — opening legacy layouts in newer Virtuoso releases may slightly adjust geometry (p.17).
- **Missing corner contacts (IC6.1.5 ISR15+)**: Expected behavior caused by enforcing the smaller `minOppExtension` rule at corners, not a bug (pp.17–18).
- Merging multiple FGRs can produce uneven contact spacing in overlap zones — always inspect merged corners and re-run DRC (p.18).
- Contact dimension reads Cut layer `minWidth` / `maxWidth` from techfile (p.15).
- Always tie guard rings to low-impedance power/ground nets and preserve matching symmetry.
