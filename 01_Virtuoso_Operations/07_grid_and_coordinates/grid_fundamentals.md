# 坐标与格点体系（Origin / DBU / Snap Grid / Manufacturing Grid）

> 状态：🟡 draft

| 项 | 内容 |
|---|---|
| 适用工具版本 | ⚠️ 待确认 → Q-001（Virtuoso Layout XL，版本号未记录） |
| 适用 PDK | 概念定义与 PDK 无关；具体数值 🔶 依赖 PDK → Q-010 / Q-011 |
| 证据来源 | 概念部分为通用原理（E3）；0.005 μm 编辑格点为本项目实测（E1）；DBU 与 mfg grid 实际值尚未取得 PDK 文档 |
| 证据等级 | E1（格点观察）／ E3（概念定义）／ E5（项目具体值，未验证） |
| 验证日期 | 2026-11-16（仅验证概念与坐标读法，数值未验证） |
| 相关案例 | [CASE-001](../../cases/CASE-001_mos_instance_grid.md)、[CASE-002](../../cases/CASE-002_gate_single_side_extension.md) |
| 修改记录 | 2026-11-16 · 补充"实例整体平移对内部关系与外部关系的区别" · 原文只说明内部关系不变，遗漏了外部耦合会随 δ 一起改变<br>2026-11-16 · 迁移到新元信息格式 |

## 1. 名称
坐标与格点体系

## 2. 英文名称与缩写
Coordinate System and Grid（DBU / Snap Grid / Manufacturing Grid）

## 3. 定义
Virtuoso 中有四层互不等价的"坐标精度"概念：**DBU**（数据库整数单位）、**User Unit**（界面 μm）、**Snap Grid**（编辑吸附间距）、**Manufacturing Grid**（工艺可分辨的最小位置）。它们由不同主体定义，用途完全不同。

## 4. 工作原理

**DBU 是唯一真实存在的精度。** 版图数据库里所有坐标都是整数，单位就是 DBU。界面上看到的 1.234 μm，是 DBU 整数乘以换算系数后的显示值。

techfile 里定义 `userUnit`（如 1 μm 对应多少 DBU）。业界常见 1 DBU = 1 nm，即 1 μm = 1000 DBU。**本项目实际值待确认 → Q-010。**

**Snap Grid** 只是编辑器的交互约束：鼠标拖动或绘制时，坐标被吸附到该间距的整数倍。它不改变已有数据的合法性，也不被 DRC 检查。

**Manufacturing Grid** 是 foundry 的工艺能力边界：掩模/光刻能可靠分辨的最小位置步进。它可能等于 Snap Grid，也可能更细（例如编辑用 0.005，工艺允许 0.001）。

**实例坐标的合成关系：**

```
绝对坐标 = Transform(实例原点, master 内部相对坐标)
```

master（PCell 展开结果）内部形状是相对坐标；实例只有原点和变换。因此**实例原点 off-grid 会让整组几何整体平移**，而形状间相对关系不变。

> ⚠️ 注意区分两个"关系"：
> - **实例内部关系**（形状↔形状）：整体平移下**不变**
> - **实例与外部的关系**（相邻器件间距、共用源漏、guard ring、上层覆盖、pin 对位）：整体平移下**全部改变同一个 δ**
>
> 所以"整体平移是安全的"只在被移动对象与其周边没有强耦合时成立。判定与处置见 [CASE-001](../../cases/CASE-001_mos_instance_grid.md) §3.1 / Step 5。

## 5. 为什么需要

不清楚这四层的关系，会犯三类错误：

1. 把 Snap Grid 当工艺要求，为了"对齐到 0.005"去大改一个本来合规的版图（返工 + 引入新风险）
2. 认为"DRC 通过 = 数据合规"，忽略 deck 可能不查 grid（流片被退回）
3. 用 stretch 去修实例偏移，把 PCell 参数联动弄坏

## 6. 适用场景

- 接手旧项目，发现坐标"不整齐"时
- 新建库/换 PDK，需要设置编辑环境时
- 跨工艺迁移，需要重新确认 mfg grid 时
- 写批量检查/对齐脚本前的规则确认

**不适用**：判断匹配好坏、判断 DRC 是否该 waive——那是别的维度。

## 7. Virtuoso 实际操作

**查看/修改 Snap Grid**（⚠️ 路径随版本不同，以下为常见形式，需在本环境确认）
在 Layout 编辑器选项中找 Grid / Snap 相关设置；或在 CIW 用 SKILL 读当前编辑上下文。

**读取实例坐标**（只读，安全）：

```skill
cv = geGetEditCellView()
foreach( inst cv~>instances
  printf("%s %L\n" inst~>cellName inst~>xy)
)
```

> ⚠️ 取点坐标的辅助函数（`xCoord` / `car` 等）在不同版本兼容性不同，使用前先在副本验证。

**查 mfg grid**：查 PDK 的 techfile / design rule 文档，或直接搜 rule deck 中的 grid 相关规则。**不要凭经验假设。**

## 8. 常见错误

| 现象 | 原因 | 后果 |
|---|---|---|
| 为了"整齐"批量吸附全部几何 | 把 Snap Grid 当 mfg grid | 破坏 abutment、引入 DRC、改变匹配 |
| 认为 DRC 过就合规 | deck 可能不含 grid 检查 | foundry 退回或数据被静默吸附 |
| 用 stretch 修偏移 | 混淆"移动"与"改形" | PCell 失联，参数不再控制几何 |
| 只读原点判断"几何错了" | 未区分整体平移与内部几何 | 无谓返工 |
| 不同 transform 的器件直接叠图比较 | 镜像导致视觉不对称 | 误判为几何缺陷（见 CASE-002） |

## 9. 排查方法

1. **定位判据来源**：0.005 是谁定的？环境设置、PDK 文档，还是"前人习惯"？（Q-012 / Q-011）
2. **量化分布**：导出所有实例坐标，算对目标格点取模的余数，看是否集中。
3. **区分类型**：同 master 两实例比 bBox 宽高与关键尺寸 → 整体平移 or 内部差异。
4. **确认合规**：查 deck 是否查 grid；查 mfg grid 值。
5. **再决定动不动**。

## 10. 验证方法

- DRC：修改前后 **逐条比对 report**，不能只看"通过"字样
- LVS：器件 W/L 与修改前一致（防 PCell 被改坏）
- 坐标复读：目标对象全部落在判据格点上
- 关键尺寸复测：匹配对两侧对称性、abutment 间距

## 11. PDK 或公司流程差异

| 项 | 差异点 | 标注 |
|---|---|---|
| DBU 值 | 常见 1nm，但也可能 5nm/10nm | 🔶 依赖 PDK（Q-010） |
| mfg grid 值 | 180nm 与二层铝工艺不同 | 🔶 依赖 PDK（Q-011） |
| deck 是否查 grid | 各 foundry 不一致 | 🔶 依赖 PDK（Q-013） |
| 是否强制 on-grid 交付 | 公司规范可能比 foundry 更严 | 🟣 依赖公司流程（Q-030） |
| 菜单路径 | 随 IC6.1.8 / ICADVM18.1 变化 | 🔷 依赖工具版本（Q-001） |

## 12. 相关知识链接

- 本库：[CASE-001](../../cases/CASE-001_mos_instance_grid.md)、[CASE-002](../../cases/CASE-002_gate_single_side_extension.md)、[GLOSSARY §C](../../GLOSSARY.md)
- 外部：Virtuoso 版图编辑器用户指南中关于 grid / snap 的章节（⚠️ 具体章节号待查）
- 外部：本项目 PDK 的 design rule 文档（⚠️ 待补文件名）
