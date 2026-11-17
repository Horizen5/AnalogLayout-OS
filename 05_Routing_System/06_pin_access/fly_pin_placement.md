# Fly Pin 自动放置（Pin Placement / `_vfpPlacePin`）

> 状态：🟡 draft

| 项 | 内容 |
|---|---|
| 适用工具版本 | IC6.1.8（Virtuoso Layout Suite XL / L，手册版本 2018-10）🔷；文中标注 ICADVM18.1 的选项仅该版本提供 → Q-001 |
| 适用 PDK | 操作机制与 PDK 无关；pin 所在 layer、pin 尺寸与间距规则 🔶 依赖 PDK → Q-004 |
| 证据来源 | 官方手册 `Virtuoso Custom Digital Placer User Guide`（IC6.1.8, 2018-10）§Pin Planning，pp.41–51；`Virtuoso Layout Suite XL User Guide` §Flight Lines、§Place As In Schematic（p.472）；`_vfpPlacePin` 为本项目环境 CIW 实测，官方 `Virtuoso Layout Suite SKILL Reference`（2442 页）全文检索**无此符号** |
| 证据等级 | E3（菜单路径 / 表单字段 / boundary 前提，均有手册原文）；E4（`_vfpPlacePin` 入口，本人操作但本库未独立复现）；E5（跨版本行为推断） |
| 验证日期 | 2026-11-17（仅完成文档核对；表单操作未在本库环境逐项复现） |
| 相关案例 | — |
| 修改记录 | 2026-11-17 · 补 Step 1 公开社区资料（E4，仅核实方向）与 Step 8 使用后 Pin 位置/Net Name 检查<br>2026-11-17 · 初稿 · 依据 IC6.1.8 手册建立，未验证项全部登记为 Q-058 |

## 1. 名称

Fly Pin 自动放置（Pin 自动放置 / 飞线 Pin）

## 2. 英文名称与缩写

Pin Placement（Pin Planner）；未连接的 pin 与端子之间的连线，Cadence 文档称 **Flight Line**（飞行线）

## 3. 定义

**Fly pin 是"pin 图元已经生成、但与目标端子之间还没有真实几何连接"的状态**——画面上看到的只是一条 flight line（飞行线）。

`Place – Pin Placement` 打开的表单用于**摆放已存在的 pin**：按边界边缘、按顺序、按固定坐标、或直接压到下级实例端子上。它不负责从原理图"发明"新 pin。

> 术语说明：`fly pin` / `飞 pin` 是工程口语；Cadence 手册里对应的正式构件是 **pin（图元）+ flight line（未连接指示）**，本文两者混用时会说明。

## 4. 工作原理

三件事必须分清，否则会误判"已经连上了"：

| 层次 | 是什么 | 由谁决定 | 画面上怎么体现 |
|---|---|---|---|
| **连通性（connectivity）** | pin 与 net、net 与实例端子的逻辑归属 | 从 schematic 生成/更新而来 | flight line 存在 = 逻辑同 net，物理未连 |
| **pin 图元（pin figure）** | 真实几何：某 layer/purpose 上的 shape + label | Pin Placement 摆放 + 手工/Create Pin 创建 | 可以看到、可以被 DRC/提取 |
| **实际金属连接** | 用 metal/via 把 pin 与端子接起来 | 布线 | flight line **消失** 才算物理连通 |

关键机制：**flight line 由 connectivity 驱动，不是几何**。所以"pin 摆上去了、飞线还在"是**正常且预期的**状态——它恰恰表示"这里还没画金属"。

手册侧的两条硬约束：

- flight line 在 **VLS XL 与 VLS GXL** 中可见（`Layout Suite L User Guide` p.657 注）；纯 L 环境没有这套连通性显示。
- Pin 摆放前，其 layer / width / height 取自 **net property（net PRO）约束**；若指定值小于 net PRO 的 `minWidth`，会被**回退成原值**，改不上去。

## 5. 为什么需要

- 手工逐个画 pin 再对齐边界：几十上百个 pin 时既慢又容易错位、错层、错名。
- 自动放置能把"pin 落在哪条边、什么顺序、什么间距"变成**约束**，一次 Apply 批量生效，且后续 re-place 可重复执行。
- 对块级（block）设计，pin 位置是上层布线的输入。位置错了，代价在 TOP 集成阶段才爆发。

**不用会怎样**：pin 散落在器件旁边（PAS 会把 unbound pin 丢到 boundary 下方），上层无法按边界出线，最后只能全部手搬。

## 6. 适用场景

**该用**

- 块级/软块（soft block）已有 P&R boundary，需要把 pin 对齐到边界
- 需要按顺序（order）或固定间距（spacing）排一组 pin
- 想把 pin 直接压在**下级实例端子**上（同层、无约束、飞线状态）
- 需要按 schematic / symbol 的相对位置批量摆放（`Place As In` → Schematic / Symbol）

**不该用 / 需换手段**

- schematic 里还没有对应 terminal → 表单里根本不会出现该 pin，见 §8 第 1 条
- 只是想把两端**真正连起来** → 那是布线（flight line 消失），不是 Pin Placement
- 纯 L 环境、无 connectivity → 没有 pin 表可用

## 7. Virtuoso / Calibre 实际操作

### Step 0 · 前置条件（缺一不可）

| 条件 | 怎么满足 | 不满足的后果 |
|---|---|---|
| layout 与 schematic 已绑定（XL/GXL 会话） | 从 schematic `Launch – Layout XL`，或 layout 中建立绑定 | 无 pin 表、无 flight line |
| **存在 place and route boundary** | `Connectivity – Generate – All From Source`（手册原文给出的生成方式） | pin planner 不可用：无边界可对齐、Edge 列表失去意义 |
| pin 在 connectivity 中已存在 | 先 update connectivity / 重新 Generate | 表里没有该 pin，摆不了 |

> 手册原文：*"You can use the pin planner functionality only if there is a place and route boundary available in the layout view. To generate a place and route boundary, use the `Connectivity – Generate – All From Source` command."*

### Step 1 · 打开表单（两个入口）

**入口 A（菜单）**：layout 窗口菜单 `Place – Pin Placement`。

**入口 B（CIW 命令行）**：在 CIW 输入

```skill
_vfpPlacePin()
```

回车即打开同一个表单（本项目实测）。

⚠ **关于这个函数的边界，必须写清，避免以后被误用**：

1. 符号以下划线开头 = Cadence **内部函数**；`Virtuoso Layout Suite SKILL Reference`（2442 页）全文检索**没有收录它**。因此**本库不记录它的参数表，也不建议给它传参**——参数是未公开契约，跨 ISR 随时会变。
2. 内部函数没有兼容性承诺，升级后可能消失或被改名。
3. **所有字段与行为以菜单入口的表单为准**，函数只是"少点两下菜单"的别名。真正要脚本化时，应查手册 `Setting Pin Placement Constraints using SKILL Functions` 一节（指向公开 API），而不是猜这个内部函数。

### Step 1 补充 · 公开社区资料（E4，仅作核实方向，不得当官方结论）

2026-11-17 检索到的中文社区文章（个人博客 / 公众号转载）对"飞 pin"的描述，与本篇前置条件大体一致，可作为**复现线索**，但等级为 **E4**，不是 Cadence 官方文档：

| 社区说法 | 与本篇的关系 | 本库处理 |
|---|---|---|
| 需保证 layout 处于 **XL 状态**、cell 被 **P&R Boundary** 包围（涉及次当前层时该层也要有 boundary） | 与 Step 0 一致 | 相互印证，仍以本环境实测为准 |
| **需要飞的 pin 要提前生成并放在版图中** | 与 §7 Step 7「不凭空创建」一致 | 相互印证 |
| **对应走线上应具有对应 pin 的 net 名称，否则无法飞 pin** | 本篇此前未记录 | ⚠️ 标为待验证；它提示 **net 名称匹配可能是飞 pin 的前提**，见 Step 8 |
| 飞过去的 **pin 与 Label 会自动匹配对应层次**，pin 大小保持与目标线宽一致 | 与 §7 Step 6「re-layered and re-sized」方向一致 | ⚠️ 具体行为待验证 |
| "当前层" = **Display Level 0**，"次当前层" = **Display Level 1** | 给 §7 Step 6 的"层级"一个更精确的解释 | ⚠️ 术语待在本环境核实 |
| 次当前层飞 pin 需把 block 的 **cell type 设为 softMacro**，并在 Objects 中选中 Soft Blocks | 本篇此前未记录 | ⚠️ 待验证；涉及 cell type 设置，操作前先查手册 |

> ⚠️ 同一批资料里同时出现了 `_vfpPlacePin()` 与 `vfpPlacePin()` **两种写法**（后者疑似转述脱字）。这本身就说明：**该符号属于未公开的内部函数，社区转述不可作为参数表或调用依据**。
> 本节只保留"存在这一类说法"的事实，**不记录参数、返回值，也不提供可直接复制的完整 SKILL 示例**。
> 进一步核实方向：① 本机 CIW 试调用并观察是否打开表单；② 用官方手册 `Pin Placement` / `Setting Pin Placement Constraints using SKILL Functions` 一节核对公开 API；③ 补录本机 Virtuoso 版本（Q-001）。→ **Q-058**

### Step 2 · 在 pin 表里选 pin

表单打开后显示 **Pin Planner 页签**，列出"当前 scope 内的所有 pin"。

| 表项格式 | 含义 |
|---|---|
| `termName:pinName:figName` | 端子名 : pin 名 : pin 图元名（**pin 图元才是被摆放的物理实体**） |
| `termName:pinName` | 该 pin 只有一个图元时的简写 |

- 排序：点 `Pin Name` 列头按字母序，`APIN` 在 `BPIN` 前，`APIN2` 在 `APIN19` 前，总线位 `APIN<4>` 在 `APIN<18>` 前（**注意是字符串序，不是数值序**）。
- 过滤：`Status` / `Type` 下拉可选，例如选 `Unplaced` 只列未放置的（这正是"飞 pin"集合）。
- 总线：用 `Iterated Pins` 组的 `Expand` 把 `A<7:0>` 展开成单个 pin，才能分别给不同约束。
- 同 net 多 pin：`gnd.1 gnd.2 gnd.3` 会分别列出。

### Step 3 · 选目标位置（四种典型目标）

| 目标 | Edge 取值 | Placement Status Constraint | 结果 |
|---|---|---|---|
| 落在边界某条边 | `Left / Top / Right / Bottom`（直角边界）；**直角多边形**则用 `Left/Top/Right/Bottom/Any/Level-1 pin/As is` 加**边号** | 视需求 | pin 对齐到该边 |
| 落在边界任意边 | `Any` | 视需求 | 由工具挑边 |
| 按顺序排在一条边上 | 上述边 + `Order` 字段填序号 | 视需求 | 按表内顺序排布 |
| **压在下一级实例端子上** | **`Level-1 pin`** | **`No Constraint (Floating)`** | pin 覆盖到对应实例端子上，保持浮动 |

边号规则（手册原文）：从**右上顶点**的边开始记为 0，沿**逆时针**方向递增。

### Step 4 · 设尺寸与固定方式

- `Layer / Width / Height`：选中 pin 后自动带出 net PRO 的值，可手改；**小于 net PRO `minWidth` 会被打回原值**（改了没反应就是这个原因）。
- 想"钉死在某处、但不贴边"：先用 `Edit – Move` 把未放置的 pin 拖到目标位置，再回表单选该 pin，`Placement Status Constraint` 选 **`Fix at Placed Location`**，Apply。
  - 若同时给了 edge，pin 固定在原位，但宽度与设计规则会**投影**到该边，在该边留出通道方便外部出线。

### Step 5 · 批量移动范围与执行

- `Re-Place Pins` 下拉：限定 Apply 时**哪些 pin 允许被工具移动**（防止把手工摆好的位置又打乱）。
- `Apply` 执行；`Defaults` 把选中 pin 打回默认位置。
- `Close` 关闭表单。

### Step 6 · "当前层"与"层级"之间的飞 pin

这是最容易误解的一节，分四层说清：

| 说法 | 具体含义 | 观察点 |
|---|---|---|
| **同层（same layer）** | pin 的 layer/purpose 与实例端子的 layer/purpose 相同；手册对"压到下级端子"的要求就是 *on the same layer* | pin 与端子几何重合；手册说明 pin 会被**自动重定层/重定尺寸**（re-layered and re-sized） |
| **跨层（cross layer）** | pin 在 M1，端子在下层 cell 的 M2 等；flight line 在画面上表现为跨层的斜线 | 飞线存在，但**层不同不代表断路**，只代表没画金属 |
| **本层 cell（当前编辑层）** | pin 图元属于正在编辑的 cellview | 进入下一层（`e`）后看不到该 pin，回到上层才看到 |
| **跨层级（hierarchy）** | pin 在上层，目标端子在下层 instance 内 | `Level-1 pin` 专门处理"放到下一级端子"；flight line 跨层级显示 |

**核心判据**：**flight line 只表示"逻辑同 net、物理未连"**。层相同、层级相同都不会让飞线自动消失——只有画出真实金属才算连上。

### Step 7 · 自动放置 ≠ 自动创建缺失 pin（重要）

| 情况 | 工具行为 |
|---|---|
| pin 已存在于 connectivity（schematic 有对应 terminal 且已 update） | 出现在 pin 表，可被摆放 |
| schematic 新增 terminal，但 layout 未更新 connectivity | **表里没有该 pin，工具不会凭空造** → 先 update / 重新 Generate |
| schematic 里根本没有这个 net 的 terminal | 永远造不出来；必须回 schematic 加 terminal，或在 layout 手工 `Create – Pin` |
| 例外：soft/top pin 连到**多个 hard block pin** | `Edge = To Hard Block Multi Pin` + `No Constraint (Floating)` 时，工具会**额外创建** pin 以匹配 hard block pin 数量（**ICADVM18.1 only**），并在 CIW 打报告 |

> 这条例外恰好证明默认行为：**"不创建"是常态，"创建"是显式声明的特例。**

### Step 8 · 使用后检查：Pin 的位置与 Net Name

Pin Placement 只负责"把已有 pin 摆到位置"。**摆完必须逐项复核**，否则容易出现"位置对了、名字错了"或"摆上去了、其实没连上"：

| 检查项 | 怎么做 | 合格判据 |
|---|---|---|
| **Pin 位置** | Pin Planner 表单按 `Status` 过滤；再用坐标读数 / 目视核对是否落在指定 Edge / Order / 固定位置 | `Unplaced` 计数为 0；坐标与约束一致；未被后续 `Apply` 打回默认位置 |
| **Pin 所在层与尺寸** | 选中 pin 图元读属性（layer / purpose / width / height） | 与目标走线或端子的层一致；尺寸未被 net PRO `minWidth` 静默回退 |
| **Net Name（pin 归属的 net）** | 高亮该 net / 用 Net Tracer 或 XL Probe 在 schematic 与 layout 间交叉定位；读 pin 图元关联的 net 名 | pin 关联到**预期的 net**，没有并到相邻 net |
| **Label 文本** | 读 pin 上的 label 文本，与 schematic terminal 名**逐字**比对 | 完全一致（含大小写、总线位 `<n>`、全局名 `!`） |
| **目标走线 / 端子的 net 名** | 高亮目标走线，确认它带的是同一个 net 名 | 与 pin 一致；若走线无名或名字不同，飞 pin 可能不生效（社区说法，E4 待验证） |
| **是否真正连通** | 看 flight line 是否消失；再跑 LVS | 飞线消失 + LVS 无 port / net 类报错 |
| **层级归属** | 进 / 出层级（`e` / `^e`）观察 pin 属于哪一级 cellview | pin 属于预期 cellview；`Level-1 pin` 的放置对象正确 |

> ⚠️ **顺序不能反**：先确认 net 名字对得上，再判断"为什么飞线还在"。名字不匹配时，位置摆得再准也不会被认成同一个 net。
> ⚠️ **摆好 ≠ 连上**（本篇 §7 Step 6 / §10）：flight line 由 connectivity 驱动，只有画出真实金属才消失；LVS 的 port / net 报告是最终判据。相关概念见 [连接与命名体系](../01_basic/connection_vs_naming.md)。

## 8. 常见错误

| 现象 | 原因 | 后果 |
|---|---|---|
| 表单里找不到某个 pin | connectivity 未更新；或 schematic 无对应 terminal | 误以为工具坏了，转而手工乱画 pin |
| 改了 Width/Height 却不生效 | 新值小于 net PRO `minWidth`，被回退 | 以为"表单有 bug"，实际是约束在拦 |
| pin 摆上去了，LVS 仍报 port 缺失 | pin 名/label 与 schematic terminal 名不一致（大小写、总线写法、全局名 `vdd!`） | LVS 把该 net 当内部 net，端口数量对不上 |
| pin 挤在器件旁边、不在边界上 | 无 P&R boundary，或 pin 是 unbound 状态 | 上层无法按边界出线，返工 |
| 用 Pin Placement 当"连线"用 | 混淆 flight line 与真实金属 | 飞线一直在，DRC 密度/连接都不过 |
| 同一批 pin 被反复打回默认位置 | 没有限 `Re-Place Pins`，Apply 时把手工位置覆盖了 | 位置反复丢失 |
| 同时用 Pin Placement 表单和 Constraint Manager 下约束 | 两套约束源并存 | 冲突/冗余约束，行为不可预测（手册明确警告二选一） |
| 报告 no constraint 的 pin 被"重新初始化" | 手册：placement status 为 `none` / `unplaced` 的 pin **不会被 reinitialize**，只打 warning | 以为没生效，其实是刻意跳过 |

## 9. 排查方法

1. **先看 pin 表，不看画布**：`Place – Pin Placement` → 按 `Status` 过滤，`Unplaced` 有几个，就是"飞着"的有几个。
2. **区分"没有 pin"和"pin 没摆"**：表里没有 = 连通性问题（回 schematic / update）；表里有但 Unplaced = 摆放问题。
3. **查 boundary**：`Connectivity – Generate – All From Source` 是否能生成边界；不能则先解决绑定。
4. **查名字**：把 pin 的 label 文本与 schematic terminal 名逐字比对（含 `<n>` 与 `!`）。
5. **查层**：pin 的 layer/purpose 与端子是否同层；跨层时确认是否被自动 re-layer。
6. **看 flight line 是否消失**：消失 = 物理已连；仍在 = 只完成了摆放。

## 10. 验证方法

| 检查 | 做法 | 合格判据 |
|---|---|---|
| 摆放完整性 | pin 表 `Status` 过滤 `Unplaced` | 计数为 0（或剩余项有明确理由） |
| 位置正确性 | 目视 + 边界坐标读数 | pin 全在 boundary 边上/指定位置，顺序符合 `Order` |
| 命名正确性 | label 文本 vs schematic terminal | 逐字一致，含总线位与全局名 |
| 电气连通 | LVS | port 数量与名字与 schematic 一致；无"未连接端口" |
| 几何合规 | DRC（pin 层 min width / spacing / 与边界关系） | 在当前 deck 下无报错（**不等于"合规"**，见纪律 D1） |
| 层级正确 | 进/出层级（`e` / `^e`）观察 pin 归属 | pin 属于预期 cellview |

## 11. PDK 或工具版本差异

| 项 | 差异点 | 标注 |
|---|---|---|
| 菜单/表单字段 | IC6.1.8 手册为准；更早版本 LSW 与表单布局不同 | 🔷 Q-001 |
| `To Hard Block Multi Pin`、Connectivity 列、buried pin | 手册明确标注 **ICADVM18.1 Only** | 🔷 |
| `_vfpPlacePin` | 内部函数，未收录于 SKILL Reference，跨版本不保证存在 | 🔷 Q-058 |
| pin 的 layer/purpose 命名 | `M1 pin` / `MET1:PIN` 等由 PDK 的 layer-purpose 定义决定 | 🔶 Q-004 |
| pin 最小宽度/间距 | 由 net PRO 约束 + DRC deck 决定 | 🔶 |
| label 层是否随 pin 联动 | 手册提到 `matchLabelLayerWithPin` 环境变量为 t 时 label 会随 pin 更新 | 🔷 |

## 12. 相关知识链接

- 本库：[TOP 模块接口定义（13-09）](../../13_TOP_Integration/README.md)｜[布线体系总览（05）](../README.md)
- 本库：[Layer / Purpose 命名体系（09-02）](../../09_PDK_And_Technology/README.md)（pin 层从哪来）
- 本库：[LSW 图层列表与 Shift + 左键](../../01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md)（用 selectability 只选 pin 层）
- 外部：`Virtuoso Custom Digital Placer User Guide`（IC6.1.8）§Pin Planning / §Pin Placement Constraints
- 外部：`Virtuoso Layout Suite XL User Guide`（IC6.1.8）§Flight Lines、§Place As In Schematic
