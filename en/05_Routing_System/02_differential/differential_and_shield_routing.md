# 05-02 / 05-03 · Differential & Shielded Routing Principles

| Meta | Value |
|---|---|
| Entry ID | 05-02 / 05-03 |
| Evidence | `E3` (universal analog IC routing principles) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Five Rules for Differential Nets

1. Equal length, width, and spacing throughout the pair.
2. Same metal layers and identical via counts at symmetric positions.
3. Identical neighbor environment (add balanced dummy/ground guard wires if asymmetric).
4. Symmetric 45° corners or T-junctions.
5. Strictly 90° orthogonal crossings over sensitive or aggressor lines.

## Shielding

- Side shields (`GND | Sig | GND`) or full sandwich shields (top + bottom + sides).
- Always tie shields to a quiet low-impedance ground periodically — **never leave a shield floating**.
