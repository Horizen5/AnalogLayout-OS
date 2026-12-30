# 01-03 · Move / Stretch / Partial Select 的区别与误用

| 元信息 | 内容 |
|---|---|
| 条目编号 | 01-03 |
| 证据等级 | `E3`（Cadence Virtuoso IC6.1.8 通用交互语义 & VLS L FAQ p.8） |
| 适用版本 | Cadence Virtuoso IC6.1.8 |
| 状态 | 🟢 verified |
| 关联条目 | [01-01 快捷键总表](../01_shortcuts_mouse/bk_full_reference.md)、[01-14 VLS L FAQ](../01_shortcuts_mouse/vls_l_faq_and_drd_tips.md) |
| 更新日期 | 2026-12-30 |

## 1. 一句话结论

**`Move` 改位置不改形状，`Stretch` 拖边改形状，`Partial Select (F4)` 决定 Stretch 时动的是整块还是单条边**——模拟版图里最常见的“一拖就把器件或长走线拉变形”，90% 是没看清当前是 Full 还是 Partial Select。

## 2. 三者核心行为对比

| 操作 / 开关 | 默认快捷键 | 对普通图形的影响 | 对 Instance / PCell 的影响 |
|---|---|---|---|
| **Move** | `m` | 整体平移，面积与边长不变 | 平移实例原点，不改变器件参数 |
| **Stretch** | `s` | 拉伸选中的边/顶点，改变尺寸 | 普通矩形可拉伸；**PCell 只能拉带 stretch handle 的句柄，不会随普通边拉伸** |
| **Partial Select** | `F4` 切换 | 开启后框选可只抓图形的**某条边或顶点**；关闭时总是选整个图形 | 开启后容易误抓多根并行金属线的端点 |

> **踩坑直击（源自 VLS L FAQ p.8）**：Stretch 一条和矩形重叠的 Path 时，即便在 `Layout Editor Options` 关了 `Maintain Connections`，路径端点依然可能跟着动——请检查 **Stretch 表单里的 `Keep Wires Connected To`** 选项！

## 3. 安全操作习惯

1. **拉伸前先按 `j`（`geSelObjectsPartiallySelected()`）** 或看高亮边框，确认到底只选中了想要的那一条边。
2. **修实例偏移一律用 `Move` 或 `Quick Align`（`a`），不要用 `Stretch`**（见 [CASE-001](../../cases/CASE-001_mos_instance_grid.md)）。
3. 原理图里正好相反：**`m` 是带线拉伸（`schHiStretch()`），`Shift+M` 才是断开移动（`schHiMove()`）**。

## 4. 变更记录

- `2026-12-30`：据 IC6.1.8 通用交互与 VLS L FAQ p.8 建立本条目。
