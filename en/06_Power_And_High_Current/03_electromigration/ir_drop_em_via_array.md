# 06-02 ~ 06-05 · IR Drop, Electromigration (EM) & Via Arrays

| Meta | Value |
|---|---|
| Entry ID | 06-02 ~ 06-05 |
| Evidence | `E3` (universal interconnect physics; zero foundry-specific numbers) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Core Equations

- **Metal resistance & IR drop**: $R = R_{\square} \cdot L / W$, $\Delta V = I \cdot R$ (use thick top metals; a 90° bend adds ~0.56 squares).
- **EM minimum width**: $W_{\min,\text{EM}} = I \cdot k / J_{\max}$ (check DC, AC RMS, and Peak limits separately).
- **Via array sizing**: $N = \lceil I \cdot k / I_{\text{via,max}} \rceil$ (prefer square matrices over 1×N chains to prevent front-via current crowding).
