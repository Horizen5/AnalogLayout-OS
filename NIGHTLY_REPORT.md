# NIGHTLY_REPORT · 夜间自主维护执行记录

> 本文件是**执行记录**，不是知识条目，不参与 [INDEX.md](INDEX.md) 的条目编号。
> 按本轮任务约束：全程自主执行，**未发送任何聊天消息、进度通知、邮件、推送或其他主动提醒**；**未向用户提问**；无法确定的事项一律登记到 [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md) 后继续其他任务；任务完成后**不主动汇报**，工作总结留待用户下一次主动打开对话时提供。

| 项 | 内容 |
|---|---|
| 执行日期 | 2026-11-17（GMT+8），夜间自主维护窗口 |
| 仓库 | `Horizen5/AnalogLayout-OS`（**私有**），分支 `main` |
| 起始基线 | `97275e8 docs(index): wire five new entries and log their open questions` |
| 仓库规模 | 38 个 Markdown / 112 个文件；13 个一级模块 + `cases/` + `docs/` + `assets/` |
| 本轮改动 | **18 个文件增量修改 + 3 个新建知识条目 + 1 个新建报告**（`git diff --stat`：+350 / −21，不含新文件） |
| 新增概念条目 | 07-10、07-11、05-12（均已在 INDEX 登记） |
| 新增待确认项 | Q-063 ~ Q-068（共 6 项） |
| 未结案 | CASE-001 / CASE-002 仍为 🟡 分析中（**本轮不结案**，理由见 §4） |

---

## 1. 仓库基线与总体判断

仓库已是一套**治理相当完整**的个人知识库：12 字段模板 + 7 项元信息块 + 证据等级 E1–E5 + 状态标记 + 脱敏红线 + 三条判据纪律（D1/D2/D3），且 5 个"今日讨论"技术条目、2 个 CASE 均已存在。因此本轮的定位是**审查 + 增量完善 + 补缺口**，不是从零建档；全程遵循"保留有价值内容、不重复创建、不建空壳、不随意移动文件、优先增量修改"。

---

## 2. 第一部分 · 仓库整体检查（10 项逐项结论）

| # | 检查项 | 结论 | 本轮动作 |
|---|---|---|---|
| 1 | 完整目录结构 | 13 个一级模块编号连续、子目录编号固定、`cases/` / `docs/` / `assets/` 齐备；**分类合理，无需调整目录** | 未移动任何文件 |
| 2 | `README.md` 准确性 | 定位、纪律、脱敏、边界均与实际一致；发现：目录树缺 `NIGHTLY_REPORT.md`；**`README` 目录树与 `INDEX` §0 两处**把 ROADMAP 注记为 `L1→L5`，而 ROADMAP 实际为 **L0–L5** | 两处均修正为 `L0→L5`，补目录树条目与说明 |
| 3 | `INDEX.md` 是否含全部有效文档 | 条目覆盖完整，但 **01–10 各模块 `README.md` 没有入口链接**（只有 11/12/13 有），属可检索性缺口；另缺 3 个新条目 | 每章标题下加「模块说明」链接；登记 05-12 / 07-10 / 07-11；§0 补 `NIGHTLY_REPORT.md` |
| 4 | `ROADMAP.md` 与进度一致性 | **一致，无需改动**：当前 "L1→L2 过渡""本季度重点补齐 04 匹配 + 07 验证、CASE-001/002 结案"与仓库现状吻合（04 匹配类仍全 todo，两个 CASE 未结案） | 未改动正文；本轮补 07 概念条目，属推进该重点 |
| 5 | `CONTRIBUTING.md` 合理性 | 发现**规则与实际冲突**：原写"文件超过 200 行即拆分"，但本库 7 个完整条目多为 170–250 行（3 个超过 200 行），照规则应全拆——明显过时。另脱敏 grep 模式含 `内部`，在本库高频误报 | 改为"180–260 行属正常，仅在 >3 个独立主题或 >300 行且可独立成篇时拆分"；补充误报提示 |
| 6 | 命名 / 标题 / 格式 | 全部 41 个 Markdown **均有 H1**；文件名全小写下划线、案例 `CASE-NNN_xxx.md`；10 个知识条目 **12 字段 + 7 项元信息全部齐全** | 无需修正 |
| 7 | 失效链接 / 重复内容 / 孤立文件 | 发现 **2 个失效占位链接**（`KNOWLEDGE_TEMPLATE.md` 旧格式示例里的 `(...)`）、**8 个指向目录而非文件的链接**、**5 个未被任何 md 引用的孤立 README/模板** | 全部修复；复核后 **0 死链 / 0 目录链接 / 0 孤立文件** |
| 8 | 目录分类合理性 | 合理。用户列出的知识点均有对应归属（04 隔离/器件、01 操作、05 布线、07 验证、13 TOP） | **不重排、不插队** |
| 9 | 同一知识点重复维护 | **不构成风险**：D1–D3 纪律的唯一权威定义在 `README.md §1.1`，`GLOSSARY §I`、`CONTRIBUTING`、`KNOWLEDGE_TEMPLATE` 及各条目 §10 均为**引用**而非各自维护一份定义。本轮新增的 04 README 术语表明确只做"归属/状态映射"，定义统一指向 GLOSSARY | 保持"单一定义 + 多处引用"结构 |
| 10 | 内容过时 / 模糊 / 缺操作步骤 | 未发现编造或过时结论；`grid_fundamentals.md` 的菜单路径已标"待确认"，todo 条目为规划占位而非空壳；**最大缺口是 07 模块子目录全空**（9 个条目全 todo） | 见 §5，新建 2 个实质条目；未灌水式创建 9 个空文件 |

---

## 3. 第二部分 · 5 个技术知识点（**均已存在 → 完善原文档，未新建重复文件**）

| 知识点 | 原文件 | 本轮补充 |
|---|---|---|
| 1. MOS 电容与 Nwell 电位隔离 | `04_Layout_Optimization/03_isolation/nwell_potential_isolation.md` | 新增 **§4.0 六构件分层表**（Nwell / Nwell Tap / DIFF / N+·P+ Implant / STI / Contact 各自决定什么、不决定什么）、**§4.5 MOS 电容衬底与阱偏置**（Nwell 电容 vs NMOS 电容、C–V 非线性·累积/耗尽/反型、体效应、下极板非理想地）、**§4.6 四类拆阱判据**（器件结构 / 阱结构 / PDK 规则 / 设计要求）。**明确写死**：不同电位 DIFF ≠ 不同电位 Nwell；不同电位器件**不必然**要求独立 Nwell（PMOS 源漏即反例） |
| 2. 不同电位 DIFF / OD / Active | `04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md` | 补 **N+ / P+ diffusion 的术语与构成**（同一 DIFF + 不同注入掩膜，不是两种层）、**Contact 如何把有源区接到金属**、**Nwell/Pwell 与 DIFF 的关系**；新增 **§4.5 物理结构 ≠ 电气连接四条判据**（图形相邻 ≠ 电气连接、同一图层 ≠ 同一网络、同一口阱 ≠ 同一节点、跨层重叠 ≠ 短路） |
| 3. Fly Pin / `_vfpPlacePin()` | `05_Routing_System/06_pin_access/fly_pin_placement.md` | 新增 **Step 1 补充：公开社区资料（E4）** 与 **Step 8：使用后检查 Pin 位置与 Net Name**。E4 资料仅作核实方向，**未据此写参数表、返回值或完整 SKILL 示例**；仍明确该函数为下划线前缀内部符号、SKILL Reference 未收录、跨版本不保证存在（Q-058） |
| 4. LSW Shift + 左键 | `01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md` | 补回**用户实测描述**"在 LSW 图层列表 Shift + 左键可进行图层显示效果的选择或调整"（原稿只写"另一种状态操作"，弱化了实测信息）；新增 **§4.5 逐项回答**用途 / 与普通左键区别 / 是否涉及颜色或可见性 / 是否改变 Layer Purpose / 是否影响 Technology File / 是否影响 Layer Mapping / 版本差异。**加粗强调：显示颜色变化 ≠ 真实版图图层变化**；标注"用户当前环境实测，其他版本待验证"（Q-059） |
| 5. 电阻 Segment / Connection | `04_Layout_Optimization/01_devices/resistor_segment_connection.md` | 新增 **§4.5 三层区分**（电气连接方式 / 物理排列方式 / Dummy 端子偏置方式）与 **§4.6 串并联及 dummy 排布 ASCII 示意**。**明确回答"Dummy 是否需要并联"没有通用答案**，不能写成所有 PDK / 所有电阻类型的规则（Q-060） |

> 五个条目全部追加了 2026-11-17 修改记录，并修复了各自 §12 中指向目录的链接（改为指向 04 模块 README 并标注"⬜ 待撰写"）。

---

## 4. 第三部分 · CASE-001 / CASE-002 完善

- **CASE-001** 新增 **§3.4 十概念集中对照**：Instance Origin / Snap Grid / Manufacturing Grid / **Routing Grid** / **Placement Grid** / PCell Master / PCell 参数 / PCell 内部实际几何边界 / 数据库坐标精度(DBU) / 旋转与镜像（后两项 Routing/Placement Grid 为原稿缺口，并明确"是否在本项目存在、取值是否相等完全依赖工具与 PDK"）。另写死三条结论：**Instance Origin 不在 Snap Grid ≠ PCell 内部图形不符合 Manufacturing Grid**；**DRC Pass 不代表内部坐标符合公司编辑格点规范**；**不能直接吸附所有图形**（会改变宽度/间距、VIA Enclosure、abutment 与电气连接）。
- **CASE-001 §5 新增 Step 0：统一 9 步排查流程总览**（检查 Origin → PCell 参数 → PCell Master → 内部 Poly/Active 边界 → 左右两侧尺寸 → 坐标精度与 DBU → 旋转镜像 → DRC → LVS），把两个 CASE 分散的步骤串成一条链，逐步映射到原有小节，**未改动原有编号与交叉引用**。
- **CASE-002** 新增 **§3.1 三类差异分法**（参数差异 / 实际几何差异 / 坐标精度问题），明确三者处置方向不同，避免把"1nm"直接归因为取整误差或工艺补偿（纪律 D3）。
- **两案均未结案**：本轮只有文档梳理，没有新的实测证据（DBU、mfg grid、CDF 全表、新建对照实例均未取得）。按仓库纪律，**E5 不得进结论、不得作处置依据**；未修改任何 PCell、未批量移动器件、未执行 H-003。

---

## 5. 第四部分 · Physical Verification 知识体系（本轮最大缺口）

07 模块原先只有 `README.md` 框架，9 个子目录全为空、9 个条目全 todo。按"不创建大量空文件"原则，**新建 2 个有实质内容的概念条目**（均含 12 字段 + 7 项元信息）：

| 编号 | 文件 | 覆盖内容 |
|---|---|---|
| **07-10** | `07_Physical_Verification/01_drc/verification_check_categories.md` | DRC 规则族 **Width / Spacing / Enclosure / Extension / Overlap / Notch / Area / Density / Via / Well / Implant / Antenna / Latch-up / Grid**（逐条含义 + 易误判点；特别注明 Latch-up 通常不是一条独立规则、Antenna 位置随 flow、Grid 常被 deck 漏查）；LVS 错误族 **Open / Short / Device Mismatch / Missing / Extra / Port / Net / Property / Parameter**；其他验证 **ERC / PEX / Antenna / Density Fill / EM-IR / Signoff / Runset / Rule Deck / SPICE Netlist / Device Filtering / RVE** |
| **07-11** | `07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md` | 工件五分类（规则/配置/数据/结果/流程结论）+ **逐条辨析 8 组易混淆概念**：DRC Runset vs Rule Deck、LVS Runset vs LVS Rule File、原理图网表 vs 提取网表、`.sp` 文件 vs LVS 规则文件、Device Filtering vs 普通器件筛选、**Ignore / Filter / Reduce / Remove**、DRC Pass vs 完整制造合规、LVS Pass vs 版图质量完全正确 |

技术边界处理：
- 明确 `Property Mismatch` 与 `Parameter Mismatch` 的**分界随工具与 LVS rule file 而异**，不套用单一工具定义（Q-063）。
- `Ignore / Filter / Reduce / Remove` 只给**概念区分**，明确写出"不是命令清单，是否为标准关键字、语义与默认值完全取决于本 EDA 工具与本 PDK"，并给出四步核实方向。
- **不把不同 EDA 工具 / 不同 PDK 的功能混为一谈**：两篇均标注"术语以 Calibre / SVRF 为例，其他工具不通用"，不写规则数值、不写具体命令、不写厂商名。
- 同步更新：07 模块 README（检查项全景引用 + 新增「已建条目」+ Q-063）、`INDEX.md` 07 章（07-10 / 07-11）、`GLOSSARY.md` §F（新增 LVS Rule File / Source·Extracted Netlist / Property·Parameter Mismatch / Density Fill）与 §I（新增 7 组混淆对）。

---

## 6. 第五部分 · Layout 与 Routing 知识体系

- 新建 **05-12** `05_Routing_System/01_basic/connection_vs_naming.md`：把**电气连接 / 物理连接 / 版图层级 / 网络名称 / Pin / Label / Terminal** 分成三层辨析，并把布线清单（Pin Management、Fly Pin、Wire Width/Spacing、Via Placement/Enclosure、Multi-Layer、Power/Signal、Cross Routing、Congestion、Top-Level）挂到这三层上。**含 4 组 ASCII 几何示意**：图形相邻不等于连接、同层不同 net、Cross Routing 靠层间介质不短路、Via Enclosure 四周余量、Pin/Label/Terminal/flight line 关系。
- `04_Layout_Optimization/README.md` 新增「术语对照」表：把用户列出的 MOS Matching / Common Centroid / Interdigitation / Dummy MOS / Multi-Finger / Differential Pair / Symmetry / Device Orientation / Well Isolation / Guard Ring / Substrate Contact / Parasitic C·R 等映射到子目录与状态，**定义统一指向 GLOSSARY，避免重复维护**。
- `05_Routing_System/README.md` 补「连接与命名是三件事」的关键认知、05-12 条目链接与 07-10 错误归类引用。

---

## 7. 结构优化、质量审查与**刻意未做**的事项

**已做的结构优化**：0 个文件移动 / 0 个文件删除 / 0 个历史记录或案例删除；仅做增量修改、3 个新条目、链接与索引同步。

**复核结果**（改后复跑全库扫描）：
- Markdown 41 个、内部链接 175 个：**0 死链、0 指向目录的链接、0 孤立文件**（修前为 2 / 8 / 5）。
- 全部 md 有 H1；10 个知识条目均 12 字段齐全 + 7 项元信息齐全。
- 41 个 md + `.gitignore` + `LICENSE` 敏感串扫描：**0 命中**；新文档未写入任何工艺规则数值、foundry 名称、截图或内部文档原文。
- `INDEX.md` 与所有相关链接已同步更新；`README.md` 目录树、状态说明一致。

**刻意未做**（均为任务约束或技术纪律）：
1. 未发送任何消息 / 通知 / 邮件 / 推送，未提问，未在完成后主动汇报。
2. **未编造技术结论**：`_vfpPlacePin()` 的参数表、返回值、完整 SKILL 示例一律不写；LSW Shift 手势的确切语义标为待复现；dummy 并联、Gate 0.001 μm、0.005 μm 一律不写成通用规则。
3. 未把 0.005 μm 认定为 Manufacturing Grid；未把 Gate 单侧 0.001 μm 认定为工艺补偿；未断言 DRC/LVS Pass 等于合规或质量正确。
4. **未修改任何 PCell、未批量移动/吸附器件、未给 CASE-001/002 结案**（无新实测证据）。
5. 未为凑数量创建 9 个 07 空壳条目；未重排目录；未删除任何有价值的历史内容。
6. 未把不同 EDA 工具 / 不同 PDK 的规则名、字段、数值互相套用。

---

## 8. 技术准确性与证据处理

- **外部核查**：针对 `_vfpPlacePin` 做过一次公开检索。结果来自中文个人博客与公众号转载（**E4**），与仓库条目在"需 XL 状态、需 P&R Boundary、pin 需预先生成、CIW 可调用、不凭空创建 pin"等前置条件上**相互印证**；同时补充了几条此前未记录的说法（目标走线需带对应 net 名称、Display Level 0/1、cell type = softMacro、pin/Label 自动匹配层次与线宽），**全部标注 E4 待验证**（Q-064）。同一批资料出现两种函数写法，进一步支持"内部符号、不可作调用依据"的判断。
- **未独立核实项**：仓库内 IC6.1.8 手册引文的具体页码 / 章节号（pp.41–51、p.472、p.657、pp.137–142、pp.170–171、"SKILL Reference 2442 页"）本轮无法取得本地手册复核，**未改动、未删除，也未升级证据等级**，登记为 Q-065 供用户以本地手册核对。
- **所有新条目**的元信息均如实标注 E3（通用原理）/ E5（本项目具体值未验证）、"验证日期：未验证"，未把概念辨析伪装成本环境实测。

---

## 9. 安全提醒（不写入任何凭据内容）

本轮任务输入末尾疑似附带了一段 **GitHub 个人凭据文本**（出现在被截断的句子里）。该文本**仅用于本次私有仓库的克隆与推送认证**，未写入任何仓库文件、未出现在任何报告正文、链接或提交信息中；本轮已对全部 Markdown 与配置文件做关键字扫描，确认无命中。**建议用户在方便时轮换该凭据**，避免聊天记录留存带来的风险。

另：任务输入在"不要将不同工艺 …"处被截断，按上下文理解为"不要将不同工艺 / PDK / EDA 工具的功能混为一谈"（与第四部分要求一致），已按此执行并登记 Q-068 待确认原意。

---

## 10. 提交记录

按 [CONTRIBUTING.md](CONTRIBUTING.md)「一次提交一件事」拆分为 **5 个提交**（均显式 `git add` 指定文件，未使用 `git add -A`），格式 `<type>(<scope>): <subject>`：

| 序 | hash | 主题 | 范围 |
|---|---|---|---|
| 1 | `77424fc` | `fix(governance): align roadmap labels, fix broken links and entry-length rule` | README / CONTRIBUTING / 模板 / 11 README / T-001 |
| 2 | `e1f3529` | `docs(01,04,05): complete five discussed entries and add connection/naming entry` | 5 个技术条目完善 + 04/05 模块 README + 05-12 新条目 |
| 3 | `e0cfb4a` | `case(CASE-001,002): add ten-concept matrix and nine-step investigation flow` | 两个案例 |
| 4 | `d58ef31` | `feat(07): add verification check categories and artifact/confusion entries` | 07-10 / 07-11 + 07 README |
| 5 | `4e7558c` | `docs(index,report): wire new entries, glossary and nightly report` | INDEX / GLOSSARY / OPEN_QUESTIONS / 本报告 |

> 本表 hash 的回填本身构成第 6 个记录性提交（`docs(report): record commit hashes`），不含任何知识内容改动。

推送目标 `origin/main`（私有仓库）。提交信息中不含任何凭据或工艺参数原值。

---

## 11. 下次开工建议（供用户主动打开对话时参考）

1. 优先关闭 **Q-001 / Q-002 / Q-004 / Q-010 / Q-011 / Q-013**：工具与 PDK 版本、DBU、mfg grid、deck 是否查 grid——这六项是 CASE-001 能否结案的前提，也是全库大量 `⚠️ 待确认` 的总源头。
2. 按 CASE-001 §5 Step 0 的 9 步流程做**只读**排查，先导出坐标清单；在 mfg grid 确认前不要动几何。
3. 按 LSW 条目 §4.4 的 2 分钟复现协议关闭 **Q-059**；按 07-11 §7 Step 4 核实 **Q-063** 的四个 LVS 术语。
4. 以本地 Cadence 手册核对 **Q-065** 的引文页码；核实 **Q-064** 的社区说法后再决定是否写进操作建议。
5. 04 模块匹配类条目（04-04 ~ 04-07）仍是最大知识缺口，与 ROADMAP「L1→L2 过渡」一致，建议下一轮补齐。

---

## 12. 增量登记：用户主动补充（2026-11-17 18:24 GMT+8）

> **本节与 §1–§11 性质不同**：夜间自主维护窗口已结束，本节是用户**下一次主动打开对话**后提出的一次"记录在案"请求，不属于"不打扰"约束覆盖范围。
> §1–§11 的统计、结论与提交记录**均不改动**；本节只追加本轮的增量登记。

### 12.1 用户提出的三个议题

1. 衬底相关的问题（泛指，未展开）
2. **衬底悬空**：某处"上面文字显示的是 VSS，但是它却显示接到其他的线上"
3. **衬底之间共用**的问题（泛指，未展开）

### 12.2 落点判断与处置

| 判断 | 结论 |
|---|---|
| 是否已有专门文件 | ❌ 无。04-12 讲 **Nwell（局部阱）**、04-13 讲 **DIFF**、05-12 讲**命名 vs 连接**，均不覆盖 **p-substrate / body 全局节点**这一层 |
| 是否新建知识条目（12 字段） | **否**。库纪律：01–10 模块只记"已经搞懂"的东西；本案只有口述、无实测证据，写成知识结论会违反 D3 |
| 是否新建案例 | **是**。登记为 [CASE-003](cases/CASE-003_substrate_floating_and_shared.md)，状态 🔴 open（现象已记录，尚未定位） |
| 是否判定根因 | **否**。§6 根因明确写"未定位"，§7 处置明确写"不处置"，并列出 4 条禁止动作（不改 label、不补 tap、不动几何、不批量刷 connectivity） |
| 不确定项 | 全部挂 [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md) 第十组 **Q-069 ~ Q-078**（共 10 项） |

### 12.3 技术准确性处理

- **先拆"衬底"一词的多义性**（CASE-003 §3）：p-substrate（全片一个节点）/ Pwell / Nwell / body 端子 / tap / guard ring 六种，隔离判据与悬空后果各不相同。写死三条边界：
  - **p-sub 全局共用 ≠ Nwell 局部岛合并**（层级不同，不可互套判据）；
  - **衬底悬空 ≠ 阱悬空**（整片 / 单阱 / 单器件 body 是三种失效）；
  - **图形 / 文字 ≠ 电气连接**（回到 05-12 与 04-13 的既有判据，不重复定义）。
- **"文字显示 VSS 却接到其他线"不判定为错误**：CASE-003 §1 / §4.1 明确该现象不足以判错，列出 7 个候选解释（H1–H7：遗留 label、flight line、connectivity stale、全局名/层次传递、提取网表 body 合并、多层对象误读、显示缓存）**全部标 E5、不得作处置依据**；唯一可靠判据是提取网表 / LVS net 报告。
- **衬底共用**只写跨 PDK 成立的通用原理（p-sub 天然共享、不同 body 电位需工艺隔离结构 DNW/三阱/SOI、同电位可共用的代价），**不写任何规则数值**；是否单/双/三阱、DNW 可用性、tap 规则、ERC 是否检查 floating 一律标 🔶 依赖 PDK（Q-073 / Q-061 / Q-075）。
- **未做的事**：未编造"为什么接错"的结论、未跨工艺外推、未把阱的合并判据套到衬底、未重写 04-12/04-13/05-12 的既有定义（只做增量挂接）、未为凑数量新建知识条目。

### 12.4 本轮改动文件

| 类型 | 文件 |
|---|---|
| 新建 | `cases/CASE-003_substrate_floating_and_shared.md` |
| 挂待确认项 | `OPEN_QUESTIONS.md`（第十组 Q-069 ~ Q-078） |
| 索引 | `CASES.md`、`INDEX.md`（附录案例表各加一行） |
| 术语 | `GLOSSARY.md`（§D 补 Substrate/Bulk、Body Terminal、Body Tie、Floating、Triple Well；§I 补 3 组混淆对） |
| 条目挂接 | `05-12 connection_vs_naming.md`（相关案例 / §8 常见错误 / §12 链接 / 修改记录）、`04-12 nwell_potential_isolation.md`、`04-13 diffusion_potential_isolation.md`（相关案例 + 修改记录）、`04_Layout_Optimization/README.md`（待确认表） |
| 执行记录 | 本文件 §12 |

### 12.5 后续推进前提

CASE-003 从 🔴 open 推进的唯一前提是**取得可核证据**（Q-078）：先关闭 Q-069（文字是哪种对象）与 Q-070（接到其他线是哪个显示源），再按 CASE-003 §5 的 9 步只读链执行。在证据到位前，**不改任何版图或 label**。


---

## 13. 增量登记：软连接 / SUBD 原理与证据回填（2026-11-18 12:52 GMT+8）

> 性质：用户主动打开对话后第二次补充——带来**新实测证据**并追问原理。延续 CASE-003 的排查链，不属夜间自主维护窗口。§1–§12 的统计与结论不改动。

### 13.1 用户新证据与诉求

- 对 **DNW 器件**：中间加 **DNW 环**可隔开衬底（用户实测有效）。
- 对**非 DNW 器件**：师傅建议加 **SUBD** 隔开衬底，**LVS 可过**，但提示"**可能有问题，软连接**"。
- 用户表示"找到方法但不知道原理"，想知道**软连接是什么、为什么两种手段不同**。

### 13.2 外部核查（E4，交叉印证）

- **软连接**：Calibre/SVRF 中，`SCONNECT` 定义高阻层（阱/衬底）上的软连接，连接信息**单向**从上层传下层；`LVS SOFTCHK` 报冲突；多 net 争用同一阻性层触发 stamping conflict。多个公开来源（仿真秀、 semiwiki、edaboard、siliconvlsi、CSDN 若干篇）口径一致。
- **SUBD = PSUB2 类 mark layer**：最有价值的一条**直接命中**——公开文章明确写"不同 Foundry 对 PSUB2 命名不同，**有些 Foundry 用 SUBD 来定义，其含义与 PSUB2 完全类似**"，并给出机制（沿 mark layer 边界生成细环，把衬底切成不同节点）；专利 CN116029258 亦记载 PSUB2 标识层使 LVS 把包围区当作独立衬底、不再报软连接错误。**全部标 E4，未据此断言本项目规则**。
- 边界：未把任何公开 SVRF 语句、mark layer 名称或数值写成"本项目配置"；层名与规则一律挂 Q-079 / Q-080。

### 13.3 形成的核心结论（概念层）

**DNW 环与 SUBD 分属两个层次，不能混谈**：DNW 靠深 N 阱 + 两个反偏 PN 结在硅片上**真的切断**衬底（物理隔离，E3）；SUBD/PSUB2 是 LVS 的 **mark layer**，把区域"声明"为独立节点、让工具不再报 soft connect，**硅片 p-sub 仍连续**（验证层声明，E4）。

因此师傅"LVS 能过但可能有问题"的准确表述是：**LVS 过只代表工具按声明接受，不等于物理无风险**；是否有问题取决于**两节点是否存在真实电位差**——电位恒等（如 AGND=DGND=0V）通常无害，有压差（负压/噪声域/不同电源域）则漏电、闩锁、衬底耦合风险仍在且 LVS 不再报警。这是纪律 **D1** 的又一实例。按纪律 D3，**未**断言 SUBD 一定有害或一定安全：先确认电位差（Q-081）与师傅担心的具体失效（Q-082）。

### 13.4 落点与动作

| 类型 | 文件 / 动作 |
|---|---|
| 新建知识条目 | `04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md`（04-15，12 字段齐全）：物理隔离 vs 验证层声明、软连接/SCONNECT/SOFTCHK/stamping conflict、SUBD 机制、为何"LVS 过≠安全"取决于电位差、两种手段对照表 |
| 案例升级 | CASE-003 🔴 open → 🟡 分析中：回填 F5–F7 新证据、§1.1、§3 第七种"衬底"含义、§4.4 两手段差异、§5 Step 9 电位差判据；**根因仅部分推进（原理已解释、原始根因与电位差仍未定位），未结案**；§6/§7 加 SUBD 处置纪律 |
| 术语 | GLOSSARY §F 补 Soft Connect/SCONNECT/Stamping Conflict/PSUB2·SUBD；§I 补 2 组混淆对 |
| 待确认 | OPEN_QUESTIONS 第十一组 **Q-079 ~ Q-084**（本 PDK 层名与规则、电位差、师傅具体担心、soft check 类型、名义地约定） |
| 索引挂接 | INDEX 加 04-15、CASE-003 状态更新；CASES.md 状态更新；04 README（已建条目/术语表/待确认）；05-12 相关链接 |
| 记录 | 本文件 §13 |

### 13.5 刻意未做

1. 未把软连接建模等同于物理缺陷，也未断言 SUBD 一定安全/有害（D3）。
2. 未把公开 SVRF 语法、mark layer 名称写成项目配置；未跨 PDK 外推。
3. 未改任何版图 / label / tap；未因"LVS 过了"就接受 SUBD 方案。
4. CASE-003 原始现象（文字 VSS 却接到其他线）仍缺可核证据，**未结案**；Q-069/Q-070 仍需用户复现。
5. 未重复维护 04-12/04-13/05-12 的既有定义，只做增量挂接与交叉引用。


---

## 14. 增量登记：Mark Net 高亮与 Via Layers（2026-11-18 16:24 GMT+8）

> 性质：用户主动打开对话后第三次补充——带来一张 `MarkNet Options → Via Layers` 现场截图，口述"发现 M4 点不亮，问师傅，可以添加孔"。延续"用户现场现象 → 查证原理 → 落盘"的模式，不属夜间自主维护窗口。§1–§13 不改动。

### 14.1 用户现场（E1）

- 现象：Mark Net 高亮时"M4 点不亮"。
- 师傅建议："可以添加孔"（原话未完整转述，逗号结尾）。
- 截图：`MarkNet Options → Via Layers`；列表 `(M2)(V2)(M3)`✓、`(M1)(V1)(M2)`✓、`(AA)(CT)(M1)`☐、`(GT)(CT)(M1)`☐、`(P2)(CT)(M1)`☐、`(M3)(V3)(M4)`✓；`Add Via Layers` 区填 `layer1=M3 / viaLayer=V3 / layer2=M4`。

### 14.2 外部核查（E3，Cadence 官方社区）

Andrew Beckett 多篇答复交叉印证三点：① **Mark Net 基于 shape 传播、不需要数据库已有 connectivity**；② Via Layers used by Mark Net **从 techfile 播种**，F3 可改为 Select Via Layers；③ 可用约束组 `validVias/validLayers` 固化，关掉到 diffusion 的 CT 组合可避免高亮串入衬底。公开 marknet.tf 的 `layerRules(viaLayers(...))` 教程（E4）仅作方向参考，未写成项目配置。

### 14.3 核心结论（概念层）

**高亮点不亮 ≠ 电气连接通断；Via Layers 加孔规则 ≠ 版图真的打孔；Mark Net 传播 ≠ LVS 提取连接。** 截图里 `(M3)(V3)(M4)` 已勾选，说明"高亮被允许跨 V3"；若仍点不亮，可能是别的层/显示/点选问题（Q-086）。按纪律 D1/D3，**未**断言本项目"M4 电气断开"或"加规则即修复"——师傅"加孔"所指（高亮规则 vs 版图几何）、复现步骤、LVS 对照全部挂 Q-085~Q-089。

### 14.4 落点与刻意未做

| 类型 | 文件 / 动作 |
|---|---|
| 新建知识条目 | `01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md`（01-13，12 字段 + 7 元信息齐全）：shape 传播机制、Via Layers 播种、三条界线、现场截图记录、排查与验证 |
| 待确认 | OPEN_QUESTIONS 第十二组 **Q-085 ~ Q-089** |
| 索引/术语 | INDEX 01 章加 01-13；01 README（已建条目 / 子目录表 / 待确认 / 坑）；GLOSSARY §F 补 Mark Net、Via Layers、Net Highlight，§I 补 2 组混淆对 |
| 条目挂接 | 05-12、04-13、04-12、07-11 增量加"高亮判据依赖 Via Layers"交叉引用与修改记录——这四篇都用"高亮 net 判断连通"，配置缺失会集体失灵，是本轮对现有库最重要的补强 |

刻意未做：未新建案例（机制清楚、无"未定位现象"）；未把"加孔"写成版图打孔动作；未断言 M4 电气断开；未固化任何菜单路径为本项目配置（版本待确认 → Q-089）；未重复维护 05-12/04-13/04-12 的既有定义。
