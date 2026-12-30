# Mark Net 高亮与 Via Layers：为什么"M4 点不亮"，加一条孔定义就好了

> 状态：🟡 draft

| 项 | 内容 |
|---|---|
| 适用工具版本 | ⚠️ 待确认 → Q-001；截图面板布局为 IC6.1.x 风格 → Q-089（菜单路径 `Connectivity → Nets → Mark`，IC61x；调用选项用 `F3`）🔷 |
| 适用 PDK | ⚠️ 待确认 → Q-004；Via Layers 清单**从 techfile 播种**，随 PDK 层名/连接定义变化 🔶 |
| 证据来源 | 用户现场截图 + 口述（2026-11-18："M4 点不亮，问师傅，可以添加孔"，截图为 `MarkNet Options → Via Layers`）；机制交叉印证于 Cadence 官方社区（Andrew Beckett 多帖）与公开 marknet.tf 配置教程 |
| 证据等级 | E1（截图面板状态、用户实测"加孔"这一处置路径）；E3（Mark Net 基于 shape 传播、Via Layers 从 techfile 播种、F3 可改——Cadence 官方工程师答复）；E5（"加这条定义 M4 就一定点亮"的普遍化——本项目未复现，不进结论） |
| 验证日期 | 未验证（"加孔后 M4 是否稳定点亮、是否影响 LVS 提取"待用户回读 → Q-086 / Q-088） |
| 相关案例 | —（机制清楚、无"未定位现象"，按库纪律不新建 CASE；现场记录见 §4.3） |
| 修改记录 | 2026-11-18 · 初稿 · 把用户截图与师傅口述（E1）和官方机制（E3）分开记录；核心区分"高亮点不亮 ≠ 电气连接通断""Via Layers 定义孔 ≠ 版图真的打孔"，未确认项挂 Q-085~Q-089 |

## 1. 名称

Mark Net 高亮与过孔追踪层（标记网络 / 追踪层设置）

## 2. 英文名称与缩写

Mark Net；Via Layers used by Mark Net；Connectivity → Nets → Mark

## 3. 定义

**Mark Net** 是版图编辑器里"点一下某层图形，把与它电气相连的所有图形高亮出来"的查看工具；**Via Layers** 是它的一个选项表，逐条声明"哪两层之间允许经过哪一种孔（via/contact）传播高亮"。

一句话：**高亮能走多远，由 Via Layers 这张"跨层通行证"清单决定**；清单里没有的跨层路径，高亮就传不过去。

## 4. 工作原理

### 4.1 Mark Net 靠"形状"传播，不靠数据库 connectivity

Cadence 官方工程师在社区答复里说得很直白：

- *"Mark Net does not require any connectivity in the database."*（Mark Net 不需要数据库里已有连通性）
- 它是 *"looks at the shapes"*——顺着相互接触/重叠的图形一层层找过去，**没有太多智能**。

这与 [05-12 电气连接 / 物理连接 / 命名体系](../../05_Routing_System/01_basic/connection_vs_naming.md)里"几何决定碰没碰上、connectivity 决定算不算同一 net"的分工要对照理解：

> **Mark Net 走的是"几何/形状"这条路，而 LVS 走的是"提取 + connectivity"那条路。** 两条路各走各的，结论可能一致，也可能不一致——这正是本条目最容易踩坑的地方（§4.4）。

### 4.2 Via Layers 就是"跨层通行证"

Mark Net 在同一层内沿形状传播没问题；要**跨层**（M3 → V3 → M4），它必须知道"这两种金属之间，允许经由哪种孔连通"。这个知识来自 Via Layers 表：

| 三元组 | 含义 |
|---|---|
| `(M2) (V2) (M3)` | M2 与 M3 之间允许经 V2 传播高亮 |
| `(M1) (V1) (M2)` | M1 与 M2 之间允许经 V1 传播 |
| `(M3) (V3) (M4)` | M3 与 M4 之间允许经 V3 传播 |

- 每条三元组有独立 **Enable 勾选**：**没勾的组合，高亮就不许经它跨层。**
- 这张表**从 techfile 播种（seeded from the tech file）**：PDK 的 techfile 里定义了哪些层叠连接，表里通常就有哪些行。所以换 PDK、换 Attch 的技术库，表可能就变了（🔶 Q-004）。

### 4.3 为什么会"点不亮 M4"

把机制串起来，用户看到的现象可以这样解释（**机制为 E3，本项目的具体成因仍未复现验证**）：

```
点 M3 高亮 → 工具沿 M3 形状传播
        → 想跨到 M4，但 Via Layers 里没有 (M3)(V3)(M4)
           （或有但 Enable 未勾选）
        → 高亮在 M3 处停止 → "M4 点不亮"
```

师傅说"可以添加孔"，对应的动作是：在 `MarkNet Options → Via Layers` 里**增一条 (M3)(V3)(M4) 并 Enable**（或用 F3 → "Select Via Layers" 手动勾选）。这样高亮才被允许经 V3 走到 M4。

> ⚠️ 术语澄清：师傅口语里的"加孔"，在这里指的是**加一条"允许经 V3 跨层"的高亮规则**，**不是在版图上真的放一个 V3 几何**。两者完全不同——见 §4.4 与 §8。究竟指哪一种，仍需向师傅/用户确认（Q-085）。

### 4.4 三条必须分清的界线（本条目核心价值）

| 界线 | 说法 | 后果 |
|---|---|---|
| **高亮点不亮 ≠ 电气连接通断** | Via Layers 只控制"高亮显示能不能跨层"，不改数据库、不改连接 | M4 点不亮，可能是"高亮没被允许跨层"，**不能**据此断言 M3/M4 电气断开；反过来，高亮连上了也不等于 LVS 通过 |
| **Via Layers 定义孔 ≠ 版图真的打孔** | 在选项表里加 (M3)(V3)(M4) 只是给"查看工具"发通行证；版图上没有 V3 几何，物理就仍不通 | 误以为"加规则 = 连上了"，跳过真正该画的 via 或该跑的 LVS |
| **Mark Net 传播 ≠ LVS 提取连接** | 前者基于 shape + Via Layers；后者由 rule deck 的 connectivity 定义驱动 | 用 Mark Net 高亮去判断"连通性对不对"是**间接证据**，最终判据是 LVS / 提取网表（见 07-11） |

> 这与上一轮 [04-15 软连接](../../04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md)的纪律同源：**"工具显示通过/点亮"不等于"物理正确"**（纪律 D1）。高亮是查看手段，不是验证结论。

### 4.5 为什么有的孔组合没被勾选

截图里 `(AA)(CT)(M1)`、`(GT)(CT)(M1)`、`(P2)(CT)(M1)`（有源区/多晶经 CT 到 M1）**未勾选**，而纯金属层间 `(M2)(V2)(M3)`、`(M1)(V1)(M2)`、`(M3)(V3)(M4)` 勾选。

公开资料里 Cadence 工程师给出的常见做法是：**关掉到 diffusion/active 的 contact 组合，避免高亮顺着衬底/有源区把所有东西串成一片**（"turn off NP, PP, CO to prevent highlighting the substrate"）。这与 [04-13 不同电位 DIFF](../../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md)"连续有源区易被误判为同一节点"是同一类问题。

> 本项目这三行为何未勾选（PDK 默认？前人手动关的？），未确认 → Q-087。

## 5. 为什么需要

- **看网络走向**：模拟版图里一条 net 常跨多层金属，Mark Net 是最快的"连线追踪器"。
- **验证连通范围**：判断某 net 是否覆盖了它该覆盖的图形、有没有多余图形被带进来（04-13 / 04-12 的排查步骤都用到高亮）。
- **边界**：正因为这些排查步骤都依赖高亮，**如果 Via Layers 没配全，这些"高亮判据"会集体失灵**——这是本条目对现有知识库最重要的补充。

## 6. 适用场景

| 场景 | 是否适用 |
|---|---|
| 点选某层图形，快速看清它在各层的走向 | ✅ 主用途 |
| 排查"为什么这条 net 高亮只亮一半 / 某层点不亮" | ✅ 本条目场景 |
| 判断电气上是否真的连通、能否替代 LVS | ❌ 高亮只是间接证据，判据是 LVS / 提取网表 |
| 判断某条 via 的 DRC 是否合规 | ❌ 属于 07 DRC，不靠高亮 |
| 公司有统一的 marknet.tf / 约束组 | 🟡 优先用团队配置，而非每人临时加规则（见 §7 Step 5、Q-089） |

## 7. Virtuoso / Calibre 实际操作

> ⚠️ 菜单路径随版本变化（Q-001 / Q-089）；下列以 IC61x 常见路径为准，**在本环境逐项确认后再固化为操作建议**。

**Step 1 · 发起 Mark Net**
- 目的：高亮目标 net。
- 操作：`Connectivity → Nets → Mark`（IC61x），点选目标图形。
- 观察点：高亮覆盖了哪些层、在哪一层停住。

**Step 2 · 打开选项表**
- 目的：查看/修改跨层传播规则。
- 操作：在未点选前按 `F3` 调出 `MarkNet Options`（官方答复：F3 可改 "Via Layers used by Mark Net"）；截图显示该面板有 `Options / Via Layers / Connected Layers / Stop Layers` 四个页签。
- 观察点：当前在 `Via Layers` 页。

**Step 3 · 检查目标孔组合**
- 目的：确认跨层路径是否被允许。
- 操作：在 Via Layers 列表里找 `(layer1)(viaLayer)(layer2)` 三元组；本现场目标是 `(M3)(V3)(M4)`。
- 观察点：该行是否存在、**Enable 是否勾选**。截图里该行**已存在且勾选**。

**Step 4 · 需要时新增一条**
- 目的：补上缺失的跨层规则。
- 操作：在 `Add Via Layers` 区填 `layer1=M3 / viaLayer=V3 / layer2=M4`（截图已填），点 `Add`；或用 "Select Via Layers" 手动勾选。
- 观察点：新行出现在列表且 Enable 勾选。→ 这是师傅建议的"加孔"动作（Q-085）。

**Step 5 · 固化配置（可选，需团队同意）**
- 目的：避免每次手动加。
- 操作：Cadence 答复给出两条路——① 把连接规则写进 techfile 的 `layerRules/viaLayers`（公开教程示例：`layerRules(viaLayers((metal1 via metal2)))`，加载时与 techfile merge）；② 用约束组（constraint group）的 `validVias` / `validLayers`，配合 cdsenv 设置。**两者都会改到团队共享的技术配置，须先经 PDK/流程负责人确认**（Q-089），不要个人私自改 techfile。

**Step 6 · 回读验证**
- 目的：确认改动真的解决了问题、且没引入副作用。
- 操作：重新 Mark Net 点 M3 → 看 M4 是否点亮；再跑一次该 net 的 LVS / 连通性检查作对照（Q-086 / Q-088）。
- 观察点：高亮范围与 LVS 结论是否一致；若高亮亮了但 LVS 报 open，说明物理 via 缺失，必须补几何（§4.4）。

## 8. 常见错误

| 现象 | 原因 | 后果 |
|---|---|---|
| M4 点不亮，以为 M3/M4 电气断开 | Via Layers 缺 `(M3)(V3)(M4)` 或未勾选，高亮无法跨 V3 | 误判为 Open，盲目补 via 或改连接；实际可能只是查看配置问题 |
| 在选项表加了孔规则，就以为"连上了" | 把 Via Layers 规则当成版图几何 | 版图里其实没有 V3 → LVS 仍报 open，交付出错（§4.4） |
| 高亮顺着衬底/有源区把所有东西点亮 | 到 diffusion/poly 的 CT 组合被勾选 | 误判全片短路；应按 §4.5 关掉相关 CT 组合 |
| 换个工程/同事的机器，同样的高亮行为不一样 | Via Layers 从各自 techfile 播种，或加载了不同 LSW Info / 约束组 | 误以为数据坏了；先对齐技术库与配置（Q-004 / Q-089） |
| 用 Mark Net 高亮代替 LVS 判连通 | 混淆"查看"与"验证" | 高亮看着连上了，LVS 却报错或反之；判据必须是提取网表 |

## 9. 排查方法（"点不亮"时按顺序）

1. **确认对象**：点不亮的是哪个 net、哪一层；复现步骤（Q-086）。
2. **看高亮停在哪一层**：停在下层 → 怀疑"缺跨层规则"；整片都没亮 → 怀疑点选/显示问题（回到 [LSW 条目](../01_shortcuts_mouse/lsw_layer_panel_shift_click.md) 查 visible/selectable）。
3. **F3 打开 MarkNet Options → Via Layers**，找目标孔组合是否存在、Enable 是否勾选（本现场：`(M3)(V3)(M4)`）。
4. **查 techfile 播种**：该组合是否在技术库连接定义里；换库/换 PDK 是否丢失（Q-004 / Q-087）。
5. **补规则后回读**：重新高亮，M4 是否点亮。
6. **用 LVS 交叉验证**：对同一 net 跑连通性检查——高亮与 LVS 结论是否一致（Q-086 / Q-088）。**只有两者一致，才能下"连接正确"的结论。**
7. **判断物理几何**：若高亮亮了、LVS 仍 open → 版图缺真实 V3 几何，补 via（此时才轮到"真的打孔"）。

## 10. 验证方法

| 手段 | 看什么 | 判据 |
|---|---|---|
| Mark Net 高亮 | 点 M3，M4 是否点亮、范围是否符合预期 | Via Layers 规则生效；但仅是显示层证据 |
| LVS / 提取网表 | 该 net 在 M3/M4 的连接关系 | **最终判据**：LVS 通过（在当前 deck 下无报错） |
| 几何读数 | 目标位置是否真有 V3 几何、enclosure 是否合规 | 区分"规则允许"与"物理存在" |
| 跨配置对比 | 换 techfile / 约束组后行为是否变化 | 确认配置来源（Q-089） |

> 按纪律 D1：写"在当前 deck 下 LVS 无报错"，不写"完全合规"。

## 11. PDK 或公司流程差异

| 项 | 差异点 | 标注 |
|---|---|---|
| 层名与层叠 | `(M3)(V3)(M4)` 的命名随 PDK 而变；有的 PDK 用 via1/via2 数字编号 | 🔶 Q-004 |
| techfile 播种内容 | 哪些孔组合默认存在/勾选，由技术库连接定义决定 | 🔶 Q-004 / Q-087 |
| 菜单路径与面板 | `Connectivity → Nets → Mark`、`F3`、四个页签随版本变化 | 🔷 Q-001 / Q-089 |
| 团队配置方式 | 临时加规则 / marknet.tf / 约束组，取决于公司流程 | 🟣 Q-089 |
| 是否允许个人改 techfile | 一般不允许，须 PDK 负责人统一维护 | 🟣 Q-089 |

## 12. 相关知识链接

- 本库：[05-12 电气连接 / 物理连接 / 命名体系](../../05_Routing_System/01_basic/connection_vs_naming.md)（几何 / connectivity / 命名三层分工）
- 本库：[04-13 不同电位的 DIFF](../../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md)（"高亮 net 判断连通"的判据前提）
- 本库：[04-12 MOS 电容的 Nwell 电位隔离](../../04_Layout_Optimization/03_isolation/nwell_potential_isolation.md)（用 net 高亮查阱是否被合并）
- 本库：[04-15 衬底隔离与 LVS 软连接](../../04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md)（"工具显示通过 ≠ 物理正确"，纪律 D1）
- 本库：[07-11 验证工件与八组易混淆概念](../../07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md)（LVS Pass 与版图质量）
- 本库：[LSW 图层列表](../01_shortcuts_mouse/lsw_layer_panel_shift_click.md)（visible/selectable 与显示状态）
- 本库：[GLOSSARY.md](../../GLOSSARY.md)（Mark Net / Via Layers / Net Highlight 术语）
- 本库：[OPEN_QUESTIONS.md](../../OPEN_QUESTIONS.md) Q-085 ~ Q-089
- 本库：[09-03 Techfile 与 markNetOptions 三级覆盖](../../09_PDK_And_Technology/03_techfile/techfile_and_marknet_config.md)
- 官方手册（E3，2026-12-30 核验）：
  - 《Virtuoso Layout Suite L User Guide》（IC6.1.8, pp.667–671）：明确 Mark Net **不 highlight 椭圆网络或圆形 Via**（p.669）；依赖 techfile `viaDefs` 播种（p.669）；`markNetOptions` 按「工艺库默认 → 当前工作目录覆盖 → `markNetOptionsFile` 环境变量」三级优先级加载（pp.669–670）；想在某 Via 处停追踪，**官方建议去 `Via Layers` 取消勾选，而非加在 `Stop Layers`**（p.669）。
  - 《Virtuoso Layout Suite L Frequently Asked Questions》（IC6.1.8, pp.5–7）：`markNetAutoColorCycle=nil` + `markNetThickline=t` 可固定高亮颜色与粗线；IC6.1.6+ 提供 `leMarkNet` / `leSaveMarkNet` / `leUnmarkNet`。
- 外部：Cadence 官方社区 Cadence Technology Forums（Andrew Beckett 关于 Mark Net / F3 / Via Layers / validVias 的多篇答复）；公开 `marknet.tf` 的 `layerRules(viaLayers(...))` 配置教程（E4，仅作方向参考，非本项目配置）
