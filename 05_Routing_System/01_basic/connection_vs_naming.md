# 电气连接 / 物理连接 / 命名体系（Net / Pin / Label / Terminal / Layer / Hierarchy）

> 状态：🟡 draft

| 项 | 内容 |
|---|---|
| 适用工具版本 | ⚠️ 待确认 → Q-001（连通性显示依赖 Layout XL/GXL；纯 L 环境无 flight line / net 高亮，术语仍成立但看不到） |
| 适用 PDK | 概念与 PDK 无关；**具体 layer/purpose 命名、pin 层、via 定义、最小线宽/间距/enclosure 数值** 🔶 强依赖 PDK → Q-004 |
| 证据来源 | 连通性与版图数据模型的通用概念（E3）；示意图为抽象几何示意，非本项目截图；本项目 layer/purpose 表与 pin 命名约定未取得 |
| 证据等级 | E3（概念与几何判据）／ E5（本项目具体命名，未验证） |
| 验证日期 | 未验证（概念层已核对；本环境的层名与 label 约定未查） |
| 相关案例 | [CASE-001](../../cases/CASE-001_mos_instance_grid.md)（abutment 被拉开导致连接变化）｜[CASE-003](../../cases/CASE-003_substrate_floating_and_shared.md)（衬底 Label 显示 VSS 却接到其他 net，现场观察未定位）｜现场观察"M4 点不亮"见 [01-13](../../01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md) |
| 修改记录 | 2026-11-18 · 关联 01-13：本篇 §9 的"高亮 net 判连通"依赖 Mark Net 的 Via Layers 配置，缺规则会集体失灵；高亮是间接证据，判据仍是提取网表<br>2026-11-17 · 关联 CASE-003（衬底/tap 上 label 与 net 显示不一致的现场观察）；§8 增一条常见错误<br>2026-11-17 · 初稿 · 建立"连接 / 层 / 命名"三层分界，并补几何示意图 |

## 1. 名称

电气连接、物理连接与命名体系

## 2. 英文名称与缩写

Electrical Connectivity / Physical Connection / Net Name / Pin / Label / Terminal / Layer-Purpose / Hierarchy

## 3. 定义

布线里"连上了没有"必须拆成三句独立的话：

- **物理连接**：几何上真的接触（同层图形相接/重叠，或上下层经 via 连通）。
- **电气连接**：在**连通性数据库**里属于同一 net。
- **命名**：net / pin / label / terminal 给这个连接起的**名字**，名字本身不产生连接。

> ⚠️ 三者可以任意组合出错：几何接触但 net 不同 → **Short**；net 相同但几何断开 → **Open**；名字写错 → **Port / Net Mismatch**（错误类型见 [07 检查项全景](../../07_Physical_Verification/01_drc/verification_check_categories.md) §4.2）。

## 4. 工作原理

### 4.1 七个概念，三层分界

| 层 | 概念 | 是什么 | 由谁决定 | 改了会不会产生连接 |
|---|---|---|---|---|
| **几何层** | **物理连接** | 同层图形相接/重叠；上下层经 via 连通 | 画出来的几何 | **会**（这才是"连上"的物理事实） |
| 几何层 | **版图层级（Layer / Purpose）** | 图形属于哪一层、哪个 purpose；以及 cell 的层次（hierarchy） | 绘制层选择 + 层次结构 | 不会。同层不等于同 net，异层也可以经 via 连 |
| 几何层 | **Hierarchy（版图层级）** | 当前编辑的是顶层 cell 还是下层 instance 内 | 层次化设计 | 不会，但决定"在哪一级看得到 pin" |
| **连通性层** | **电气连接 / Net Connectivity** | 逻辑上属于同一 net | schematic / connectivity 更新 | 不会自动画金属；它只声明"应该连" |
| 连通性层 | **Net Name（网络名称）** | 给 net 的文本标识 | label / netlist / 命名约定 | **不会**。名字相同不保证相连，相连也可能暂时没名字 |
| **端口层** | **Terminal** | schematic / connectivity 里的端口对象，归属于某个 net | schematic 的 pin / symbol | 声明端口，不产生几何 |
| 端口层 | **Pin** | layout 里的**端口图元**：某 layer/purpose 上的 shape + 关联的 net/terminal | Create Pin / Pin Placement | 是几何 + 连通性的组合体 |
| 端口层 | **Label** | 附在图形上的**文本**，用于命名/标注 | 手工或工具生成 | **不产生连接**；某些 flow 里参与 LVS 端口识别，但那是"识别依据"不是"连接" |

**一句话**：
> **几何决定"碰没碰上"，connectivity 决定"算不算同一个 net"，名字只决定"叫它什么"。**

### 4.2 图形相邻 ≠ 电气连接（最简单也最常错）

```
俯视（同一层 M1）：

   ┌──────────┐        ┌──────────┐
   │  net A   │  gap   │  net B   │   ← 两块金属之间留有间距
   └──────────┘  <->   └──────────┘      物理断开 ⇒ 电气断开（正确）

   ┌──────────┬──────────┐
   │  net A   │  net B   │             ← 两块金属直接相接/重叠
   └──────────┴──────────┘              物理连通 ⇒ 若 net 不同即 Short

   ┌────────────────────────┐
   │      net A（同一块）    │             ← 同一图层上两个独立图形
   └──────────┘  ┌──────────┘              可以分属不同 net：
   （左块 net A） （右块 net C）             "同一图层 ≠ 同一网络"
```

**判据**：同一 layer/purpose 上的两个独立图形，除非被几何连起来或经金属/via 连起来，否则**默认互不相干**。工具高亮 net 时它们不会一起亮，就是证据。

### 4.3 跨层交叉 ≠ 短路（Cross Routing 的几何基础）

```
侧视 / 叠层示意：

        M2  ───────────────────   ← net B，水平走
                 (绝缘层)
        M1  │                      ← net A，竖直走
            │
   交叉点在俯视图上重叠，但中间是介质，没有 via ⇒ 不短路

        M2  ────────┬────────     ← 加了 via
        M1          │  ▣ via          ⇒ M1 与 M2 物理连通
                    │                 若两 net 本应独立 ⇒ Short
```

> **Cross Routing**（相邻层走线方向正交，如 M1 走竖、M2 走横）之所以可行，靠的就是"不同层之间有介质隔离"。**只有 via（cut）才建立跨层连接。** 这条也是 Routing Congestion 处理的基本前提：交叉不等于冲突，缺通道才是冲突。

### 4.4 Via Enclosure：物理连接还差一层"包住"

```
俯视（M1 上放一个 via 到 M2）：

   ┌─────────────────────┐
   │   M1 金属            │
   │      ┌─────┐        │   ← via 的开口
   │      │ ▣   │        │
   │      └─────┘        │
   │   ↑ e ↑   e ↓       │   ← e = 四周余量（enclosure）
   └─────────────────────┘

   若某一边 e 不足：金属没把 via 完全包住 → 连接可靠性/规则违规
```

**Enclosure（包覆余量）** 与 **Extension（单方向伸出量）** 不是一回事：前者是"四周都要包住"，后者是"某一方向要伸出多少"。两者都是**几何量**，由 PDK 规则定义，本库不记录数值（→ Q-004）。

### 4.5 Pin / Label / Terminal 的关系

```
schematic 侧                         layout 侧
─────────────                       ─────────────
terminal "IN"  ── net "IN"  ──┐     ┌─ pin 图元（M1 drawing 上的 shape）
                              ├─────┤   + label 文本 "IN"
                              │     └─ 关联到 net "IN"
                              │
                              └── flight line（XL/GXL 可见）：
                                  逻辑同 net、物理未连的提示
```

- **Terminal** 是 schematic/connectivity 侧的端口；**Pin** 是 layout 侧的图元；**Label** 是给图元/网络起名的文本。
- **摆好 pin ≠ 连上**：[Fly Pin 条目](../06_pin_access/fly_pin_placement.md) 的核心结论——flight line 由 connectivity 驱动，只有画出真实金属才消失。
- **label 文本与 terminal 名必须逐字一致**（大小写、总线位 `<n>`、全局名 `!`），否则 LVS 报 Port / Net Mismatch。

### 4.6 把布线清单挂到这三层上

| 布线术语 | 属于哪一层 | 一句话 |
|---|---|---|
| Net Connectivity | 连通性 | "应该连"的逻辑关系 |
| Pin Management / Fly Pin | 端口 + 连通性 | 把已有 pin 摆到位置，不产生新连接 |
| Wire Width / Wire Spacing | 几何 | 单线与间距，同时受 DRC 与电流能力约束 |
| Via Placement / Via Enclosure | 几何 | 唯一建立跨层物理连接的手段 |
| Multi-Layer Routing | 几何 + 层 | 靠层间介质实现交叉 |
| Power / Signal Routing | 连通性 + 几何 | 分类依据是信号性质，不是图层 |
| Cross Routing | 几何 | 相邻层正交走线，交叉不短路 |
| Routing Congestion | 几何 + 规划 | 通道不足，不是"线碰上了" |
| Top-Level Routing | 层次 + 几何 | 跨模块接口，pin 位置是输入（→ 13 模块） |

## 5. 为什么需要

- "看着挨着就是连上了"是版图新手最贵的一类误判：DRC 查不出 net 归属，只有 LVS 暴露。
- 同名不同 net、同 net 不同名、跨层交叉、label 写错——这四类在报告里分别落到 Open / Short / Port / Net Mismatch，处置方向完全不同。
- 给 05 模块后续条目（05-01 ~ 05-10）一个统一的判据底座，避免每个条目各造一套词。

## 6. 适用场景

- 读 LVS 的 Open / Short 报告，判断该查几何还是查名字
- 跨层布线、加 via、检查 enclosure 时
- 摆 pin、对 label、和 TOP 级接口对齐时
- 解释"为什么两条线在图上交叉却没短路"

**不适用**：判断线宽够不够载流（→ 06）、判断匹配好坏（→ 04）、判断规则数值（→ 09 / PDK 文档）。

## 7. Virtuoso / Calibre 实际操作

> ⚠️ 只给判读顺序，菜单路径随版本变化 → Q-001；本库不记录未复现的路径。

**Step 1 · 先看 connectivity，再看画布**：高亮目标 net（XL/GXL 的 net 高亮 / Net Tracer），确认"应该连"的范围。

**Step 2 · 再看物理**：单独显示相关两层，检查同层是否相接、跨层是否有 via、via 四周 enclosure 是否足够。

**Step 3 · 核名字**：pin 的 label 文本与 schematic terminal 名逐字比对（含总线位与全局名）。

**Step 4 · 看 flight line**：仍在 = 只完成摆放，未画金属；消失 = 物理已连（[Fly Pin](../06_pin_access/fly_pin_placement.md)）。

**Step 5 · 交给 LVS 判**：Open / Short / Port / Net Mismatch 分别对应上面哪一步出问题。

## 8. 常见错误

| 现象 | 原因 | 后果 |
|---|---|---|
| 两块金属挨着，以为连上了 | 混淆"相邻"与"相接" | Open；上电才暴露 |
| 两条线俯视交叉，以为短路 | 忽略层间介质 | 白改版图，白绕线 |
| 同一层两个独立图形，以为同一 net | 把"同图层"当"同网络" | 少连一根线，Open |
| 名字相同就以为相连 | 把 Net Name 当电气连接 | 跨层次/全局名场景尤其容易错 |
| 摆好 pin 就以为连上了 | 混淆 pin 图元与实际金属 | flight line 一直在，LVS 报未连接 |
| label 与 terminal 名大小写不一致 | 命名约定没对齐 | Port Mismatch |
| 跨层没打 via 却以为连通 | 忘记唯一跨层手段 | Open |
| via 加了一边 enclosure 不足 | 只看了看"有没有 via" | 连接不可靠 / 规则违规 |
| 过滤/隐藏某层后误判"线没了" | 把显示状态当数据（见 [LSW 条目](../../01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md)） | 误判为 Open |
| 衬底/tap 上文字写 `VSS`，高亮却指向别的 net | 把 Label / 文字当电气连接，或显示源未确认（label？flight line？提取网表？） | 误判为"接错"并动手改；须回到提取网表判定（→ [CASE-003](../../cases/CASE-003_substrate_floating_and_shared.md)、Q-069 / Q-070） |

## 9. 排查方法

1. **先分三类问**：是"没碰上"（几何）、"没归到同一 net"（连通性）、还是"名字不对"（命名）？
2. **几何**：只显示相关层 → 同层相接？跨层有 via？enclosure 够？
3. **连通性**：高亮 net，看该亮的是否都亮、不该亮的是否混进来。
4. **命名**：label vs terminal 逐字比对。
5. **层次**：确认当前在哪一级 cellview；上层 pin 与下层 instance 端子的归属别搞反。
6. **回归**：改完按 DRC → LVS 顺序重跑，不要只跑报错那一项。

## 10. 验证方法

| 检查 | 做法 | 合格判据 |
|---|---|---|
| 物理连通 | 单独显示相关层，检查相接 / via / enclosure | 该连的地方有连续几何 |
| 电气连通 | net 高亮 + flight line | 高亮范围符合预期；flight line 已消失 |
| 无短路 | LVS | 无 Short / net 合并报错 |
| 无开路 | LVS | 无 Open 报错 |
| 端口正确 | LVS + label 比对 | Port / Net Mismatch 为零，名字逐字一致 |
| 几何合规 | DRC（width / spacing / enclosure） | 在当前 deck 下无报错（**≠ 合规**，纪律 D1） |

## 11. PDK 或工具版本差异

| 项 | 差异点 | 标注 |
|---|---|---|
| layer / purpose 命名 | `M1 drawing` / `MET1` / pin 层名各 PDK 不同 | 🔶 Q-004 |
| 最小线宽、间距、via enclosure 数值 | 各工艺不同，**本库不记录** | 🔶 README §10 |
| flight line / net 高亮可用性 | XL / GXL 有，纯 L 没有 | 🔷 Q-001 |
| label 是否参与 LVS 端口识别 | 由 LVS rule file / flow 决定 | 🔶 Q-063 |
| 全局 net 命名（`!` 等） | 由网表格式与工具约定决定 | 🔶 |
| 层次端口传递方式 | 各 flow 不同 | 🟣 |

> **边界声明**：本篇讲的是**跨工具、跨 PDK 成立的概念分界**。所有具体层名、规则数值、端口识别方式都随工具/PDK/公司 flow 变化，**不得把某个工艺的层名或某工具的显示行为外推到其他环境**。

## 12. 相关知识链接

- 本库：[Fly Pin 自动放置（05-11）](../06_pin_access/fly_pin_placement.md)｜[05 模块说明](../README.md)
- 本库：[物理验证检查项与错误类型全景](../../07_Physical_Verification/01_drc/verification_check_categories.md)（Open/Short/Port/Net 的归类）
- 本库：[验证工件与易混淆概念](../../07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md)
- 本库：[LSW 图层列表与显示/映射/定义的分界](../../01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md)
- 本库：[不同电位的 DIFF](../../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md)（"图形相邻 ≠ 电气连接"在器件层的对应结论）
- 本库：[GLOSSARY §G 操作术语 / §I 常见混淆对](../../GLOSSARY.md)｜[CASE-001](../../cases/CASE-001_mos_instance_grid.md)
- 本库：[CASE-003 衬底悬空与共用](../../cases/CASE-003_substrate_floating_and_shared.md)（Label 显示名 ≠ net 归属的现场观察）
- 本库：[04-15 衬底隔离与 LVS 软连接](../../04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md)（连通性在阱/衬底高阻层上的建模：软连接）
- 外部：本项目 PDK 的 layer-purpose 表与布线规则章节（⚠️ 待补 → Q-004）
