# 07 · Physical Verification

> **解决的问题**：验证不是"跑一下看绿不绿"，而是**判断哪些错必须改、哪些可以放过、哪些是工具在骗你**。
> 本模块的目标是让 signoff 的每一句"通过"都有依据。

---

## 模块目标

- 能独立跑通 DRC / LVS / ERC / PEX，并读懂结果
- 能判断违规的严重性，做分级处置（必改 / 可 waive / 误报）
- 能识别"假通过"：device filtering 掩盖错误、deck 版本不对、数据不是最新的

## 检查项全景

| 检查 | 查什么 | 不查什么 | 常见假通过 |
|---|---|---|---|
| **DRC** | 几何是否满足工艺规则 | 电气正确性、匹配、格点（可能） | deck 不全 / 未含 grid 检查 |
| **LVS** | 版图与原理图连接、器件参数一致 | 匹配、寄生、对称 | device filtering 掩盖并联/合并错误 |
| **ERC** | 悬空节点、电源短路、阱未接 | 几何规则 | 部分 ERC 是可选开关 |
| **Antenna** | 刻蚀电荷积累 | 长期可靠性其他方面 | 只在特定层检查 |
| **PEX** | 提取寄生 | 提取精度是否足够 | corner/频率设置不对 |
| **Density** | 各层图形密度 | 局部均匀性 | 只看全局不看窗口 |
| **EM/IR** | 电流密度与压降 | 动态瞬态（取决于工具） | 用平均电流而非峰值 |

> 规则族与错误类型的逐条含义见 [07-10 检查项与错误类型全景](01_drc/verification_check_categories.md)；Runset / Rule Deck / Netlist / Device Filtering 等工件的辨析见 [07-11 验证工件与八组易混淆概念](06_calibre_runset/verification_artifacts_and_confusions.md)。

## 能力清单

| 能力 | 达标表现 |
|---|---|
| 跑流程 | 独立配置 runset 并成功运行 |
| 读结果 | 能在 RVE 中定位到具体坐标与层 |
| 分级 | 能给出"必改/可waive/误报"的判断及理由 |
| 溯源 | 能判断错误是版图问题还是 netlist/设置问题 |
| 数据管理 | 每次验证有记录：deck 版本、runset、时间、结果 |

## 结果分级（本模块的核心方法）

| 级别 | 判定 | 处置 |
|---|---|---|
| **P0 必改** | 违反硬规则、导致功能错误 | 立即修，修完回归全流程 |
| **P1 需评估** | 违反软规则或边缘规则 | 分析影响，决定修或申请 waiver |
| **P2 可 waive** | 已知可接受、有正当理由 | 记录理由 + 审批 |
| **P3 误报** | 工具/规则误判 | 记录证据，向 foundry 或 CAD 反馈 |

> **waiver 不是"忽略"，是"有记录的接受"**。没有理由和审批的 waiver 等于没做验证。

## 子目录说明

| 目录 | 放什么 |
|---|---|
| `01_drc` | DRC 流程、错误分类、修法 |
| `02_lvs` | LVS 配置、device filtering、常见不匹配 |
| `03_erc_antenna` | ERC、天线效应 |
| `04_pex` | 提取配置、后仿衔接 |
| `05_density_fill` | 密度检查、fill 生成 |
| `06_calibre_runset` | runset 结构、rule deck 组织 |
| `07_rve` | RVE 使用、定位技巧 |
| `08_signoff` | 签核清单、EM/IR 签核、数据归档 |

## 已建条目

完整清单见 [INDEX.md](../INDEX.md#07_physical_verification--物理验证)。已建的是**概念条目**，流程类 07-01 ~ 07-09 仍为 ⬜ todo：

- 🟡 [物理验证检查项与错误类型全景](01_drc/verification_check_categories.md)（DRC 规则族 / LVS 错误族 / 其他验证）
- 🟡 [验证工件与八组易混淆概念](06_calibre_runset/verification_artifacts_and_confusions.md)（含 Ignore / Filter / Reduce / Remove、DRC Pass 与制造合规、LVS Pass 与版图质量）

> 两篇只写**概念与判据**：不写规则数值、不写具体工具命令；涉及字段/开关一律标注"查本 PDK / 本工具文档"（→ Q-063）。新条目已在 [INDEX.md](../INDEX.md) 07 章登记为 07-10 / 07-11。

## 与其他模块的边界

- 几何怎么改 → 01 / 04 / 05
- 规则本身什么意思 → 09（工艺规则索引）
- 脚本批量检查 → 08

## 待确认

| 问题 | 编号 |
|---|---|
| Calibre 版本 | Q-002 |
| DRC deck 是否含 grid 检查 | Q-013 |
| waiver 审批流程 | Q-032 |
| PEX corner 与频率约定 | Q-034 |
| 本 EDA 工具的 LVS 术语与 Calibre/SVRF 是否一致（Ignore/Filter/Reduce/Remove、Property/Parameter 字段、runset 载体） | Q-063 |

## 本模块最容易踩的坑

1. **只跑 DRC 不跑 LVS 就交付**——DRC 干净不代表连接对
2. LVS 报了 "property error" 直接改 netlist 去凑
3. 改了版图但忘了重新导出 GDS，跑的是旧数据
4. device filtering 把并联管合并掉，掩盖了本应发现的错误
5. DRC 通过就认为格点合规（见 CASE-001）
