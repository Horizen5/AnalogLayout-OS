# 01-06b · Layout XL Synchronous Clones

| Meta | Value |
|---|---|
| Entry ID | 01-06b |
| Evidence | `E3` (*VLS XL User Guide* IC6.1.8, pp.327–331) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Key Points

- Enable **`Synchronized Family`** on the Generate Clones form so edits to one member automatically propagate to all members in the clone family (p.327).
- Dummy devices (flagged via `physOnly` or ignored connectivity properties) are cloned and synchronized automatically as `Ix` (p.328).
- **Watch out for Synchronous Mutants (p.329)**: When `Exact Connectivity` is `false`, mutant targets may have partial nets — all source routing shapes are still copied, so always clean up stray partial-net shapes and re-run Check Against Source / LVS.
