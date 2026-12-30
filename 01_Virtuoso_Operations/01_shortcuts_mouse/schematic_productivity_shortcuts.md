# 01-15 · Virtuoso 原理图编辑器（VSE）效率技巧速查

| 元信息 | 内容 |
|---|---|
| 条目编号 | 01-15 |
| 证据等级 | `E3`（《Virtuoso Schematic Editor: Productivity Shortcuts》IC6.1.8, Oct 2018, 32p） |
| 适用版本 | Cadence Virtuoso IC6.1.8（VSE L / XL 均适用） |
| 状态 | 🟢 verified |
| 关联条目 | [01-01 快捷键总表](bk_full_reference.md) |
| 更新日期 | 2026-12-30 |

## 1. 一句话结论

模拟版图工程师虽然主力在 Layout，但在核对原理图、追踪网络（Probes）、切换 Symbol、批量拉线与打标签时，掌握这几组官方鼠标拖拽和 `.cdsinit` 小技巧可以成倍省时间。

## 2. 鼠标拖拽手势（pp.6–7）

| 鼠标动作 | 效果 |
|---|---|
| `Shift` + 鼠标拖动（从 Pin 出发） | 直接拉出导线（Wire） |
| 鼠标直接拖动器件或线 | Stretch（保持连线不断） |
| `Shift` + 鼠标拖动器件或线 | Copy 复制 |
| `Ctrl` + 鼠标拖动器件或线 | Move 纯移动（断开连接） |

## 3. 常用高频效率操作（pp.8–14, 18–21）

- **快速放器件阵列**（p.8）：在 Add Instance 表单填入 `Rows` 与 `Columns`，先放第一个实例，沿纵向和横向移动即可预览并生成整片阵列。
- **自动拉引线桩**：选中器件后按 `Space`（`schHiCreateWireStubs()`），所有未接引脚自动生成短线桩。
- **一键切换 Schematic ↔ Symbol**：按 `=`（`schHiOpenSymbolOrSchematicView`）。
- **网络探针跟踪（Probes Assistant，pp.11–12）**：用 `9`（`geEnterAddNetProbe()`）高亮网络并可在 Probes Assistant 中把 probe 路径保存到文件，方便跨层次查连线。
- **开启自动保存（p.13）**：在 `~/.cdsinit` 或 CIW 设置 `dbSetAutoSave(t)`（也可控制自动保存间隔），降低崩机丢稿风险。
- **多助手面板自由停靠（p.18）**：按住 `Ctrl` 拖动助手面板可防止意外自动吸附停靠；直接把两个面板叠拖在一起即可合并成标签页（Tab）。
- **修改画布背景色（pp.20–21）**：在 `~/.Xdefaults` 中写入 `Opus.editorBackground: white`（注意：**该配置同时影响 Layout 画布背景色**）。

## 4. 与版图协作的 3 个高频配合点

1. **先 `Shift+X` Check & Save 再去 Layout 更新**：未保存/未 Check 的原理图会导致 XL `Update Components And Nets` 提示不一致。
2. **注意 `Shift+S` 差异**：原理图中 `Shift+S` 是保存，Layout 中是 Search（见 [01-01](bk_full_reference.md)）。
3. **打开两窗同步查看**（p.14）：左右双屏时一侧开 Schematic、一侧开 Layout XL，用 Net Probe / Cross-selection 快速对位器件。

## 5. 变更记录

- `2026-12-30`：据本地 IC6.1.8 官方手册原文整理建立。
