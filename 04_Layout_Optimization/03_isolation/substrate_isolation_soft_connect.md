# 衬底隔离的两种层次与 LVS 软连接（DNW 环 / SUBD·PSUB2 / Soft Connect）

> 状态：🟡 draft

| 项 | 内容 |
|---|---|
| 适用工具版本 | 概念与工具无关（物理隔离属器件层；软连接属 LVS 连通性建模）；Calibre SVRF 语法随版本变化 → Q-002 |
| 适用 PDK | 🔶 强依赖：SUBD/PSUB2 层名是否存在、DNW 是否提供、SCONNECT/SOFTCHK 如何在 deck 中定义、电位域约定全部随 PDK 变 → Q-004 / Q-079 / Q-080 |
| 证据来源 | PN 结反偏隔离、高阻层连通性：通用器件物理（E3）；Calibre `SCONNECT` / `LVS SOFTCHK`、PSUB2/SUBD 为 LVS mark layer 的机制：多篇公开技术文章 + 专利交叉印证（E4）；**本项目 PDK 是否如此定义未验证** |
| 证据等级 | E3（隔离物理与概念）／ E4（工具语法与 mark layer 机制，公开资料）／ E5（本项目的具体后果，未验证） |
| 验证日期 | 未验证（概念层已核对；本 PDK 层名、规则、电位域未查） |
| 相关案例 | [CASE-003](../../cases/CASE-003_substrate_floating_and_shared.md)（用户实测：DNW 环可隔开衬底；非 DNW 器件加 SUBD 后 LVS 过，师傅提示"可能有问题，软连接"） |
| 修改记录 | 2026-11-17 · 初稿 · 建立"物理隔离 vs 验证层声明"两层次、软连接/SUBD 机制、为何"LVS 过≠安全"取决于电位差 |

## 1. 名称

衬底隔离的两种层次与 LVS 软连接

## 2. 英文名称与缩写

Substrate Isolation / Soft Connect (Soft Check / SCONNECT) / Stamping Conflict / PSUB2 / SUBD / Deep N-Well Isolation

## 3. 定义

把两个本应独立的衬底/body 节点"隔开"，有**两种完全不同层次**的手段，混淆它们是本主题最高频的错误：

- **物理隔离**：用掺杂结构（DNW / 三阱 / 反偏 PN 结）在硅片上**真的切断**低阻通路。
- **验证层声明**：用一个 **mark layer**（如 PSUB2 / SUBD）告诉 LVS 工具"把这块区域当成独立节点"，**让工具不再报错**，但硅片上的衬底**并没有被物理切断**。

> **软连接（Soft Connect）**：LVS 在提取连通性时，对阱/衬底这类**高阻阻性层**上的连接的一种建模方式——两个 net 经高阻层相通，这种"通"不是低阻金属连接，是否算错误取决于工具规则与电位关系。

**一句话结论（本篇核心）**：
> **DNW 环改的是物理，所以"隔开"是真隔开；SUBD/PSUB2 改的是 LVS 的规则判断，所以"LVS 过了"只代表工具按声明接受了，不等于物理上没有漏电/闩锁/噪声路径。** 师傅说的"可能有问题"是对的——是否有问题取决于**这两个节点在工作时是否存在真实电位差**。

## 4. 工作原理

### 4.1 第一层：物理隔离（DNW / 三阱 / 反偏结）

通用器件物理（E3）：

```
剖面（DNW 隔离一个 p 阱岛）：

  p-well（局部，接自己的电位，如负压/噪声域）
   │  ══════ 反偏 PN 结 ══════   ← p-well 与 DNW 之间的结
  n-type DNW（深 N 阱，接高电位，反偏）
   │  ══════ 反偏 PN 结 ══════   ← DNW 与 p-substrate 之间的结
  p-substrate（全局，通常 VSS）
```

- 两个**背靠背反偏 PN 结**形成耗尽层，只要反偏维持，就没有低阻通路 → 物理上真的隔开。
- 成立前提（缺一不可）：
  1. 工艺提供 DNW / 三阱层（🔶 Q-073 / Q-061）；
  2. 该器件**本身就是 DNW 器件**——用户所说"前提是 DNW 器件"正是这个意思：没有这层物理结构，就无从谈起；
  3. DNW 接到**足够高且确定的反偏电位**，不能悬空（呼应 04-12 §4.1 的浮空阱风险）；
  4. 被隔离的 p 阱有自己的 tap / body tie 接到目标 net。
- 代价：面积、工艺成本、需要 PDK 支持、反偏电位规划。

> 这一层是**真隔离**：DRC/LVS 只是确认几何与连接符合规则，隔离本身由半导体物理保证。

### 4.2 第二层：验证层声明（SUBD / PSUB2 mark layer）

公开资料交叉印证（E4）：

- **PSUB2 / SUBD / ASUB** 是 foundry 在 LVS 规则里定义的一种 **标识层（mark layer / dummy layer）**。它**不是**真实掺杂层，不在硅片上形成任何结构，只在 LVS 网表提取时被消费。
- 典型机制（公开文章示例，语法与数值因工具/PDK 而异，**不是本项目配置** → Q-079）：
  ```
  RING  = SIZE PSUB2 BY <某小量> NOT PSUB2     # 沿 mark layer 边界生成一圈细环
  pwell = (BULK NOT NW) NOT RING               # 用该环把衬底"切"成不同节点
  DEVICE MN(nch) ngate polynsd nsd pwell       # 把被切开区域定义为 MOS 的 body 端
  ```
- 效果：被 SUBD/PSUB2 包围的区域，在**提取网表里**被当成**独立衬底节点**。于是原本会被报 soft connect / stamping conflict 的"多个 net 接到同一块 p-sub"，LVS 不再报 → LVS 过。
- 关键区别：**环切的是 LVS 的规则，不是硅片的衬底**。硅片上那块 p-sub 依旧连续、依旧有电阻。

> 不同 foundry 对这个 mark layer 的命名不同：PSUB2、SUBD、ASUB 等；公开资料明确指出"有些 Foundry 用 SUBD 来定义，其含义与 PSUB2 完全类似"（E4，本项目具体命名待确认 → Q-080）。

### 4.3 软连接（Soft Connect）到底是什么

Calibre/SVRF 语境（E4）：

| 概念 | 含义 |
|---|---|
| **阻性层（resistive layer）** | Nwell / Pwell / 衬底 / DNW 这类**高阻**半导体层，不是理想导体。不同 net 可以接到同一块阻性层的不同位置。 |
| **SCONNECT** | LVS 规则里定义"软连接"的命令，形如 `SCONNECT upper lower [BY contact]`。连接信息**单向**从上层传到下层，不反向传递——目的正是让不同 net 共享一块高阻阱/衬底时**不互相污染连通性**。 |
| **Soft Check / SOFTCHK** | `LVS SOFTCHK ...` 用来**检测并报告**有问题的软连接冲突；报告里会列出涉及的 net 与路径（如 "through PSUB" / "through NWELL"）。 |
| **Stamping Conflict** | 多个 net 想给同一块阻性层"打标"（赋 net 名），工具无法确定该用哪个 → 冲突报错。 |

**软连接本身不是错误，而是一种建模**。它是"真风险"还是"可接受的设计意图"，取决于电位关系：

- **可接受**：若两个节点在工作时**电位恒等**（典型如 AGND = DGND = 0V，物理上本来就共衬底），高阻通路上没有电位差 → 没有漏电，软连接只是被显式声明接受。专利文献对这类场景有明确说明（E4）。
- **真风险**：若两个节点间**存在真实电位差**（如一个接负压、一个是噪声域、不同电源域且电位不同），高阻通路会漏电，并可能引发闩锁、衬底噪声耦合。

### 4.4 为什么"LVS 能过"仍"可能有问题"

把上面三层串起来，就是用户这次遇到的现象：

```
加 SUBD/PSUB2
   ↓
LVS 把该区域当成独立节点 → 不再报 soft connect / stamping conflict
   ↓
LVS PASS ✅
   ↓
但硅片上的 p-sub 仍然连续（SUBD 不是物理结构）
   ↓
若两节点存在真实电位差 → 漏电 / 闩锁 / 噪声耦合风险依然存在 ❌
若两节点电位恒等（如都 0V） → 通常无害
```

这正是纪律 **D1（验证通过 ≠ 数据合规）** 的又一个实例：**LVS 过只说明"工具按规则接受了这份声明"，不说明"物理上没有风险"**。所以：

- 不能因为"加了 SUBD 后 LVS 过"就断言隔离安全；
- 也不能因为"有软连接"就断言一定有问题——要先看电位差。

### 4.5 两种手段对照

| 维度 | DNW 环（物理隔离） | SUBD / PSUB2（验证层声明） |
|---|---|---|
| 改的是 | 硅片物理结构（掺杂 + 反偏结） | LVS 规则判断（提取网表的节点划分） |
| 衬底真的断了吗 | **是**（反偏耗尽层阻断） | **否**（硅片仍连续） |
| LVS 为何过 | 物理上本就独立，连接符合规则 | 规则把区域声明为独立节点，不再报 soft connect |
| 前提 | 工艺提供 DNW、器件是 DNW 器件、反偏电位正确、tap齐全 | PDK 规则定义了该 mark layer、声明被接受 |
| 潜在问题 | 面积/成本/电位规划；反偏失效则隔离失效 | **若有真实电位差则漏电/闩锁/噪声，LVS 查不出** |
| 适用范围 | 需要真正隔离不同电位/噪声域 | 电位恒等的域（如 AGND/DGND 同 0V）做"合法性声明" |

> **不要混用判据**：SUBD 解决的是"LVS 不让过"的问题；DNW 解决的是"物理上要隔开"的问题。若需求是后者，只用 SUBD 是**用验证手段掩盖物理问题**。

## 5. 为什么需要

- 数模混合、多电源域设计里，"不同的地/衬底能不能共用"几乎必然遇到，且 LVS 会直接报错挡住签核。
- 两类手段外观上都"让 LVS 过了"，但物理含义天差地别；分不清就会用 mark layer 掩盖真实漏电/闩锁风险。
- 师傅"可能有问题，软连接"的提醒，本质是要求区分**工具通过**与**物理安全**——这是从"会跑 LVS"到"懂版图质量"的分水岭。

## 6. 适用场景

**该用物理隔离（DNW / 三阱 / 双 guard ring）**

- 两个域之间存在真实电位差（含负压、不同电源域）
- 噪声敏感模块（bandgap / VCO / LNA）需要阻断衬底耦合
- 有闩锁风险、需要真正隔离岛

**可用验证层声明（SUBD / PSUB2）**

- 两域电位在设计上恒等（如 AGND = DGND = 0V），只是 PAD/走线分开
- 目的是让 LVS 接受"这是两个名义上独立的地"，且已确认无电位差与噪声问题

**不适用**：把它当成"通用隔离手段"——不同电位/有噪声问题时，mark layer 不提供任何物理隔离。

## 7. Virtuoso / Calibre 实际操作

> ⚠️ 以下只给判读顺序，具体层名、命令写法、开关名随版本与 PDK 变化 → Q-002 / Q-079，本库不写未在本环境验证的路径与规则值。

**Step 1 · 确认"隔开"的意图**：两个节点是电位恒等，还是必须不同电位/隔离噪声？这是选择手段的唯一依据。

**Step 2 · 看 LVS 报告**：打开 soft check 段落，确认报的是 soft connect / stamping conflict，路径是 through PSUB / NWELL / DNW 中的哪一种（→ Q-083）。

**Step 3 · RVE 定位**：高亮相关 net 与 mark layer 区域，确认 SUBD/PSUB2 覆盖范围与 tap 位置。

**Step 4 · 判断电位差**：核对两节点在**所有工作模式**（含上电、负压、掉电、ESD）下的电位关系（→ Q-081）。

**Step 5 · 选手段**：有电位差 → 物理隔离；恒等 → 可用声明，并取得设计/前端确认（→ Q-082）。

**Step 6 · 回归**：加 DNW 后跑 DRC（反偏结间距、阱规则）+ LVS + ERC（浮空阱）；加 mark layer 后跑 LVS + soft check，确认不是全局关闭检查换来的通过。

## 8. 常见错误

| 现象 | 原因 | 后果 |
|---|---|---|
| "加了 SUBD，LVS 过了，肯定安全" | 把验证层声明当物理隔离 | 有电位差时漏电/闩锁/噪声，LVS 查不出 |
| "有软连接就是错误，全部要消除" | 把软连接建模当物理缺陷 | 对电位恒等的域做无谓返工 |
| 全局关掉 soft check 换 LVS 通过 | 一刀切禁用检查 | 掩盖真实漏电路径，签核风险 |
| DNW 加了但没接反偏电位 / 悬空 | 反偏未建立 | 隔离失效，浮空岛行为不可预测 |
| 非 DNW 器件硬套 DNW 环 | 工艺/器件不支持该结构 | 结构无效或 DRC 报错 |
| 以为 mark layer 会被流片 | 误把 dummy/mark layer 当真实层 | 对物理隔离产生错误预期 |

## 9. 排查方法

1. **先问电位**：两节点是否存在真实电位差？—— 决定一切。
2. **再问手段**：当前用的是物理结构（DNW）还是验证声明（SUBD）？
3. **看报告**：LVS soft check 段落 + RVE 路径。
4. **核前置**：DNW 是否反偏到位、tap 是否齐全；mark layer 是否被本 PDK 规则正确消费。
5. **查风险**：闩锁、衬底噪声、漏电路径是否已评估（→ 07 ERC / 后仿）。
6. **回归**：DRC → LVS → ERC 按序重跑。

## 10. 验证方法

| 检查 | 做法 | 合格判据 |
|---|---|---|
| 物理隔离有效 | 确认 DNW 反偏、结隔离几何、tap 齐全 | 反偏结维持，无低阻通路 |
| 声明被接受 | LVS + soft check（不是全局关闭） | 目标 conflict 消除，其余检查仍在 |
| 电位关系 | 全工作模式电位核对 | 电位恒等（可声明）或已做物理隔离（有压差） |
| 无闩锁/漏电 | ERC / 后仿 / 必要时实测 | 无闩锁、无异常衬底电流 |

## 11. PDK 或工具版本差异

| 项 | 差异点 | 标注 |
|---|---|---|
| mark layer 名称 | PSUB2 / SUBD / ASUB 等，各 foundry 不同 | 🔶 Q-080 |
| mark layer 是否定义 | 有的 PDK LVS 文件无此定义，需用 NW ring / Isolate Ring 等方式 | 🔶 Q-079 |
| SCONNECT / SOFTCHK 语法 | 随 Calibre 版本与 deck 变化 | 🔶 Q-002 |
| DNW / 三阱是否可用 | 决定能否做物理隔离 | 🔶 Q-073 |
| 名义地电位约定 | AGND/DGND 是否恒等由系统设计决定 | 🔶 Q-081 |

> **边界声明**：本篇讲的是跨工具、跨 PDK 成立的**概念分界与判断逻辑**。公开的 SVRF 语句与 mark layer 机制仅作机制说明（E4），**不是本项目的规则配置**；具体层名、命令、数值一律以本 PDK / 本工具文档为准（→ Q-079 / Q-080）。

## 12. 相关知识链接

- 本库：[CASE-003 衬底悬空与共用](../../cases/CASE-003_substrate_floating_and_shared.md)（本篇由其实测发现派生）
- 本库：[04-12 MOS 电容的 Nwell 电位隔离](nwell_potential_isolation.md)（阱的浮空/合并/反偏基础）
- 本库：[04-13 不同电位的 DIFF](diffusion_potential_isolation.md)（有源区 vs 阱的隔离判据）
- 本库：[05-12 连接与命名体系](../../05_Routing_System/01_basic/connection_vs_naming.md)（连通性 vs 物理 vs 命名）
- 本库：[07-10 检查项与错误类型全景](../../07_Physical_Verification/01_drc/verification_check_categories.md)｜[07-11 验证工件与易混淆概念](../../07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md)
- 本库：[GLOSSARY §F 验证 / §I 混淆对](../../GLOSSARY.md)｜[04 模块说明](../README.md)
- 官方手册（E3，2026-12-30 核验）：《Virtuoso Layout Suite XL User Guide》（IC6.1.8, pp.635–637 *Connectivity Extraction from Substrate and Well Layers*）明确指出：soft connection 的极化方向为**单向**（from polarization source to soft-connect object），且**“The extractor does not report soft-connect design errors, such as a floating well shape or substrate area... To detect such errors, tools such as Cadence PVS can be used.”**——这直接为纪律 D1（工具未报错 ≠ 无浮空/软连接风险）提供了 IC6.1.8 官方原文依据。
- 外部：本 PDK 的 LVS rule deck 中 PSUB2/SUBD、SCONNECT、SOFTCHK 相关章节（⚠️ 待补 → Q-079 / Q-080）；公开技术文章与专利 CN116029258（E4，仅作机制说明）
