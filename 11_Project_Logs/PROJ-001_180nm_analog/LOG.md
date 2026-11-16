# LOG · PROJ-001

> 追加式记录。格式见 [`_TEMPLATE/LOG.md`](../_TEMPLATE/LOG.md)。

---

## 2026-11-16 · 建立知识库，把两个悬而未决的问题立项

**背景**：接手旧项目后，发现两个说不清的现象：部分实例坐标不在格点、PCell 有 1nm 级单侧延伸。每次都靠"感觉不对→手动调"，没有依据。

**做法**：建 AnalogLayout OS，把两个现象写成案例，按"已确认事实 / 假设 / 验证方法"拆开；同时把所有拿不准的 PDK 参数挂进待确认清单。

**结果**：形成 [CASE-001](../../cases/CASE-001_mos_instance_grid.md)、[CASE-002](../../cases/CASE-002_gate_single_side_extension.md)，以及 34 条待确认项。**尚未做任何版图修改。**

**判断**：两个问题很可能同源——都指向"我不知道这个 PDK 的 DBU 和 mfg grid 到底是多少"。在拿到这两个值之前，任何对齐操作都是盲动。

**后续**：
1. 先查 PDK 的 DBU / mfg grid（Q-010 / Q-011）
2. 跑 CASE-001 Step 1（只读导出坐标 + 取模统计）
3. 把"多选 / 批量切割"的低效问题转入 [T-001](../../12_Learning_Backlog/items/T-001_batch_select_and_chop.md)
