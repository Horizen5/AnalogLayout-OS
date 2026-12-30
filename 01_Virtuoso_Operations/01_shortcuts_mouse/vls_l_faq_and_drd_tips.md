# 01-14 · Virtuoso Layout Suite L 高频 FAQ 与 DRD 编辑效率精华

| 元信息 | 内容 |
|---|---|
| 条目编号 | 01-14 |
| 证据等级 | `E3`（Cadence IC6.1.8 官方手册原文提取） |
| 适用版本 | Cadence Virtuoso IC6.1.8（部分 `.cdsenv` 变量注明自 IC6.1.5/IC6.1.6 起支持） |
| 来源文档 | 《Virtuoso Layout Suite L Frequently Asked Questions》（IC6.1.8, Oct 2018, 18p）<br>《Virtuoso Design Rule Driven Editing User Guide》（IC6.1.8, Oct 2018, 252p） |
| 状态 | 🟢 verified |
| 关联条目 | [01-01 快捷键总表](bk_full_reference.md)、[01-13 Mark Net 与 Via Layers](../08_connectivity_display/mark_net_via_layers.md) |
| 更新日期 | 2026-12-30 |

## 1. 一句话结论

把日常最常卡住的 10 个“明明工具支持、但默认设置很别扭”的痛点一次性配好（`Used` 图层过滤、Copy 行列重置、Ruler 提速、Auto Label、Pin Name 显示、DRD 三模式与 1-D 紧凑压缩），能显著减少无效点击。

## 2. `.cdsenv` / `.cdsinit` 高收益配置速查（源自 VLS L FAQ）

| 痛点 | 官方环境变量 / SKILL 写法 | 来源页码 | 说明 |
|---|---|---|---|
| 每次打开版图自动勾选 Palette 的 `Used` | `layout pteUsedOnlyScope boolean t` | FAQ p.5 | 只列出当前视图已使用的图层，界面大幅清爽 |
| 连续 Copy 时重置上次的行列数 | `layout copyResetRowCol boolean t` 或 `leSetEnv("copyResetRowCol" t)` | FAQ p.7 | 默认为 `nil`（沿用上次行列数，易误铺阵列） |
| Mark Net 关闭自动轮换颜色并加粗线 | `layout markNetAutoColorCycle boolean nil`<br>`layout markNetThickline boolean t` | FAQ pp.5–6 | 配合 `leMarkNet(pt ?startLevel 0 ?stopLevel 32 ?thickLine t ?markNetColor "y2")` 可指定颜色 |
| Create Label 默认进入 Auto 模式 | `layout labelMode cyclic "auto"` 或 `leHiCreateLabel(hiGetCurrentWindow() "auto")` | FAQ p.9 | IC6.1.4+ 默认不弹表单，需按 `F3` |
| 创建 Pin 后看不到 Pin 名称标签 | `layout displayPinNames boolean t` | FAQ p.10 | 在 Display Options 勾选 `Pin Names` 同效 |
| Create Via 默认 2×2 过孔 | `layout viaRows int 2`<br>`layout viaColumns int 2`<br>`layout viaUseRowColDefault boolean nil` | FAQ p.13–14 | `viaUseRowColDefault=nil` 才使用自定义默认行列数 |
| Ruler 刷新变慢 / 保存后不想写入数据库 | `layout rulerImpl`（IC6.1.6+ 默认 `"new"`）；在 Create Ruler 表单取消 `Create Ruler as a savable object` 可创建临时标尺 | FAQ pp.8–9 | 大尺寸多标尺缩放慢时的官方解释 |
| `Edit → Hierarchy → Tree` 层次列表不全 | 先把 Display Options 的 `Display Level` 调到 `32` 再执行 Tree | FAQ p.8 | 否则即使选了 `Top to bottom` 也只列到当前显示层 |
| Stretch Path 时明明关了 Maintain Connections 还是粘着矩形 | 检查 Stretch 表单里的 `Keep Wires Connected To` 选项 | FAQ p.8 | 两者是独立开关 |
| Create Ruler / Quick Align 切换吸附目标 | 操作过程中按 **`Spacebar`（空格键）** | FAQ p.16 | 循环切换边缘 / 中线 / 顶点吸附 |
| 查表单选项对应的 `.cdsenv` 变量名 | 打开 `Window → Assistants → Search`，输入表单字段名搜索 | FAQ p.17 | 官方最快反查路径，不必死记变量名 |

> **小提醒**：以上配置涉及团队环境时，建议先在个人 `~/.cdsinit` 用 `envSetVal(...)` 验证（风险等级 `L1`），避免覆盖公司统一配置。

## 3. Mark Net 编程式高亮与清除（源自 FAQ pp.6–7）

IC6.1.6 及以上提供 `leMarkNet`、`leSaveMarkNet`、`leUnmarkNet`：

```skill
; 单点高亮（指定层次范围与颜色 y0~y9）
leMarkNet('(5.7 103.0) ?startLevel 0 ?stopLevel 32 ?thickLine t ?markNetColor "y2")
; 清除全部高亮
leUnmarkNet()
```

> 仍受 `Via Layers` / `Connected Layers` / `Stop Layers` 约束；详情见 [01-13 Mark Net 与 Via Layers](../08_connectivity_display/mark_net_via_layers.md)。

## 4. DRD（Design Rule Driven Editing）三大模式与进阶技巧

源自《Virtuoso Design Rule Driven Editing User Guide》（IC6.1.8, pp.22–25, 60–61, 82–83）：

### 4.1 三种基础模式（可组合）

| 模式 | 行为 | 适用场景 |
|---|---|---|
| **Enforce** | 移动到违反 DRC 间距阈值时直接**拦停光标** | 精准贴边摆器件/走线，不想事后返工 |
| **Notify** | 仅显示文字、边缘、halo 或箭头视觉提示，**不拦停光标** | 需要临时跨过其他器件快速拖拽 |
| **Post Edit** | 编辑完成后（含 SKILL/批处理改动）在违规处留下**违规标记（markers）** | 批量修改后的即时自检 |

- **快捷切换**：`Ctrl+E`（`leToggleDrdMode()`），默认在 `Notify` 与 `Enforce` 之间切换。
- **常见组合**：`Enforce + Notify`（硬规则拦停，不可强制规则提示）、`Notify + Post Edit`、`Enforce + Post Edit`。

### 4.2 三个极大提效的进阶功能

1. **Targeted Enforce（目标拦停，p.60）**：只针对你设为 DRD Target 的 1 个或几个对象执行 Enforce，避免周围杂物到处卡住鼠标。可把 `drdAddTarget()` / `drdRemoveTarget()` 绑到按键（`bk.il` 中为小键盘 `/` 与 `*`），环境变量 `drdEditEnforceTargetsOnly`。
2. **Relaxed Enforce（松弛拦停，p.61）**：允许光标继续拖进违规区查看其他潜在冲突；一旦点击落下，工具自动把对象弹回到最近的无违规位置。**手动摆 PMOS/NMOS 极好用**。（注意：Wire Editor 中仅 copy/move 支持 Relaxed Enforce。）
3. **DRD Interactive Compactor（交互式 1-D 压缩，pp.82–83）**：
   - 支持正交及 45° 矩形、Polygon、Wire、Via、Instance 的左/右/上/下 1-D 压缩（**Full Select** 下整体移动，**Partial Select** 下拉伸边缘）。
   - 支持 Undo 回退。
   - **限制**：不支持 Path 图形和 derived layer；压缩层次化实例前需把 `Hierarchy Range` 设为 `current to bottom` 且 `Display Level > 0`。
   - 常用默认键位：`Ctrl+Shift+H`（左）、`Ctrl+Shift+J`（右）、`Ctrl+Shift+N`（下）、`Ctrl+Shift+U`（上）、`Ctrl+Shift+T`（target）。

## 5. 官方证据核验备注

- FAQ 文档物理页数：18 页；所有页码与引文均在本地 PDF 逐页核对（`2026-12-30`）。
- DRD 仍受 techfile 中实际定义的约束范围限制；**DRD 无报警 ≠ Calibre DRC 签核通过**（遵守纪律 D1）。
