# PROJ-001 · 180nm Analog Block Project (In Progress)

> This card records **confirmed facts only**. All unknown items are marked `⚠️ TBD`—no guessing.

---

## Basic Information

| Item | Details |
|---|---|
| Project ID | PROJ-001 |
| Project Name | 180nm Analog / Mixed-Signal Blocks (PLL-class) |
| Timeline | In progress (start date ⚠️ TBD) |
| Role | Junior Layout Engineer, responsible for block-level layout (exact blocks ⚠️ TBD) |
| Status | 🟡 In progress |

## Technical Environment

| Item | Details | Confirmation Status |
|---|---|---|
| Process Node | 180nm | ✅ |
| Metal Stack | Two-layer aluminum (2P2M) | ✅ (foundry name redacted per §10; not stored in repo) |
| PDK Name / Version | | ⚠️ TBD → Q-004 |
| Virtuoso Version | Layout XL | ⚠️ Version number TBD → Q-001 |
| Calibre Version | DRC / LVS / RVE | ⚠️ Version number TBD → Q-002 |
| DBU | | ⚠️ TBD → Q-010 |
| Manufacturing Grid | | ⚠️ TBD → Q-011 |
| Edit Snap Grid | 0.005 μm | ✅ (source TBD → Q-012) |

## Scope

Circuit blocks covered by the project (from initial requirements; exact ownership pending):

PLL, PFD, Charge Pump, Bandgap, VCO, Current Mirror, Divider, DFF, XOR

**Blocks I Own**
- [ ] ⚠️ TBD

## Deliverables

| Deliverable | Requirements | Status |
|---|---|---|
| GDS | | ⬜ |
| Netlist | | ⬜ |
| DRC Report | | ⬜ |
| LVS Report | | ⬜ |
| Version Log | | ⬜ |

## Key Constraints

- 🟣 Company flow and delivery standards: ⚠️ TBD → Q-030 / Q-031
- 🔶 180nm PDK design rules and grids: ⚠️ TBD → Q-004 / Q-011

## Known Challenges

| # | Challenge | Impact | Tracking |
|---|---|---|---|
| 1 | Some MOS instances in the legacy project sit off the 0.005 grid yet still pass DRC | Unclear compliance; manual one-by-one realignment is slow | [CASE-001](../../cases/CASE-001_mos_instance_grid.md) |
| 2 | MOS PCell gate shows a 0.001 μm single-side extension | Unknown source: possibly rounding, parameter, or process bias | [CASE-002](../../cases/CASE-002_gate_single_side_extension.md) |
| 3 | Low efficiency in multi-select and batch chop operations | Shift-clicking wires one by one is time-consuming | [T-001](../../12_Learning_Backlog/items/T-001_batch_select_and_chop.md) |

## Related

- Log: [LOG.md](LOG.md)
- Retrospective: [REVIEW.md](REVIEW.md) (to be filled after project completion)
- Open Questions Master Table: [OPEN_QUESTIONS.md](../../OPEN_QUESTIONS.md)
