# IC618 官方默认快捷键实测核验表

> **状态**：✅ verified（2026-12-19 直接读取本机虚拟机 Cadence IC618 官方样本文件核实）
> **证据来源**：
> - Layout：`/opt/eda/cadence/IC618/tools/dfII/samples/local/leBindKeys.il`（证据等级 `E1`）
> - Schematics / Symbol：`/opt/eda/cadence/IC618/tools/dfII/samples/local/schBindKeys.il`（证据等级 `E1`）
> **环境版本**：CentOS 7.7.1908 + Cadence `IC618` + `SPECTRE181` + `Calibre 2019.3_15.11`

## 常用版图默认键位（Layout）

| 按键 | 官方绑定函数 | 说明 |
|---|---|---|
| `Shift+S` | `leHiSearch()` | 版图搜索（**结案 `T-002`**：注意在原理图/Symbol 里 `Shift+S` 是保存！） |
| `Ctrl+Y` | `geCycleSelectNext()` | 叠层穿透轮选下一个对象 |
| `Shift+B` | `leReturn()` | 就地编辑返回上一层 |
| `Ctrl+B` | `leBalloonToggleOnOff()` | 切换鼠标悬停信息小窗 |
| `a` | `leHiQuickAlign()` | 快速对齐 |
| `c` | `leHiCopy()` | 复制 |
| `Shift+C` | `leHiChop()` | 裁剪 / 切开图形 |
| `m` | `leHiMove()` | 移动 |
| `s` | `leHiStretch()` | 拉伸 |
| `o` | `leHiCreateVia()` | 创建通孔 / Via 阵列 |
| `p` | `_weHiInteractiveRouting()` | 交互式走线 |
| `Ctrl+P` | `leHiCreatePin()` | 创建 Pin |
| `Ctrl+O` | `geSelectViaPile()` | 选中整摞叠孔 |
| `j` | `geSelObjectsPartiallySelected()` | 选中处于部分选中状态的对象 |
| `k` / `Shift+K` | `leHiCreateMeasurement()` / `leHiClearMeasurement()` | 拉标尺 / 清标尺 |
| `q` | `leHiEditProp()` | 打开属性编辑框 |
| `x` | `leHiEditInPlace()` | 就地编辑子单元 |
| `e` | `leHiEditDisplayOptions()` | 显示选项 |
| `f` | `hiZoomAbsoluteScale(hiGetCurrentWindow() 0.9)` | 全图适应视图 |
| `g` | `leToggleGravity()` | 切换吸附开关 |
| `d` / `Shift+D` / `Ctrl+D` | `geSubSelectPoint()` / `geSubSelectBox()` / `geDeselectAllFig()` | 点选取消 / 框选取消 / 全部取消选中 |
| `Ctrl+A` / `Shift+A` | `geSelectAllFig()` / `geSelectArea()` | 全选 / 区域选择 |

## 与原理图 / Symbol 易混淆键位对照

| 按键 | Layout (`leBindKeys.il`) | Schematics / Symbol (`schBindKeys.il`) |
|---|---|---|
| `Shift+S` | `leHiSearch()`（版图搜索） | `_schHiSave()`（保存） |

> **提醒**：以上为 Cadence 官方默认样本；若公司或个人 `.cdsinit` 重新绑定了某键位，请以启动 Virtuoso 后 CIW 中的实际 `hiGetBindKey("Layout" "...")` 输出为准。
