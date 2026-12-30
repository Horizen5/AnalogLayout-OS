# 01 · Virtuoso 操作体系

> **解决的问题**：把"会点鼠标"变成"知道每个动作对数据库做了什么"。
> 本模块不追求快捷键背全，追求**每个操作的可预测性**——按下去之前就知道几何会怎样变。

---

## 模块目标

- 建立稳定的操作肌肉记忆（高频动作形成条件反射）
- 理解操作背后的数据模型（instance / shape / transform / bBox）
- 能独立处理数据异常：锁、未保存、层次错乱、坐标错位

## 能力清单

| 能力 | 达标表现 |
|---|---|
| 鼠标 + 快捷键 | 不看菜单完成选择、移动、复制、拉伸 |
| 选择机制 | 能精确选中目标层/目标层次，不被上层挡住 |
| 编辑操作 | 分清 Move / Stretch / Partial 的后果 |
| 窗口管理 | 多层编辑不乱，能快速回到上一层 |
| 数据结构 | 能说清 Library/Cell/View 与 master/instance 的关系 |
| PCell | 知道参数改了哪些几何会变，哪些不会 |
| 数据安全 | 会正确保存/关闭，能处理 `.cdslck` |
| 坐标 | 能读 bBox、判断 on/off-grid |

## 条目规划

完整清单见 [INDEX.md](../INDEX.md#01_virtuoso_operations--操作体系)。已建：

- 🟢 [IC618 快捷键总表、交互速查与冲突预警](01_shortcuts_mouse/bk_full_reference.md)
- 🟢 [Chop 裁剪命令：Rectangle / Line / Polygon 模式与陷阱](02_selection_edit/chop_line_mode_official.md)（已关闭 Q-040）
- 🟢 [VLS L 官方 FAQ 与 DRD 编辑效率精华](01_shortcuts_mouse/vls_l_faq_and_drd_tips.md)
- 🟢 [Virtuoso 原理图编辑器（VSE）效率技巧速查](01_shortcuts_mouse/schematic_productivity_shortcuts.md)
- 🟡 [坐标与格点体系](07_grid_and_coordinates/grid_fundamentals.md)
- 🟡 [LSW 图层列表：Shift + 左键与三个"层"概念的分界](01_shortcuts_mouse/lsw_layer_panel_shift_click.md)
- 🟡 [Mark Net 高亮与 Via Layers：为什么"M4 点不亮"](08_connectivity_display/mark_net_via_layers.md)

当前效率痛点（尚未成文，先在 Backlog 立项）：

- [T-001 多个对象一起选、一起切](../12_Learning_Backlog/items/T-001_batch_select_and_chop.md) → 对应 01-02 / chop line mode
- [T-002 Shift+S / 搜索怎么用](../12_Learning_Backlog/items/T-002_search_binding.md) → 对应 01-01

## 子目录说明

| 目录 | 放什么 |
|---|---|
| `01_shortcuts_mouse` | 快捷键总表、鼠标手势、自定义 bindkey |
| `02_selection_edit` | 选择过滤器、层次选择、Move/Stretch/Partial |
| `03_window_management` | 多窗口、缩放层级、design manager |
| `04_library_cell_view` | 三层结构、命名、attach 库 |
| `05_pcell_cdf_instance` | PCell 参数、CDF、instance transform |
| `06_data_save_lock` | 保存策略、Close Data、`.cdslck` |
| `07_grid_and_coordinates` | 格点、坐标、off-grid |
| `08_connectivity_display` | Mark Net 高亮、Via Layers、net 追踪显示 |

## 与其他模块的边界

- **不在这里讲**器件匹配、布线规则 → 属于 04 / 05
- **不在这里讲** DRC 规则含义 → 属于 07；本模块只讲"怎么改几何"
- 坐标问题横跨 01/07/09，**结论以 09 的 PDK 文档为准**

## 待确认

| 问题 | 编号 |
|---|---|
| Virtuoso 具体版本（决定菜单路径） | Q-001 |
| DBU 与 mfg grid 实际值 | Q-010 / Q-011 |
| 当前 Snap Grid 设置来源 | Q-012 |
| "加孔"所指（高亮规则 vs 版图几何）、本 PDK 连接定义、LVS 对照 | Q-085 ~ Q-089 |

## 本模块最容易踩的坑

1. 以为 "Save" 就安全了——层次化数据下，子 cell 未保存会丢改动
2. 用 Stretch 修实例偏移，把 PCell 改坏（见 CASE-001）
3. 在别人打开的库上编辑，制造锁冲突
4. 不同 transform 的器件直接叠图比较（见 CASE-002）
5. 把"高亮点不亮"当"电气通断"——Mark Net 的 Via Layers 没配全时高亮会失灵（见 01-13）
