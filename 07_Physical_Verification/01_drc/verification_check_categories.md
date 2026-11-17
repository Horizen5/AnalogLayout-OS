# 物理验证检查项与错误类型全景（DRC 规则族 / LVS 错误族 / 其他验证）

> 状态：🟡 draft

| 项 | 内容 |
|---|---|
| 适用工具版本 | ⚠️ 待确认 → Q-002（**术语以 Calibre / SVRF 体系为主**；Assura、PVS、ICV、Innovus 内建验证等工具的规则名、报告字段、开关名不与之通用 → Q-063） |
| 适用 PDK | 🔶 强依赖：哪些规则被写进 deck、规则数值、是否单独跑 antenna / density / grid 检查，全部随 PDK 与公司 flow 变 → Q-004 / Q-013 |
| 证据来源 | 物理验证通用概念与错误分类（E3，业界通用术语）；本 PDK 的 rule deck 内容、runset 配置、报告格式均未取得，未做任何实测 |
| 证据等级 | E3（概念与分类）／ E5（本项目 deck 具体覆盖范围，未验证） |
| 验证日期 | 未验证（本篇是概念索引，不是本环境跑出来的报告解读） |
| 相关案例 | [CASE-001](../../cases/CASE-001_mos_instance_grid.md)（DRC 通过 ≠ 制造格点合规） |
| 修改记录 | 2026-11-17 · 初稿 · 补齐 DRC/LVS 检查项与错误类型清单，明确"工具/规则/流程"三处不可外推 |

## 1. 名称

物理验证检查项与错误类型全景

## 2. 英文名称与缩写

Physical Verification Check Categories and Error Types（DRC / LVS / ERC / PEX / Antenna / Density / EM-IR / Signoff）

## 3. 定义

把"验证"拆成三张互不替代的清单：**DRC 的规则族**（查几何合不合法）、**LVS 的错误族**（查版图与原理图一不一致）、**其他验证项**（查电气、寄生、可靠性与签核）。本篇给出每张清单的条目、含义与边界，**不提供任何规则数值**。

## 4. 工作原理

### 4.1 DRC 规则族（Geometry Rule Families）

> DRC 的输入是**几何**，输出是"某层图形违反某条规则"。它不知道 net，也不知道电路功能。

| 规则族 | 查什么 | 典型触发情形 | 容易误判的地方 |
|---|---|---|---|
| **Width** | 单条图形的最小/最大宽度 | 细线、窄 poly、窄有源区 | 最大值规则（max width）常被忽略，会触发 slot / 密度类后续处理 |
| **Spacing** | 同层（或指定层对）图形间距 | 两线靠太近、线到拐角、不同 net 间距更严 | 同 net 与不同 net 的间距要求可能不同；**DRC 不认识 net，靠层与标记区分** |
| **Enclosure** | 一层包住另一层的余量（如 metal 包 via、contact 包 active） | via 靠近金属边缘、contact 出头不足 | 与 Extension 容易混；Enclosure 是"四周包住"，Extension 是"某一方向伸出" |
| **Extension** | 某图形超出另一图形的伸出量（如 poly 伸出 active 的 end cap） | gate end cap 不足 | 方向性强，见 [CASE-002](../../cases/CASE-002_gate_single_side_extension.md) 的符号基准讨论 |
| **Overlap** | 两图形的重叠量（要求"必须叠多少"或"不许叠"） | 层间对准、implant 覆盖有源区 | 与"图形相邻"无关：相邻不等于重叠 |
| **Notch** | 图形凹口的最小宽度/深度 | 走线拐弯内凹、多边形缺口 | 与 Spacing 的区别：Notch 是**同一个图形内部**的凹口 |
| **Area** | 单图形最小/最大面积 | 过小的 contact/metal 岛 | 常与 Width 联合判定；面积够不代表宽度够 |
| **Density** | 某层图形在窗口内的面积占比 | 局部过疏/过密，影响 CMP | **全局达标 ≠ 每个窗口达标**；多与 Density Fill 配套 |
| **Via / Cut** | via 尺寸、间距、阵列、堆叠、与金属的 enclosure | via 太密、叠孔未对齐、缺 enclosure | 有的 deck 把 via 规则并入 Enclosure/Spacing，不单列 |
| **Well / Implant** | 阱与注入层的宽度、间距、覆盖、不同电位阱的间距 | 阱间距不足、implant 没盖住有源区 | **阱的间距规则与有源区的 STI 间距规则是两套**，见 [Nwell 电位隔离](../../04_Layout_Optimization/03_isolation/nwell_potential_isolation.md) |
| **Antenna** | 金属/多晶面积与栅氧面积之比（antenna ratio） | 长金属直接连到栅，未加跳线或保护二极管 | 有的 flow 在 DRC 里查，有的单独跑 antenna check；**位置随 flow 而变** |
| **Latch-up** | 保证寄生可控硅不被触发的间距/tap 规则 | well tap 距有源区太远、缺 guard ring | **Latch-up 通常不是一条独立"规则"**，而是 tap 间距、阱间距、guard ring 等若干规则共同保证的可靠性目标；是否单列、名叫什么，依 deck 而定 |
| **Grid / Off-grid** | 坐标是否为 mfg grid 整数倍 | 导入数据、非格点移动 | **很多 deck 根本不查**，这正是 [CASE-001](../../cases/CASE-001_mos_instance_grid.md) 的核心风险 → Q-013 |

> ⚠️ 上表是**规则族的通用含义**，不是本 PDK 的 deck 目录。某族在本项目是否存在、叫什么名字、数值多少，一律查 rule deck / PDK 文档（Q-004）。**不要把不同 foundry、不同 EDA 工具的规则名当成同一套东西。**

### 4.2 LVS 错误族（LVS Error Types）

> LVS 的输入是**两个网表**（原理图/source netlist 与版图提取 netlist），输出是"连接关系与器件是否一致"。

| 错误族 | 报告里通常长什么样 | 常见根因 |
|---|---|---|
| **Open** | 某 net 在版图里断成两段 | 少画一段金属、via 漏打、abutment 被拉开（见 CASE-001） |
| **Short** | 两个本该独立的 net 被合并 | 不同 net 的 DIFF 连成一片、不同电位阱合并、金属误搭接 |
| **Device Mismatch** | 器件类型/连接对不上 | NMOS 画成 PMOS、端子接反、衬底接错 net |
| **Missing Device** | 原理图有、版图没有 | 器件漏画、被 flatten 后不识别、被 filter 掉 |
| **Extra Device** | 版图有、原理图没有 | 多画了器件、dummy 被错误识别为功能器件、提取出寄生管 |
| **Port Mismatch** | 端口数量/名字对不上 | pin label 与 schematic terminal 名不一致（大小写、总线位、全局名 `vdd!`）；见 [Fly Pin 条目](../../05_Routing_System/06_pin_access/fly_pin_placement.md) §8 |
| **Net Mismatch** | net 归并/拆分关系不一致 | label 打错、同名不同 net、层次端口未正确传递 |
| **Property Mismatch** | 器件属性对不上 | **提取出的 W/L、R、C、area/perimeter、m** 与 source netlist 不一致；最典型是 W/L 差一点 |
| **Parameter Mismatch** | 参数/模型层面的差异 | 更广义：模型参数、仿真参数、PCell 参数在网表里的表达不一致 |

> ⚠️ **Property 与 Parameter 的分界不是跨工具通用的。** 上表给的是实用区分（前者 = 器件提取属性，后者 = 更广义的参数表达），但**具体哪一类报错、字段叫什么、是否参与比对，完全由本工具的 LVS rule file 决定**（→ Q-063）。不要拿 Calibre 的 "property error" 去套别的工具的报告字段。

> ⚠️ **W/L 一致只是起点**（README 纪律 D2）。寄生、栅电阻、应力/邻近效应、匹配关系都不在 LVS 的比对范围里，详见 CASE-002 §5 Step 6。

### 4.3 其他验证内容（Other Verification Items）

| 项 | 做什么 | 与 DRC/LVS 的边界 | 依赖 |
|---|---|---|---|
| **ERC** | 悬空节点、电源短路、浮空阱/body 未接、多驱动 | 看**电气拓扑**，不看几何规则；部分检查是可选开关 | 🔶 deck / 开关 |
| **PEX** | 从版图提取 R/C（有的含 L、耦合电容）生成后仿网表 | 是"提取"不是"比对"；精度与 corner 影响后仿结论 | 🔶 Q-034 |
| **Antenna Check** | 天线比、跳线/保护器件检查 | 见 §4.1 说明：可能并入 DRC，也可能单独跑 | 🔶 flow |
| **Density Fill** | 插入/校验填充图形以满足密度 | Fill 会**改变寄生**，填完要重跑 DRC/LVS/PEX | 🔶 PDK |
| **EM / IR** | 电流密度、压降、电迁移 | 需要电流信息，DRC/LVS 都没有 | 🔶 06 模块 |
| **Runset / Rule Deck** | 一次运行的配置 vs 规则集合本身 | 详见 [工件与易混淆概念](../06_calibre_runset/verification_artifacts_and_confusions.md) | 🔶 Q-063 |
| **SPICE Netlist** | 电路的文本网表（source / extracted / 后仿） | 是**数据**，不是**规则** | 🔶 |
| **Device Filtering** | LVS 比对阶段对器件的忽略/合并/等价处理 | 是**比对行为**，不改版图也不改原理图；可能掩盖真实错误 | 🔶 Q-063 |
| **RVE** | 结果可视化定位（坐标、层、高亮） | 只是**看结果的界面**，不是一次验证 | 🔷 Q-002 |
| **Signoff** | 汇总全部检查项、版本、waiver，判定能否交付 | 是**流程结论**，不是某一次跑批 | 🟣 Q-032 / Q-056 |

## 5. 为什么需要

- "DRC 干净"和"LVS 干净"是两句**有前提**的话。不知道检查项清单，就无法回答"到底查了什么、没查什么"。
- 报错名字相近时，处置方向完全相反：`Missing Device` 要回去补版图，`Property Mismatch` 可能只是提取模型/尺寸问题，`Device Filtering` 掩盖的错误则要先关掉 filter 再看。
- 这是给 07 模块后续 9 个条目（07-01 ~ 07-09）提供统一的术语底座，避免每个条目各自造一套叫法。

## 6. 适用场景

**该用**

- 拿到一份 DRC/LVS 报告，先按错误族归类，再决定查版图还是查网表/设置
- 接手新 PDK / 新工具，核对"这次 flow 到底跑了哪些检查"
- 写验证 checklist、做 signoff 汇总时逐项打勾

**不该用**

- 拿这张表去推断本 PDK 的具体规则数值（表里没有，也不该有，见 §10 脱敏红线）
- 把某个工具的报告字段直接当成另一个工具的字段

## 7. Virtuoso / Calibre 实际操作

> ⚠️ 以下步骤只描述**判读顺序**，不含菜单路径与命令；本项目工具版本未记录 → Q-002。

**Step 1 · 先确认"跑的是哪一套"**：记录 deck 名称与版本、runset 文件、输入数据（GDS/OASIS + source netlist）、主要开关、运行时间。没有这五项，"通过"不可复现。

**Step 2 · DRC 报告按规则族归类**：把每条违规映射到 §4.1 的某一族，统计各家族数量。同族集中出现通常指向同一个版图根因。

**Step 3 · LVS 报告按错误族归类**：先看 Open/Short/Port/Net（连接层），再看 Missing/Extra/Device（器件层），最后看 Property/Parameter（参数层）。**顺序不能反**——连接错了，参数比对没有意义。

**Step 4 · 核对有没有"被关掉的检查"**：查 runset 里被注释/关闭的规则、被 filter 的器件、被 waive 的违规。这一步决定"通过"的成色。

**Step 5 · 数据一致性**：确认跑的是**最新导出的**数据、deck 版本与项目要求一致、source netlist 与当前 schematic 一致。

## 8. 常见错误

| 现象 | 原因 | 后果 |
|---|---|---|
| 看到 "DRC clean" 就交付 | 不知道 deck 未含 grid / antenna / TOP 级规则 | 见纪律 D1：无报错 ≠ 满足全部制造要求 |
| LVS 报 property error 就去改 netlist 凑数 | 把"版图尺寸错"当成"网表参数错" | 掩盖真实几何问题，后仿与实测对不上 |
| 用 device filtering 让 LVS 变干净 | 把本应存在的器件过滤掉 | 假通过；流片后才发现少器件 |
| 把 antenna 当成 DRC 里必有的一项 | 不同 flow 放置位置不同 | 漏跑 |
| 把 latch-up 当成一条独立规则去找 | 通常是若干间距/tap 规则的组合 | 找不到"那条规则"，误以为 deck 不检查 |
| 拿 `.sp` 当 LVS 规则文件 | 混淆数据与规则 | 配置错，跑不出结果或跑错规则 |
| 换工具后照抄旧报告字段名 | 不同 EDA 工具字段不通用 | 误读报告 |
| density 只看全局百分比 | 未按窗口检查 | 局部过疏/过密被漏掉 |

## 9. 排查方法

1. **先分层**：连接（Open/Short/Port/Net）→ 器件（Missing/Extra/Device）→ 参数（Property/Parameter）。上层没清，别调下层。
2. **再分流**：几何问题回 01/04/05；网表问题回 schematic；设置问题回 runset / rule file。
3. **查覆盖**：本次跑批有没有关规则、有没有 filter、有没有 waive。
4. **查数据**：GDS/OASIS 是不是最新导出，source netlist 是不是最新 schematic。
5. **查版本**：deck 版本、工具版本、PDK 版本三者是否与项目要求一致。
6. **回归**：任何版图修改后，DRC → LVS → PEX（若涉及寄生）按顺序重跑，不要只重跑报错那一项。

## 10. 验证方法

| 检查 | 做法 | 合格判据 |
|---|---|---|
| 报告可复现 | 用同一 runset + 同一数据重跑 | 违规条目数与坐标一致 |
| 无被掩盖项 | 检视 runset 的关闭规则 / filter / waiver 清单 | 每一项都有明确理由与审批（Q-032） |
| 连接正确 | LVS | 无 Open/Short/Port/Net 类报错 |
| 器件正确 | LVS（**关闭非必要 filter 后**） | 无 Missing/Extra/Device 类报错 |
| 参数正确 | LVS + 提取 netlist 抽样核对 | W/L、R、C 与 schematic 一致，差异可解释 |
| 几何合规 | DRC | 在当前 deck 下无报错（**不等于"合规"**，纪律 D1） |
| 其他项齐全 | signoff checklist | antenna / density / ERC / EM-IR / PEX 逐项有结论或明确"本次不跑"的理由 |

## 11. PDK 或工具版本差异

| 项 | 差异点 | 标注 |
|---|---|---|
| 规则族是否齐备 | 有的 deck 无 grid / antenna / latch-up 专列 | 🔶 Q-013 |
| 规则命名 | Width/Spacing 等中文族名是通用概念，**规则 ID 各 foundry 不同** | 🔶 Q-004 |
| 报告字段与错误分类 | Calibre / Assura / PVS / ICV 不通用 | 🔷 Q-002 / Q-063 |
| Property vs Parameter | 是否区分、名字叫什么，由 LVS rule file 决定 | 🔶 Q-063 |
| Antenna / Density 的位置 | 并入 DRC 还是独立跑，随公司 flow | 🟣 |
| 规则数值 | 各工艺不同，**本库不记录** | 🔶 README §10 |

> **本库约定**：本篇只用通用族名做索引；凡涉及具体规则号、字段、开关、数值，一律写"查本 PDK / 本工具的 rule deck 与文档"，**不跨工具、不跨 PDK 外推**。

## 12. 相关知识链接

- 本库：[验证工件与八组易混淆概念](../06_calibre_runset/verification_artifacts_and_confusions.md)（Runset / Rule Deck / Netlist / Device Filtering / Pass 的边界）
- 本库：[07 模块说明](../README.md)｜[检查项全景](../README.md#检查项全景)
- 本库：[CASE-001](../../cases/CASE-001_mos_instance_grid.md)（DRC 通过 ≠ 格点合规）｜[CASE-002](../../cases/CASE-002_gate_single_side_extension.md)（W/L 相同 ≠ 电学等效）
- 本库：[Nwell 电位隔离](../../04_Layout_Optimization/03_isolation/nwell_potential_isolation.md)｜[不同电位的 DIFF](../../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md)（Short 的两个高频来源）
- 本库：[GLOSSARY §F 验证](../../GLOSSARY.md)｜[OPEN_QUESTIONS Q-002 / Q-013 / Q-063](../../OPEN_QUESTIONS.md)
- 外部：本项目 foundry 的 DRC/LVS rule deck 文档（⚠️ 文件名与章节待补 → Q-004）
