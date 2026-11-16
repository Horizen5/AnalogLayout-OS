# PROJ-001 · 180nm 模拟模块项目（进行中）

> 本卡只写**已确认的事实**。未知项一律标 `⚠️ 待确认`，不猜。

---

## 基本信息

| 项 | 内容 |
|---|---|
| 项目编号 | PROJ-001 |
| 项目名称 | 180nm 模拟 / 混合信号模块（PLL 类） |
| 起止时间 | 进行中（起始 ⚠️ 待填） |
| 我的角色 | 初级版图工程师，负责模块级 Layout（具体模块 ⚠️ 待填） |
| 状态 | 🟡 进行中 |

## 技术环境

| 项 | 内容 | 确认状态 |
|---|---|---|
| 工艺节点 | 180nm | ✅ |
| 接触工艺 | 二层铝（2P2M） | ✅（厂商名按 §10 脱敏，不入库） |
| PDK 名称 / 版本 | | ⚠️ 待确认 → Q-004 |
| Virtuoso 版本 | Layout XL | ⚠️ 版本号待确认 → Q-001 |
| Calibre 版本 | DRC / LVS / RVE | ⚠️ 版本号待确认 → Q-002 |
| DBU | | ⚠️ 待确认 → Q-010 |
| Manufacturing Grid | | ⚠️ 待确认 → Q-011 |
| 编辑 Snap Grid | 0.005 μm | ✅（来源待确认 → Q-012） |

## 范围

项目涉及的电路模块（来自初始需求，具体分工待补）：

PLL、PFD、Charge Pump、Bandgap、VCO、Current Mirror、Divider、DFF、XOR

**我负责的模块**
- [ ] ⚠️ 待填

## 交付物

| 交付物 | 要求 | 状态 |
|---|---|---|
| GDS | | ⬜ |
| Netlist | | ⬜ |
| DRC 报告 | | ⬜ |
| LVS 报告 | | ⬜ |
| 版本记录 | | ⬜ |

## 关键约束

- 🟣 公司流程与交付规范：⚠️ 待确认 → Q-030 / Q-031
- 🔶 180nm PDK 的规则与格点：⚠️ 待确认 → Q-004 / Q-011

## 已知难点

| # | 难点 | 影响 | 立项 |
|---|---|---|---|
| 1 | 旧项目部分 MOS 实例坐标不在 0.005 格点，DRC 仍通过 | 不确定是否合规；人工逐个调整效率低 | [CASE-001](../../cases/CASE-001_mos_instance_grid.md) |
| 2 | MOS PCell 的 Gate 单侧多出 0.001μm 延伸 | 来源不明，可能是取整、参数或工艺偏置 | [CASE-002](../../cases/CASE-002_gate_single_side_extension.md) |
| 3 | 多选与批量切割效率低 | 逐根 shift 点选，耗时 | [T-001](../../12_Learning_Backlog/items/T-001_batch_select_and_chop.md) |

## 相关

- 日志：[LOG.md](LOG.md)
- 复盘：[REVIEW.md](REVIEW.md)（项目结束后写）
- 待确认总表：[OPEN_QUESTIONS.md](../../OPEN_QUESTIONS.md)
