# 09-03 · Technology File 关键构成与 `markNetOptions` 三级覆盖机制

| 元信息 | 内容 |
|---|---|
| 条目编号 | 09-03 |
| 证据等级 | `E3`（《Virtuoso Layout Suite L User Guide》IC6.1.8, pp.669–671；《Virtuoso Technology Data User Guide》IC6.1.8, 202p） |
| 适用版本 | Cadence Virtuoso IC6.1.8 |
| 状态 | 🟡 draft（不含任何具体 PDK 数值，仅说明结构与机制） |
| 关联条目 | [01-13 Mark Net 与 Via Layers](../../01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md)、[01-12 LSW Shift+左键](../../01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md) |
| 更新日期 | 2026-12-30 |

## 1. 一句话结论

Techfile（技术文件）是 PDK 在 Virtuoso 里的“物理世界宪法”：它决定了**有哪些层和用途（LPP）、怎么显示（Display Packets）、哪些过孔能导通（`viaDefs`）、以及 DRC/DRD 用哪些规则组（Constraint Groups）**。很多“莫名其妙的显示/高亮/打孔问题”根源都在 techfile 或被本地覆盖的配置文件。

## 2. 工程师最常打交道的四个 Techfile 概念

| 概念 | 决定什么 | 不决定什么 |
|---|---|---|
| **Layer / Purpose Pair (LPP)** | 对象所属的真实数据库层（如 `Metal1 drawing`、`Metal1 pin`、`Metal1 label`） | 不决定屏幕显示颜色（那是 Display Packet） |
| **Display Packets**（Tech Data UG p.48） | 某一层在屏幕上的颜色、填充纹理、线条样式 | **不改变**版图真实几何、GDS Layer/Datatype 或 DRC/LVS 结果 |
| **`viaDefs`（`standardViaDefs` / `customViaDefs`）** | 哪些金属/孔/金属组合被 Virtuoso 视为合法互联通孔，也是 **Mark Net 默认播种源**（L UG p.669） | 不自动等于 Calibre LVS/DRC rule deck 的最终导通规则 |
| **Constraint Groups** | DRD、Wire Editor、Create Via 等工具读取哪一套 `validLayers` / `validVias` / 间距规则 | 不能替代 foundry signoff deck |

> 若需要可视化查看/编辑（只读了解为主，严禁个人私改团队共享 techfile），官方文档提供 **Techfile IDE**（Tech Data UG p.71，`tfEditTechfile` p.75）及 Layer Browser 表单（p.172）。

## 3. `markNetOptions` 官方三级加载与覆盖顺序（L UG pp.669–670）

当你困惑“为什么我同事高亮能过 V3，我这里却过不去 / 为什么每次重开 Virtuoso 又变回去了”，检查以下三个路径的优先级（**从低到高**）：

1. **最低 · 工艺库默认**：
   ```
   <technologyLibraryName>/.cadence/dfII/markNet/markNetOptions
   ```
2. **中等 · 当前工作目录自动保存并覆盖**：
   ```
   <currentWorkingDirectory>/.cadence/dfII/markNet/<technologyLibraryName>/markNetOptions
   ```
   每次运行 Mark Net 完成或 Load 新配置时会自动写入此路径，下次启动自动覆盖工艺库默认！
3. **最高 · 环境变量强制指定**：
   `.cdsenv` / `.cdsinit` 中的 `markNetOptionsFile` 变量指向的文件，优先级高于前两者。

配置文件由三个独立区块组成（顺序任意）：

```lisp
viaLayers(
  ; (layer1 viaLayer layer2) enabled
)
connectedLayers(
  ; (layer1 purpose) (layer2 purpose) ... enabled
)
stopLayers(
  ; (layer purpose) (stopLayer purpose) enabled
)
```

> **官方建议（L UG p.669）**：想在某层过孔处停止追踪，请直接去 `Via Layers` 标签页取消勾选/移除该条目，**不要**同时在 `Stop Layers` 里重复定义，避免歧义。

## 4. 变更记录

- `2026-12-30`：据本地 IC6.1.8 官方手册整理建立，补齐 09-03 空白条目。
