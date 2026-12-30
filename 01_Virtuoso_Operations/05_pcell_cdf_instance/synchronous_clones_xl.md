# 01-06b · Layout XL Synchronous Clones（同步克隆）与匹配复用

| 元信息 | 内容 |
|---|---|
| 条目编号 | 01-06b |
| 证据等级 | `E3`（《Virtuoso Layout Suite XL User Guide》IC6.1.8, pp.327–331） |
| 适用版本 | Cadence Virtuoso IC6.1.8（Layout XL / GXL） |
| 状态 | 🟢 verified |
| 关联条目 | [04-04/04-05 共质心与交叉指状](../../04_Layout_Optimization/02_matching/common_centroid_and_interdigitation.md) |
| 更新日期 | 2026-12-30 |

## 1. 一句话结论

做多路电流镜、多通道 ADC 单元或对称差分阵列的复制时，用 **Synchronous Clones（同步克隆）**代替普通 `Copy`——改其中任意一份的器件摆放或走线，**整个 Clone Family 的其余成员会自动同步更新**。

## 2. 核心机制（VLS XL UG pp.327–329）

- 在 `Generate Clones` 表单勾选 **`Synchronized Family`**，源对象与所有生成目标会各自封装成一个 group 并互相关联。
- **bBox 计算选项**（p.327）：可选 `use True BBox`、`P&R Boundary` 或 `Snap Boundary`。
- **Dummy 自动识别规则**（p.328）：Layout XL 将带 Connectivity 表单 `Parameters` 标签页 ignore 属性、或带 `physOnly` 属性的实例视为 Dummy；生成 Clone 时会自动同步生成对应 Dummy（命名为 `Ix`），并当作普通同步图形处理。

## 3. 务必警惕 `Synchronous Mutants`（p.329）

如果在 `Generate Clones` 表单把 **`Exact Connectivity` 设为 `false`**，搜出的候选目标可能是 **Mutant（变异体）**：它们与源结构的连接关系不完全一致（存在 missing 或 extra net，称为 **partial nets**）。

- 生成时工具仍会把源结构里的所有走线图形复制过去，即便该 net 在 Mutant 中不存在！
- **风险**：可能留下悬空走线或错误短接。生成 Mutant 后**必须**人工清理多余 partial net 走线并重跑 `Check Against Source` 与 LVS。

## 4. 变更记录

- `2026-12-30`：据本地 IC6.1.8 官方《VLS XL User Guide》pp.327–331 建立本条目。
