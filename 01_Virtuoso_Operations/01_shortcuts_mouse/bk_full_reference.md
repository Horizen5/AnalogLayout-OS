# 01-01 · IC618 快捷键总表、交互速查与冲突预警

| 元信息 | 内容 |
|---|---|
| 条目编号 | 01-01 |
| 证据等级 | `E1`（本机 IC618 官方默认样本与实测 `bk.il`）+ `E3`（`Bindkeys_in_VLS_L.pdf`, IC6.1.8, 17p） |
| 适用版本 | Cadence Virtuoso IC6.1.8（其他版本请以 CIW `hiGetBindKey` 为准） |
| 状态 | 🟢 verified |
| 关联条目 | [01-12 LSW Shift+左键](lsw_layer_panel_shift_click.md)、[01-14 VLS L FAQ & DRD 技巧](vls_l_faq_and_drd_tips.md)、[IC618 默认快捷键实测核验](ic618_verified_bindkeys.md) |
| 关联待办 | [T-002 Shift+S / 搜索怎么用](../../12_Learning_Backlog/items/T-002_search_binding.md) |
| 更新日期 | 2026-12-30 |

## 1. 一句话结论

本页整合了 **IC6.1.8 官方默认键位** 与实战导出的 **`bk.il`（共 21 个窗口上下文、802 条绑定）**。最容易踩的三个坑：**`F3` 被部分自定义脚本覆写导致选项表单弹不出**、**`Shift+S` 在版图/原理图/Palette 三个窗口含义完全不同**、**外部私有 SKILL 函数按键单独导入会报错**。

## 2. 交互式全键盘地图（支持全屏、导入你的 `bk.il`、下方弹出 & 右侧详情）

<VisualKeyboard />

## 3. 表格版快捷键速查器（支持搜索与一键复制 `hiSetBindKey`）

<BindkeyExplorer />

## 3. 实战 `bk.il` 上下文分布概览

| 窗口上下文 | 绑定条数 | 说明 |
|---|---|---|
| `Layout` | 201 | 主力版图编辑器（含 EnterFunction 鼠标事件） |
| `Schematics` | 114 | 原理图编辑器 |
| `Symbol` | 93 | 符号编辑器 |
| `PcellIDE Layout` / `Schematic` / `Symbol` | 92 / 59 / 44 | PCell 调试 IDE 对应上下文 |
| `vivaGraph` | 51 | ViVA 波形窗口（标尺/缩放/Marker） |
| `Palette` | 41 | 图层面板（Layer Set 1–9 快速切换） |
| `Graphics Browser` / `Text Editor` | 26 / 26 | 图形浏览与文本编辑器 |
| `Virtuoso ADE Verifier` / `Show File` | 22 / 12 | 验证器与日志查看 |
| 其余上下文 | 21 | CIW、ADE XL/GXL、EAD、Concurrent Layout 等 |

## 4. 高风险冲突与自定义依赖预警

### 4.1 跨窗口同键异义（最易误操作）

| 按键 | `Layout` | `Schematics` | `Palette` | 风险说明 |
|---|---|---|---|---|
| `Shift+S` | `leHiSearch()` 搜索 | `_schHiSave()` 保存 | `pteSaveLayerSet()` 保存图层集 | **最高频混淆**，切窗口后先确认焦点 |
| `r` | `leHiCreateRect()` 画矩形 | `schHiRotate(t)` 旋转 | — | 原理图里按 `r` 旋转，版图里画矩形 |
| `m` | `leHiMove()` 移动 | `schHiStretch()` 带线拉伸 | — | 原理图中纯移动不带线是 `Shift+M` |
| `5` | `leHiMarkNet()` 高亮网络 | `schHiRouteFlightLine()` 连飞线 | 切换 Layer Set 5 | 实战自定义键位需留意 |
| `g` | `leToggleGravity()` 开关吸附 | `schHiFindMarker()` 查报错 | — | 版图改吸附开关，原理图查 Marker |
| `w` | `hiPrevWinView()` 上一视图 | `schHiCreateWire(0.0)` 画导线 | `pteToggleWindowSynchro()` | 原理图画线，版图退回视图 |

### 4.2 整份导入 `bk.il` 前必查的 3 个陷阱

1. **`F3` 覆写陷阱**：在部分工程师导出的 `bk.il` 中，`Layout` 下的 `<Key>F3` 被改写为 `leHiSaveACopy(hiGetCurrentWindow())`。而 Cadence 官方默认 `F3` 是弹出当前命令的选项表单（`hiToggleEnterForm()`）——覆盖后画线、Chop、Create Label、Mark Net 时都将无法用 `F3` 呼出表单。**建议保留 `F3` 给选项表单**，把另存副本改绑其他空键。
2. **外部脚本依赖**：如 `!` (`CreatePinsOnNets()`)、`#` (`CopyBottomLabelFromInstOrMosaic()`)、`$` (`Poly_Via()`)、`@` (`AlignNetsToVias()`) 以及 `[` / `]`（调用 `::CalibreInterface::execCalibre`）均依赖对应 `.il` 文件或 Calibre 插件菜单。未加载时会报 `undefined function`。
3. **保存后不自动生效**：在 GUI `CIW → Options → Bind Keys` 点击 `Save` 导出的文件不会自动加载，必须在 `~/.cdsinit` 中显式写入：

```skill
; 建议先加载常用配置，再单独覆盖个人偏好（保留 F3 默认弹窗）
; load("/path/to/your/safe_bindkeys.il")
hiSetBindKey("Layout" "<Key>5" "leHiMarkNet()")
hiSetBindKey("Layout" "<Key>6" "leHiUnmarkNet()")
hiSetBindKey("Layout" "<Key>0" "leHiUnmarkNetAll()")
hiSetBindKey("Layout" "Shift<Key>S" "leHiSearch()")
hiSetBindKey("Layout" "Ctrl<Key>E" "leToggleDrdMode()")
hiSetBindKey("Layout" "<Key>F3" "hiToggleEnterForm()")
```

## 5. 最小排查协议

想确认自己当前 Virtuoso 会话里某个键到底绑了什么，直接在 CIW 输入（只读 `L0`）：

```skill
hiGetBindKey("Layout" "Shift<Key>S")
hiGetBindKey("Layout" "<Key>F3")
hiGetBindKey("Schematics" "Shift<Key>S")
```

## 6. 官方来源与变更记录

- `Bindkeys_in_VLS_L.pdf`（Cadence IC6.1.8, Oct 2018, 17 页）：覆盖键盘布局、鼠标手势、Misc 键、Basic / Viewing / Palette / Design Rules / Hierarchy / Creating / Editing / DRD / Wire Editor 分组。
- `2026-12-30`：基于本机 `bk.il` 全量解析建立本条目，并新增 `<BindkeyExplorer />` 交互组件。
