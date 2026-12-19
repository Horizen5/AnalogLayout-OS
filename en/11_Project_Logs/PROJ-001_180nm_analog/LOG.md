# LOG · PROJ-001

> Append-only log. Format follows [`_TEMPLATE/LOG.md`](../_TEMPLATE/LOG.md).

---

## 2026-11-16 · Created Knowledge Base and Filed Two Open Issues

**Context**: After inheriting an older project, two unexplained issues appeared: some instance coordinates sit off-grid, and MOS PCells exhibit a ~1 nm single-side gate extension. Previously, every occurrence was handled by "looks wrong → nudge manually" without hard evidence.

**Action**: Built AnalogLayout OS and documented both observations as structured cases split into "Confirmed Facts / Hypotheses / Verification Steps," while logging every uncertain PDK parameter into the open questions list.

**Result**: Created [CASE-001](../../cases/CASE-001_mos_instance_grid.md), [CASE-002](../../cases/CASE-002_gate_single_side_extension.md), and 34 open questions. **No layout modifications have been made yet.**

**Assessment**: Both issues likely share the same root cause—uncertainty over this PDK's exact DBU and manufacturing grid. Until those two values are confirmed, any realignment edit is guesswork.

**Next Steps**:
1. Confirm the PDK's DBU and manufacturing grid (Q-010 / Q-011)
2. Run CASE-001 Step 1 (read-only coordinate dump + modulo statistics)
3. Move the "multi-select / batch chop" efficiency issue into [T-001](../../12_Learning_Backlog/items/T-001_batch_select_and_chop.md)
