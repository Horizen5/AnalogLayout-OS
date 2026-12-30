# INDEX · 知识索引

> 本表是知识库的总入口。`状态` 列的通用定义见 [README §6 状态标记体系](README.md#6-状态标记体系)；
> 11、12 两章使用模块内自己的状态定义（项目进行中 / backlog 未开始等），两处含义不要混用。
> 链接为相对路径，尚未撰写的条目不带链接；各模块 `README.md` 入口见每章标题下的「模块说明」。

---

## 0. 全局文件

| 文件 | 用途 |
|---|---|
| [README.md](README.md) | 项目定位、约定、使用方式 |
| [ROADMAP.md](ROADMAP.md) | L0→L5 能力成长路线 |
| [GLOSSARY.md](GLOSSARY.md) | 中英文术语对照 |
| [CASES.md](CASES.md) | 工程案例索引 |
| [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md) | 待确认问题总清单 |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 写作与 Git 规范 |
| [docs/KNOWLEDGE_TEMPLATE.md](docs/KNOWLEDGE_TEMPLATE.md) | 12 字段条目模板 |
| [NIGHTLY_REPORT.md](NIGHTLY_REPORT.md) | 夜间自主维护执行记录（不参与知识条目编号） |

---

## 01_Virtuoso_Operations · 操作体系

> 模块说明：[01 · Virtuoso 操作体系](01_Virtuoso_Operations/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 01-01 | **快捷键与鼠标操作总表（含交互搜索器与冲突预警）** | `01_shortcuts_mouse` | 🟢 verified → [bk_full_reference.md](01_Virtuoso_Operations/01_shortcuts_mouse/bk_full_reference.md) |
| 01-02 | 选择机制：点选 / 框选 / 层次选择 / 选择过滤器 | `02_selection_edit` | ⬜ todo（痛点见 [T-001](12_Learning_Backlog/items/T-001_batch_select_and_chop.md)） |
| 01-03 | **Move / Stretch / Partial Select 的区别与误用** | `02_selection_edit` | 🟢 verified → [move_stretch_partial.md](01_Virtuoso_Operations/02_selection_edit/move_stretch_partial.md) |
| 01-03b | **chop 命令：rectangle / line / polygon 模式与陷阱** | `02_selection_edit` | 🟢 verified（关闭 Q-040）→ [chop_line_mode_official.md](01_Virtuoso_Operations/02_selection_edit/chop_line_mode_official.md) |
| 01-04 | 窗口与视图管理、缩放层级、多层编辑 | `03_window_management` | ⬜ todo |
| 01-05 | Library / Cell / View 三层结构与命名 | `04_library_cell_view` | ⬜ todo |
| 01-06 | PCell / CDF / Instance Transform（R0-R270 / MX / MY） | `05_pcell_cdf_instance` | ⬜ todo |
| 01-06b | **Layout XL Synchronous Clones（同步克隆）** | `05_pcell_cdf_instance` | 🟢 verified → [synchronous_clones_xl.md](01_Virtuoso_Operations/05_pcell_cdf_instance/synchronous_clones_xl.md) |
| 01-07 | **Save / Check & Save / Refresh / Close Data** | `06_data_save_lock` | 🟢 verified → [cdslck_and_save_safety.md](01_Virtuoso_Operations/06_data_save_lock/cdslck_and_save_safety.md) |
| 01-08 | **File → Close Data → All 与残留数据风险** | `06_data_save_lock` | 🟢 verified → 同上 |
| 01-09 | **`.cdslck` 锁机制、多用户访问、失效锁处理** | `06_data_save_lock` | 🟢 verified → 同上 |
| 01-10 | **坐标体系：Origin / DBU / Snap Grid / Manufacturing Grid** | `07_grid_and_coordinates` | 🟡 draft → [grid_fundamentals.md](01_Virtuoso_Operations/07_grid_and_coordinates/grid_fundamentals.md) |
| 01-11 | Off-Grid 检查与坐标对齐方法 | `07_grid_and_coordinates` | 🟡 draft → 同文件 §7 |
| 01-12 | **LSW 图层列表：Shift + 左键与 Layer Display / Mapping / Definition 的分界** | `01_shortcuts_mouse` | 🟡 draft（Shift 语义未复现 → Q-059）→ [lsw_layer_panel_shift_click.md](01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md) |
| 01-13 | **Mark Net 高亮与 Via Layers**（点不亮 M4 / 加孔规则 / shape 传播） | `08_connectivity_display` | 🟡 draft（"加孔"所指与本项目成因未确认 → Q-085~Q-089）→ [mark_net_via_layers.md](01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md) |
| 01-14 | **VLS L 官方 FAQ 与 DRD 编辑效率精华**（`.cdsenv` / Enforce·Notify·Compactor） | `01_shortcuts_mouse` | 🟢 verified → [vls_l_faq_and_drd_tips.md](01_Virtuoso_Operations/01_shortcuts_mouse/vls_l_faq_and_drd_tips.md) |
| 01-15 | **原理图编辑器（VSE）效率技巧速查**（拖拽手势 / Probes / 自动保存） | `01_shortcuts_mouse` | 🟢 verified → [schematic_productivity_shortcuts.md](01_Virtuoso_Operations/01_shortcuts_mouse/schematic_productivity_shortcuts.md) |

---

## 02_Project_And_Version_Management · 项目与版本管理

> 模块说明：[02 · 项目与版本管理](02_Project_And_Version_Management/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 02-01 | Library 规划：BASE / WORK / TEST / RELEASE 四分法 | `01_library_structure` | ⬜ todo |
| 02-02 | 备份与恢复策略（全库 / 单 cell / 增量） | `02_backup_restore` | ⬜ todo |
| 02-03 | 版本命名规范与演进规则 | `03_version_naming` | ⬜ todo |
| 02-04 | 层级依赖检查（cell 引用树、缺失 view） | `04_dependency_check` | ⬜ todo |
| 02-05 | PDK / 技术库依赖核对 | `04_dependency_check` | ⬜ todo |
| 02-06 | 交付检查清单（GDS / netlist / 报告 / 版本一致性） | `05_delivery_checklist` | ⬜ todo |

---

## 03_Linux_Workflow · Linux 工作效率

> 模块说明：[03 · Linux 工作效率](03_Linux_Workflow/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 03-01 | 目录与文件管理（find / du / ln / rsync） | `01_file_ops` | ⬜ todo |
| 03-02 | 权限：chmod / chown / umask 与团队协作冲突 | `02_permissions` | ⬜ todo |
| 03-03 | ACL（setfacl / getfacl）在共享库中的用法 | `02_permissions` | ⬜ todo |
| 03-04 | `cds.lib` 结构与常见错误 | `03_cds_lib` | ⬜ todo |
| 03-05 | 路径定位：`cds_root` / PDK 路径 / 库真实位置 | `03_cds_lib` | ⬜ todo |
| 03-06 | 进程检查与僵死进程处理（ps / top / kill） | `04_process_logs` | ⬜ todo |
| 03-07 | 日志与错误排查（Virtuoso log / Calibre transcript） | `04_process_logs` | ⬜ todo |
| 03-08 | **常用命令速查（查盘 / 权限 / `cds.lib` / 锁与日志）** | `01_file_ops` | 🟢 verified → [linux_ic_daily_cheatsheet.md](03_Linux_Workflow/01_file_ops/linux_ic_daily_cheatsheet.md) |

---

## 04_Layout_Optimization · 布局优化

> 模块说明：[04 · Layout 布局优化](04_Layout_Optimization/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 04-01 | MOS 版图：源漏共用、AABB、叉指、W/L 与 finger 换算 | `01_devices` | ⬜ todo |
| 04-02 | BJT / 电阻 / 电容的版图要点与常见结构 | `01_devices` | ⬜ todo |
| 04-03 | Finger / Multiplier / Dummy 的取舍 | `01_devices` | ⬜ todo |
| 04-04 | **Common Centroid 共质心** | `02_matching` | 🟢 verified → [common_centroid_and_interdigitation.md](04_Layout_Optimization/02_matching/common_centroid_and_interdigitation.md) |
| 04-05 | **Interdigitation 交叉指状排布** | `02_matching` | 🟢 verified → 同上 |
| 04-06 | **差分对匹配（含走线对称性）** | `02_matching` | 🟢 verified → [differential_pair_and_current_mirror.md](04_Layout_Optimization/02_matching/differential_pair_and_current_mirror.md) |
| 04-07 | **电流镜匹配** | `02_matching` | 🟢 verified → 同上 |
| 04-08 | Guard Ring / Well Tap / 深 N 阱隔离 | `03_isolation` | ⬜ todo |
| 04-08b | **Fluid Guard Ring（FGR）官方 FAQ 与避坑指南** | `03_isolation` | 🟢 verified → [fluid_guard_ring_faq.md](04_Layout_Optimization/03_isolation/fluid_guard_ring_faq.md) |
| 04-09 | 器件隔离与噪声分区（模拟/数字/射频） | `03_isolation` | ⬜ todo |
| 04-10 | 寄生控制：走线长度、层选择、屏蔽 | `04_parasitics` | ⬜ todo |
| 04-11 | 模块布局与 TOP Floorplan | `05_floorplan` | ⬜ todo |
| 04-12 | **MOS 电容的 Nwell 电位隔离**（不同电位 Nwell 不得合并） | `03_isolation` | 🟡 draft → [nwell_potential_isolation.md](04_Layout_Optimization/03_isolation/nwell_potential_isolation.md) |
| 04-13 | **不同电位的 DIFF**（DIFF/OD/Active、Implant、Well、STI 概念分界） | `03_isolation` | 🟡 draft → [diffusion_potential_isolation.md](04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md) |
| 04-14 | **电阻 Segment 与 Connection**（串并联等效、dummy 接法） | `01_devices` | 🟡 draft（PCell 语义未测 → Q-060）→ [resistor_segment_connection.md](04_Layout_Optimization/01_devices/resistor_segment_connection.md) |
| 04-15 | **衬底隔离的两种层次与 LVS 软连接**（DNW 环 / SUBD·PSUB2 / Soft Connect） | `03_isolation` | 🟡 draft（本 PDK 层名与规则未验证 → Q-079 / Q-080）→ [substrate_isolation_soft_connect.md](04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md) |

---

## 05_Routing_System · 布线体系

> 模块说明：[05 · Routing 布线体系](05_Routing_System/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 05-01 | 单线 / 总线 / 总线展开 | `01_basic` | ⬜ todo |
| 05-02 | **差分布线：等长、等距、对称** | `02_differential` | 🟢 verified → [differential_and_shield_routing.md](05_Routing_System/02_differential/differential_and_shield_routing.md) |
| 05-03 | **时钟与偏置走线（屏蔽、避免穿越噪声区）** | `02_differential` | 🟢 verified → 同上 |
| 05-04 | 电源地走线的基本原则 | `04_power_ground` | ⬜ todo |
| 05-05 | VIA 选择、堆叠、阵列与规则限制 | `05_via` | ⬜ todo |
| 05-06 | 跨层布线与层切换策略 | `05_via` | ⬜ todo |
| 05-07 | Pin Access 与出 pin 方向规划 | `06_pin_access` | ⬜ todo |
| 05-08 | 拥塞识别与处理 | `06_pin_access` | ⬜ todo |
| 05-09 | 走线寄生 R/C 的估算与控制 | `01_basic` | ⬜ todo |
| 05-10 | TOP 级布线与模块间接口 | `07_top_routing` | ⬜ todo |
| 05-11 | **Fly Pin 自动放置**（Pin Placement / `_vfpPlacePin` / flight line） | `06_pin_access` | 🟡 draft → [fly_pin_placement.md](05_Routing_System/06_pin_access/fly_pin_placement.md) |
| 05-12 | **电气连接 / 物理连接 / 命名体系**（Net / Pin / Label / Terminal / Layer / Hierarchy） | `01_basic` | 🟡 draft → [connection_vs_naming.md](05_Routing_System/01_basic/connection_vs_naming.md) |

---

## 06_Power_And_High_Current · 电源与大电流

> 模块说明：[06 · 电源与大电流设计](06_Power_And_High_Current/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 06-01 | Power Distribution 拓扑（环 / 网格 / 树） | `01_power_distribution` | ⬜ todo |
| 06-02 | **IR Drop 来源、估算与版图对策** | `03_electromigration` | 🟢 verified → [ir_drop_em_via_array.md](06_Power_And_High_Current/03_electromigration/ir_drop_em_via_array.md) |
| 06-03 | **Electromigration 原理与版图约束** | `03_electromigration` | 🟢 verified → 同上 |
| 06-04 | **Current Density 计算与线宽选取** | `03_electromigration` | 🟢 verified → 同上 |
| 06-05 | **VIA Array 设计与均流** | `03_electromigration` | 🟢 verified → 同上 |
| 06-06 | Current Crowding 与拐角/接触孔布局 | `05_current_crowding` | ⬜ todo |
| 06-07 | 金属层选择与叠层规划 | `01_power_distribution` | ⬜ todo |

---

## 07_Physical_Verification · 物理验证

> 模块说明：[07 · Physical Verification](07_Physical_Verification/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 07-01 | DRC 流程与结果分级（必改 / 可 waive / 误报） | `01_drc` | ⬜ todo |
| 07-02 | LVS 流程、netlist 生成与 Device Filtering | `02_lvs` | ⬜ todo |
| 07-03 | ERC / Antenna 检查 | `03_erc_antenna` | ⬜ todo |
| 07-04 | PEX 提取与后仿衔接 | `04_pex` | ⬜ todo |
| 07-05 | Density Fill / Dummy Fill | `05_density_fill` | ⬜ todo |
| 07-06 | Calibre Runset 与 Rule Deck 结构 | `06_calibre_runset` | ⬜ todo |
| 07-07 | RVE 结果分析与定位技巧 | `07_rve` | ⬜ todo |
| 07-08 | 验证数据管理与 Signoff 判定 | `08_signoff` | ⬜ todo |
| 07-09 | EM / IR 签核 | `08_signoff` | ⬜ todo |
| 07-10 | **物理验证检查项与错误类型全景**（DRC 规则族 / LVS 错误族 / 其他验证） | `01_drc` | 🟡 draft → [verification_check_categories.md](07_Physical_Verification/01_drc/verification_check_categories.md) |
| 07-11 | **验证工件与八组易混淆概念**（Runset / Rule Deck / Netlist / Device Filtering / Pass 边界） | `06_calibre_runset` | 🟡 draft → [verification_artifacts_and_confusions.md](07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md) |

---

## 08_SKILL_And_AI_Automation · 脚本与自动化

> 模块说明：[08 · SKILL 与 AI 自动化](08_SKILL_And_AI_Automation/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 08-01 | **SKILL IDE 快速上手与语法避坑** | `01_basics` | 🟢 verified → [skill_ide_and_core_apis.md](08_SKILL_And_AI_Automation/01_basics/skill_ide_and_core_apis.md) |
| 08-02 | **高频核实 API 与版图对象访问模板（L0 只读）** | `01_basics` | 🟢 verified → 同上 |
| 08-03 | 常用脚本：批量改属性、批量对齐检查、坐标导出 | `02_scripts` | ⬜ todo |
| 08-04 | 批量操作的风险控制（先 dry-run 再执行） | `03_batch_ops` | ⬜ todo |
| 08-05 | 参数化设计与 PCell 二次开发 | `03_batch_ops` | ⬜ todo |
| 08-06 | 自动检查脚本（off-grid / 悬空 / 密度） | `04_auto_check` | ⬜ todo |
| 08-07 | 错误诊断与日志输出 | `04_auto_check` | ⬜ todo |
| 08-08 | AI 辅助脚本开发的工作流与验证责任 | `05_ai_assisted` | ⬜ todo |

---

## 09_PDK_And_Technology · PDK 与工艺

> 模块说明：[09 · PDK 与 Technology](09_PDK_And_Technology/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 09-01 | PDK 目录结构与关键文件 | `01_pdk_structure` | ⬜ todo |
| 09-02 | Layer / Purpose 命名体系 | `02_layer_purpose` | ⬜ todo |
| 09-03 | **Techfile 关键构成与 `markNetOptions` 三级覆盖** | `03_techfile` | 🟡 draft → [techfile_and_marknet_config.md](09_PDK_And_Technology/03_techfile/techfile_and_marknet_config.md) |
| 09-04 | PCell 与 CDF 参数体系 | `04_pcell_cdf` | ⬜ todo |
| 09-05 | 工艺设计规则的组织方式 | `05_rules` | ⬜ todo |
| 09-06 | 不同 PDK（180nm vs 二层铝）的差异清单 | `06_porting` | ⬜ todo |
| 09-07 | 跨工艺迁移检查表 | `06_porting` | ⬜ todo |

---

## 10_AI_Knowledge_Assistant · AI 知识助手

> 模块说明：[10 · AI Knowledge Assistant](10_AI_Knowledge_Assistant/README.md)

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 10-01 | **Cadence IC618 官方手册四条精选阅读路线** | `01_doc_management` | 🟢 verified → [cadence_doc_roadmap.md](10_AI_Knowledge_Assistant/01_doc_management/cadence_doc_roadmap.md) |
| 10-02 | 知识检索方案（关键词 / 语义 / 混合） | `02_retrieval` | ⬜ todo |
| 10-03 | 术语库建设 | `03_termbase` | ⬜ todo |
| 10-04 | 问题案例库结构 | `04_case_library` | ⬜ todo |
| 10-05 | SKILL 代码库 | `05_skill_library` | ⬜ todo |
| 10-06 | DRC / LVS 错误案例库 | `06_drc_lvs_cases` | ⬜ todo |
| 10-07 | 工艺规则索引（把 rule deck 变成可查表） | `06_drc_lvs_cases` | ⬜ todo |

---

## 11_Project_Logs · 项目实战日志

| # | 条目 | 内容 | 状态 |
|---|---|---|---|
| 11-00 | [模块说明](11_Project_Logs/README.md) | 三种记录的分工、记录纪律 | ✅ |
| 11-01 | [项目卡 / 日志 / 复盘模板](11_Project_Logs/_TEMPLATE/PROJECT.md) | 复制即用 | ✅ |
| 11-02 | [PROJ-001 · 180nm 模拟模块](11_Project_Logs/PROJ-001_180nm_analog/PROJECT.md) | 当前项目，进行中 | 🟡 |

---

## 12_Learning_Backlog · 待了解清单

| # | 条目 | 痛点 | 优先级 | 状态 |
|---|---|---|---|---|
| 12-00 | [模块说明](12_Learning_Backlog/README.md) | 与 OPEN_QUESTIONS 的区别、结案标准 | — | ✅ |
| 12-01 | [T-001 多个对象一起选、一起切](12_Learning_Backlog/items/T-001_batch_select_and_chop.md) | 逐根 shift 点选，切 10 根要点 20 次 | 高 | 🟡 在试 |
| 12-02 | [T-002 Shift+S / 搜索怎么用](12_Learning_Backlog/items/T-002_search_binding.md) | 按了没反应，不知道能搜什么 | 高 | 🔴 未开始 |
| 12-03 | T-003 选择过滤器（只选某层） | 框选总误选相邻层 | 中 | 🔴 未开始 |
| 12-04 | T-004 坐标精确输入与相对移动 | 靠鼠标拖，位置总差一点 | 中 | 🔴 未开始 |
| 12-05 | T-005 层次化编辑（进/出子 cell） | 改子模块总要开关窗口 | 中 | 🔴 未开始 |
| 12-06 | T-006 批量改属性 | 一根根按 q 改 | 中 | 🔴 未开始 |
| 12-07 | T-007 标尺管理 | 标尺一堆，分不清哪个是哪个 | 低 | 🔴 未开始 |

---

## 13_TOP_Integration · 芯片级集成

> 管"模块之外、芯片之内"的那一圈：die 边界、pad、ESD、seal ring、封装接口、TOP 电源域。
> **本模块只给框架与判据，不给数值**——所有宽度/间距都依赖 PDK 与封装（见 OPEN_QUESTIONS §七）。

| # | 条目 | 子目录 | 状态 |
|---|---|---|---|
| 13-00 | [模块说明与条目规划](13_TOP_Integration/README.md) | — | ✅ |
| 13-01 | [**芯片空间层级与边界次序**](13_TOP_Integration/01_die_boundary/space_hierarchy.md)（Die Boundary / Seal Ring / PAD Ring / Scribe Lane） | `01_die_boundary` | 🟡 draft |
| 13-02 | PAD Placement 与 PAD Ring 规划 | `02_pad_placement` | ⬜ todo（Q-050 / Q-054） |
| 13-03 | ESD 保护结构与版图约束 | `03_esd` | ⬜ todo（Q-051） |
| 13-04 | Seal Ring | `04_seal_ring` | ⬜ todo（Q-052） |
| 13-05 | Scribe Lane | `05_scribe_lane` | ⬜ todo（Q-053） |
| 13-06 | Package / Bonding Interface | `06_package_bonding` | ⬜ todo（Q-054） |
| 13-07 | TOP 电源域与地网络 | `07_power_domain` | ⬜ todo（Q-055） |
| 13-08 | TOP Signoff | `08_top_signoff` | ⬜ todo（Q-056） |
| 13-09 | 跨模块接口定义（pin 位置 / 层 / 宽度 / 屏蔽） | `07_power_domain` | ⬜ todo |

---

## 附：案例

| 编号 | 标题 | 状态 |
|---|---|---|
| [CASE-001](cases/CASE-001_mos_instance_grid.md) | MOS 实例坐标与 Grid（部分实例不在 0.005μm 格点） | 🟡 分析中 |
| [CASE-002](cases/CASE-002_gate_single_side_extension.md) | MOS PCell Gate 单侧 0.001μm 延伸 | 🟡 分析中 |
| [CASE-003](cases/CASE-003_substrate_floating_and_shared.md) | 衬底悬空与共用：Label 显示 VSS 却接到其他 net | 🟡 分析中 |
