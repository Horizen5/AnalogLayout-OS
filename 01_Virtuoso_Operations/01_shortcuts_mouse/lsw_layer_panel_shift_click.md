# LSW 图层列表：Shift + 左键与三个"层"概念的分界

> 状态：🟡 draft

| 项 | 内容 |
|---|---|
| 适用工具版本 | IC6.1.8（该版本 LSW 已并入 **Palette Assistant**，图层在 `Layers` 面板）🔷；更早版本为独立 LSW 窗口，列布局不同 → Q-001 |
| 适用 PDK | 与 PDK 无关（交互机制）；可见层清单随 techfile 的 valid 属性变化 🔶 → Q-004 |
| 证据来源 | 官方手册 `Virtuoso Layout Suite L User Guide`（IC6.1.8, 2018-10）§Palette Assistant，pp.137–142（Scope / Active Layer / Control Buttons / Edit 工具条原文）；**Shift + 左键在 LSW 上的语义在该手册中无描述**（全文检索 shift-click 仅命中对象选择类操作）；手势本身为本项目环境实测，效果待复现 |
| 证据等级 | E3（面板结构、AV/NV/AS/NS、v/m 列、invalid 标红、LSW Info 存取）；E4（Shift + 左键实测观察，未独立复现）；E5（"不同版本行为一致"的推断） |
| 验证日期 | 未验证（Shift + 左键的确切语义待复现 → Q-059；面板结构与批量按钮已按手册核对） |
| 相关案例 | — |
| 修改记录 | 2026-11-17 · 补用户实测"显示效果选择/调整"描述与 §4.5 逐项回答 · 强调显示颜色变化≠图层变化<br>2026-11-17 · 初稿 · 把"实测手势"与"手册可证语义"分开记录，未复现项登记 Q-059 |

## 1. 名称

LSW 图层列表操作（Layer Selection Window / Layers 面板）

## 2. 英文名称与缩写

Layer Selection Window (LSW)；IC6.1.8 中位于 Palette Assistant 的 **Layers** 面板

## 3. 定义

LSW 是版图窗口旁那张"所有层"的清单，控制三件事：**哪些层看得见（visible）、哪些层选得中（selectable）、哪个层是当前绘制层（active）**。

它**只是显示与交互状态**，不改变数据库里的任何几何。

> 版本提示：IC6.1.8 里这个面板叫 `Layers`（属 Palette Assistant），老版本/老教程里叫 LSW。同一功能，两套叫法，不要以为是两个东西。

## 4. 工作原理

### 4.1 面板的四组控件（手册原文结构）

| 组 | 控件 | 作用 | 对应 SKILL（手册给出） |
|---|---|---|---|
| **Scope** | `Valid` / `Used` / `Routing` | 过滤"列表里显示哪些层"：只显示有效层 / 只显示已有 shape 的层 / 只显示布线层 | — |
| **Active Layer** | 当前层名 + 历史 | 显示当前绘制层；**保留最近 10 个 active layer 的历史** | — |
| **Control Buttons** | `AV` / `NV` / `AS` / `NS` | 全可见 / 全不可见 / 全可选 / 全不可选 | `pteSetAllVisible`、`pteSetNoneVisible`、`pteSetAllSelectable`、`pteSetNoneSelectable` |
| **Edit** | `Member` / `Validity` | 显示 `m`（是否属于当前 layer set）与 `v`（是否为 techfile 认可的有效层）两列 | `pteSetLayerSetMember`、`pteEditLayerSet` 等 |

**批量按钮有三档作用范围**（这点最容易忽略）：下拉里三个选项分别作用于

1. 当前**面板里显示**的层（配合 Filter 用，例如过滤 `metal` 后点 `NS` = 只关金属的可选）
2. 当前 **layer set** 的全部层（与面板显示无关）
3. **techfile** 的全部层

### 4.2 `v` 与 `s` 不是一回事

| 状态 | 含义 | 关掉会怎样 |
|---|---|---|
| **visible（可见）** | 画不画出来 | 看不见，但仍在库里；**照样参与 DRC/LVS** |
| **selectable（可选）** | 能不能被点中/框选 | 选不中、改不了，但照样被 DRC/LVS 看见 |
| **valid（有效，`v`）** | techfile 是否承认这个 layer-purpose 组合 | 无效组合在面板中**标红**，且**不能设为 active layer**（手册明确：invalid 层上无法有效创建图形） |

这三者的独立性，正是 §8 里大半错误的来源。

### 4.3 状态的持久化

面板的 visible / selectable 设置可以**存成 LSW Info 文件**（`Palette` 菜单的 `Save – LSW Info` / `Load – LSW Info`，手册 pp.170–171）。所以"我这边看得见、他那边看不见"往往不是数据问题，是**装载了不同的 LSW Info**。

### 4.4 Shift + 左键：本环境实测，语义待确认

| 项 | 记录 |
|---|---|
| 操作 | 在左侧图层列表上 **Shift + 左键点击** |
| 环境 | 本项目 layout 环境（Virtuoso Layout Suite，版本号待补 → Q-001），2026-11 实测可用 |
| 与普通左键的差别 | 普通左键点层名 = **切换 active layer**（当前绘制层）；Shift + 左键在**用户当前环境实测**表现为"**图层显示效果的选择或调整**"，属于另一类状态操作（不改变当前编辑几何） |
| 实测来源 | 用户 2026-11 在本项目 layout 环境实测：**在左侧 LSW 图层列表中 Shift + 鼠标左键点击图层，可进行图层显示效果的选择或调整**。本条为 **E1 观察**，仅代表当前环境；具体作用于 visible / selectable / active / 颜色中的哪一维**待复现** |
| 手册支持 | **无。** `Layout Suite L User Guide`（1748 页）全文检索 shift-click 只命中"选择对象时追加选择"，**没有** LSW 上的 Shift 语义描述 |
| 结论 | 记为**用户当前环境实测快捷操作**，语义未定 → **Q-059**；**其他 Virtuoso 版本 / ISR 待验证，不得外推**。在拿到复现结果前，**不写进操作建议**，只作为观察登记 |

**为什么不在手册里也要记**：这类未文档化的手势一旦生效，会改变"我以为当前层是 M1"这种前提判断；记下来 + 标未验证，比忘掉安全。

**复现协议（2 分钟，任何人都能做）**：

1. 打开一个含多层几何的 cell（例如 `E0X20_08_lay`）
2. 截图记录面板中若干行的 visible / selectable 状态
3. 对某一行做**普通左键** → 记录：是否变成 active layer？v/s 是否变化？
4. 再做 **Shift + 左键** → 记录：active layer 是否变化？v/s 是否变化？变化范围是这一行、这一组、还是全部？
5. 在画布上画一条短线 → 看它落在**哪一层**（这是判断 active layer 的唯一硬证据）
6. 把结果回填本节，并关闭 Q-059

### 4.5 逐项回答：这个手势到底改了什么

> ⚠️ **特别强调（本节唯一必须记住的一句）**：**显示颜色 / 显示效果发生变化，不代表真实版图图层发生变化。**
> LSW / Layers 面板管的是"怎么看"，不是"数据是什么"。颜色变了、某层看不见了、某层被设为不可选了，数据库里的几何与 layer/purpose **一个字节都没改**。

| 问题 | 回答 | 依据 / 待验证点 |
|---|---|---|
| **该操作的实际用途** | 用户实测为"图层显示效果的选择或调整"，属于**显示 / 交互状态**层面的操作 | E1（当前环境实测）；具体落在哪一显示维度**待复现** → Q-059 |
| **与普通左键的区别** | 普通左键切换 active layer（当前绘制层）；Shift + 左键是另一类状态操作，且**不改变当前编辑几何** | E1 + 手册对 active layer 的描述 |
| **是否涉及图层显示颜色或可见性** | 用户观察到的是"显示效果"变化，**可能**落在颜色 / 可见性 / 可选性上；但**目前不能确定具体是哪一维** | ⚠️ 待复现：按 §4.4 复现协议第 3–5 步逐维记录 → Q-059 |
| **是否会改变实际 Layer Purpose** | **不会。** Layer / Purpose 是图形的固有属性，由创建时决定；面板操作不写数据库 | 通用数据模型；可用 §10「画短线读属性」验证 |
| **是否会影响 Technology File** | **不会。** techfile 定义层清单、颜色/填充模板、valid 属性、DBU 等；面板状态只存在会话内存 / LSW Info 文件 | §7 Step 1；改 techfile 是另一条完全不同的操作路径 |
| **是否会影响 Layer Mapping** | **不会。** layer map 是 GDS/OASIS 导出导入时的层号对照，由 Stream Out / In 指定 | §7 Step 1 |
| **是否影响 DRC / LVS / GDS 结果** | **不会。** 验证工具读数据库，不读显示状态 | §8 / §10（关掉所有层显示后跑 DRC，报错数不变） |
| **不同 Virtuoso 版本是否有差异** | **很可能有。** IC6.1.8 的面板已并入 Palette Assistant 的 Layers 面板，老版本为独立 LSW 窗口；手册未描述该 Shift 手势 | 🔷 Q-001 / Q-059；**其他版本一律待验证** |

**版本标记**：本节所有 Shift + 左键相关描述均为 **用户当前环境实测（2026-11）**，**其他 Virtuoso 版本 / ISR 未验证，不得外推**。复现结论回填 §4.4 后再关闭 Q-059。

> 与 §7 Step 1 的"显示 / 映射 / 定义"三分法对应：这个手势即使生效，也只落在**最外层（Layer Display）**，碰不到 Layer Mapping，更碰不到 Technology Definition。这正是"显示变了 ≠ 图层变了"的结构性理由。

## 5. 为什么需要

- **选区精度**：框选误选相邻层，本质是 selectable 没管住，不是手抖。
- **视觉降噪**：几十层叠在一起看不清结构，visible 是唯一低成本的降噪手段。
- **出图/交付**：截给同事看的图、交付评审的图，都靠这一层状态。
- **防误判**：把"隐藏"当"删除"、把"不可选"当"不存在"，是新手最常见的自伤。

## 6. 适用场景

**该用**

- 改某一层之前，先只让该层 selectable，避免误改
- 检查 DRC 报错位置时，临时只显示相关层
- 对照几何时快速在两个层组合间切换（存成两套 LSW Info）

**不该用 / 无效**

- 想"排除某层不参与 DRC/LVS" → **做不到**，检查看的是数据库，不是显示
- 想改层的物理属性（颜色/线型/是否有效） → 那是 techfile，不是面板
- 想改导出时的层号 → 那是 layer map，不是面板

## 7. Virtuoso / Calibre 实际操作

### Step 1 · 认清三个"层"概念（本节是全文核心）

| 概念 | 中文 | 它到底是什么 | 存在哪 | 改错的后果 | 可逆性 |
|---|---|---|---|---|---|
| **Layer Display** | 层显示 | 面板上的 visible / selectable / active 状态 | 会话内存 + 可选的 LSW Info 文件 | 看不见、选不中、画错层；**数据本身不变** | 完全可逆，重开即可 |
| **Layer Mapping** | 层映射 | 导出/导入 GDS/OASIS 时，**layer number : datatype** 与 **layer name : purpose** 的对照 | stream 的 layer map 文件（`Stream Out` / `Stream In` 时指定） | 图形被写到**错误的层号**；流片拿到错层；回读后"图没了/多出一层" | 需重导，已交付的 GDS 要重做 |
| **Technology Definition** | 工艺定义 | techfile 里的层清单、purpose、valid 属性、颜色/填充、DBU 与 userUnit、物理规则 | `techfile.tf`（PDK 提供） | 全库基线变化；valid 判定、格点、层属性全变 | **几乎不可逆**，且影响所有引用该 techfile 的库 |

一句话记法：

> **显示 = 看不看得见；映射 = 导出叫什么号；定义 = 这层到底是什么。**

三者的关系：**定义**决定有哪些层 → **映射**决定它们以什么编号出库 → **显示**决定你现在看不看它。**只有前两个会影响流片，第三个不会。**

### Step 2 · 常规操作（手册可证部分）

| 目的 | 操作 | 观察点 |
|---|---|---|
| 设当前绘制层 | 左键点层名（或 Active Layer 栏选历史项） | 该行高亮；画一笔验证落层 |
| 关掉某层显示 | 点该行 visible 标记 | 画布上该层消失；数据库不变 |
| 关掉某层可选 | 点该行 selectable 标记 | 框选选不中它 |
| 批量全可见/全不可选 | `AV` / `NS` 按钮 | 注意下拉三档范围（面板内 / layer set / techfile） |
| 只看有效的层 | Scope 勾 `Valid` | 无效组合不显示；勾掉后无效项**标红** |
| 只看已用层 | Scope 勾 `Used` | 注意：默认只统计 shape 类对象；要看 blockage/marker 等需设 `pteShowUsedSystemLpps` 并重新过滤 |
| 只看布线层 | Scope 勾 `Routing` | 布线层在会话开始时识别，可用约束/环境变量调整 |
| 存/取一套显示方案 | `Palette – Save/Load – LSW Info` | 换机器后显示不一致时先查这里 |

### Step 3 · 用 selectable 做"只改这一层"的保险

1. `AS` 全可选 → `NS` 全不可选
2. 只勾目标层的 selectable
3. 再框选/编辑 → 物理上无法误选到别层
4. 改完恢复原来的显示方案（若之前存过 LSW Info，直接 Load）

## 8. 常见错误

| 现象 | 原因 | 后果 |
|---|---|---|
| "这层我删了"，其实只是隐藏了 | 混淆 visible 与删除 | 数据还在，DRC 照样报；交接时对方"看得见" |
| 画线总落在错误的层 | active layer 不是以为的那层；或 Shift 类手势改变了 active | 图形错层，后期要批量重定层 |
| 框选总选中相邻层 | selectable 未收窄 | 误改他人几何 |
| 只显示 M1 就跑 DRC，以为结果会变 | DRC 看数据库，不看显示 | 白跑，且误以为"问题解决了" |
| 改了层颜色/名称，以为改了工艺 | 把 techfile 当显示设置 | 影响全库；可能破坏与 PDK 的一致性 |
| 导出 GDS 后层号全错、回读"多一层" | layer map 用错（拿了别的 PDK 的 map） | 流片错层，最严重的一类事故 |
| 同事那边"图看不见" | 双方 LSW Info / layer set 不同 | 误判为数据丢失 |
| 想把某层设成 active 却点不动 | 该 layer-purpose 在 techfile 里是 invalid（标红） | 无法在该层创建图形；需回到 techfile/PDK 层面解决 |

## 9. 排查方法

按"显示 → 映射 → 定义"顺序查，**不要跳步**：

1. **显示层**：`AS` 全可选、`AV` 全可见，再看图还在不在。还在 → 是显示问题，结案。
2. **layer set / LSW Info**：换一套已知正常的 LSW Info，或新建窗口打开同一 cell 对比。
3. **映射层**：把图 `Stream Out` 再 `Stream In` 到临时库，看层是否还原。不还原 → 查 layer map。
4. **定义层**：`Valid` 勾选后看该组合是否标红；查 `techfile.tf` 里该 layer-purpose 的 `valid` 属性。

## 10. 验证方法

| 目标 | 做法 | 判据 |
|---|---|---|
| 确认 active layer | 在空白处画一条短线，选中它读属性 | 属性里的 layer/purpose = 你以为的那层（**唯一硬证据**，别靠面板高亮） |
| 确认显示状态不影响数据 | 关掉所有层显示后跑一次 DRC | 报错数量不变 |
| 确认 LSW Info 生效 | 存一套方案 → 打乱 → Load | 恢复一致 |
| 确认导出映射正确 | 导出后回读到临时库，或直接看 GDS 的层号报告 | 层号与 PDK 的 layermap 一致 |
| 确认手势语义（Q-059） | 按 §4.4 复现协议 | 记录 active/v/s 三个维度的前后差异 |

## 11. PDK 或工具版本差异

| 项 | 差异点 | 标注 |
|---|---|---|
| 面板形态 | IC6.1.8 为 Palette Assistant 的 Layers 面板；老版本为独立 LSW 窗口，`v`/`m` 列可能默认不显示 | 🔷 Q-001 |
| Shift / Ctrl 类手势 | **手册未描述**；不同版本/ISR 可能不同，甚至无效果 | 🔷 Q-059 |
| 有效层清单 | 由 techfile 的 `valid` 属性决定，各 PDK 不同 | 🔶 Q-004 |
| 布线层识别 | 会话开始时按 function（metal/cut/poly）+ purpose 识别，可被 `validRoutingLayers` / `validRoutingLPPs` 约束改变 | 🔶 |
| layer map | 由 PDK/公司 flow 提供的 map 文件决定，**不可跨 PDK 混用** | 🔶 🟣 |

## 12. 相关知识链接

- 本库：[Layer / Purpose 命名体系（09-02）](../../09_PDK_And_Technology/README.md)
- 本库：[Techfile：格点、层定义、规则参数（09-03）](../../09_PDK_And_Technology/README.md)
- 本库：[坐标与格点体系（01-10）](../07_grid_and_coordinates/grid_fundamentals.md)
- 本库：[Fly Pin 自动放置（05-11）](../../05_Routing_System/06_pin_access/fly_pin_placement.md)（用 selectable 只选 pin 层）
- 外部：`Virtuoso Layout Suite L User Guide`（IC6.1.8）§Palette Assistant，pp.137–142（面板与批量按钮）、pp.170–171（LSW Info 存取）
