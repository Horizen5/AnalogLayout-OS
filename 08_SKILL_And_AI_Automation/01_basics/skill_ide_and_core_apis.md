# 08-01 / 08-02 · SKILL IDE 快速上手与高频核实 API 速查

| 元信息 | 内容 |
|---|---|
| 条目编号 | 08-01 / 08-02 |
| 证据等级 | `E3`（《SKILL IDE Developer's Quick Start Guide》IC6.1.8, 30p；《Pcell IDE - Quick Start Guide》IC6.1.8, 13p；《Virtuoso Layout Suite SKILL Reference》IC6.1.8, 2442p） |
| 适用版本 | Cadence Virtuoso IC6.1.8 |
| 状态 | 🟢 verified |
| 关联条目 | [08 模块安全分级](../README.md)、[01-03b Chop API](../../01_Virtuoso_Operations/02_selection_edit/chop_line_mode_official.md)、[01-14 FAQ](../../01_Virtuoso_Operations/01_shortcuts_mouse/vls_l_faq_and_drd_tips.md) |
| 更新日期 | 2026-12-30 |

## 1. 一句话结论

写 SKILL 脚本前先学会两件事：**打开 SKILL IDE + Finder 查函数签名**（绝不盲信记忆或 AI 生成的 API），以及严格遵守 **L0 只读 → L1 副本 → L2 dry-run** 的安全分级。

## 2. 官方调试工具链（Quick Start Guides）

- **SKILL IDE**（30p）：集成了代码编辑器、**Finder Assistant**（搜索全部函数原型与文档）、**Code Browser Assistant**（p.23，看函数调用关系）、**Profiler Assistant**（p.25，查性能瓶颈）以及断点单步调试（p.11）。
- **Pcell IDE**（13p）：专门用于断点调试参数化单元（PCell）求值过程与几何生成逻辑（Debug Commands p.6）。
- **抓取菜单背后的命令**：`CIW → Options → Log Filter`，勾选 `Accelerated input`，然后点击任意菜单项，CIW 与 `~/CDS.log` 会立刻打印对应的 SKILL 调用。

## 3. 已在本地 IC6.1.8 官方手册 / 实测核实的高频 API 分类

| 前缀 | 所属手册 | 高频核实函数示例 | 用途 |
|---|---|---|---|
| `db*` | Design Environment SKILL Ref (2107p) | `dbOpenCellViewByType`, `dbDeleteObject`, `dbSetAutoSave`, `dbGetMaxHierDepth`, `dbRegSaveTrigger`, `dbRegPostSaveTrigger` | 数据库读写、保存触发器、层次深度 |
| `le*` | Layout Suite SKILL Ref (2442p) | `leHiChop`, `leChopShape`, `leHiCreateLabel`, `leCreatePin`, `leHiCreateVia`, `leMarkNet`, `leUnmarkNet`, `leCreateRuler`, `leToggleDrdMode`, `leHiQuickAlign`, `leSetEnv` | 版图交互与编辑操作 |
| `ge*` | Design Environment SKILL Ref | `geGetWindowCellView`, `geGetEditCellView`, `geSave`, `geCycleSelectNext`, `geDeselectAllFig`, `geSelectViaPile`, `geTogglePartialSelect` | 当前窗口/选择集/保存 |
| `hi*` | User Interface SKILL Ref (1479p) | `hiSetBindKey`, `hiSetBindKeys`, `hiGetBindKey`, `hiToggleEnterForm`, `hiGetCurrentWindow`, `hiRegTimer`, `hiUndo`, `hiRedo` | 界面、窗口、快捷键绑定 |
| `pte*` | Palette 控制 | `pteSetLSActive`, `pteToggleLSActive`, `pteToggleAllVisible`, `pteToggleAllSelectable`, `pteSaveLayerSet` | 图层集与可见性控制 |

## 4. 两个官方高频语法坑（SKILL Language UG / Ref）

1. **分号 `;` 只能作行尾注释**：多行块注释需用 `/* ... */`，不要把 `;` 当成通用嵌套块注释。
2. **不要原地 `setcar` / `setcdr` 修改共享列表**：在递归/共享结构中原地修改列表会造成难以排查的副作用，应重建新列表返回（如用 `foreach(mapcar ...)` 或 `cons`）。

## 5. L0 只读检查脚本安全模板（可直接复制运行）

```skill
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
; 名称：chk_cv_summary.il
; 用途：统计当前打开版图窗口的图形/实例/Pin/Ruler 数量
; 风险级别：L0（完全只读）
; 是否修改数据：否
; 已知限制：仅统计当前层 cellView，不递归子单元
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
procedure(ChkCvSummary()
  let((cv nShapes nInsts nTerms)
    cv = geGetEditCellView()
    if(cv then
      nShapes = length(cv~>shapes)
      nInsts  = length(cv~>instances)
      nTerms  = length(cv~>terminals)
      printf("[L0 Summary] %s/%s/%s | shapes=%d | insts=%d | terminals=%d\n"
        cv~>libName cv~>cellName cv~>viewName nShapes nInsts nTerms)
    else
      warn("No active edit cellView found.")
    )
    t
  )
)
```

> **提示**：对于几何批量修改脚本（如对齐/吸附/删孔），先输出**待改对象清单与坐标前后对比（dry-run）**，确认数量和目标无误后再执行写操作（L2）。

## 6. 变更记录

- `2026-12-30`：据本地 IC6.1.8 官方 SKILL IDE / Pcell IDE / Layout Suite SKILL Reference 整理建立。
