# 09 · PDK 与 Technology

> **解决的问题**：所有版图决定的最终裁判是 PDK，不是经验、不是论坛、不是 AI。
> 本模块的目标是**知道该去 PDK 的哪个文件里找答案**。

---

## 模块目标

- 能独立读懂 PDK 目录结构，定位关键文件
- 理解 Layer/Purpose 命名体系与 techfile 的作用
- 建立 180nm 与二层铝工艺的差异清单
- 具备跨工艺迁移的检查能力

## 能力清单

| 能力 | 达标表现 |
|---|---|
| 结构 | 能说出 PDK 里哪几个目录/文件是必须看的 |
| 层 | 看到 `M1 drawing` / `M1 pin` 知道区别与用途 |
| techfile | 能查到 DBU、mfg grid、层定义、规则参数 |
| PCell/CDF | 能读 PCell 参数定义，理解参数如何映射到几何 |
| 规则 | 能在 rule deck / design rule 文档中定位一条具体规则 |
| 迁移 | 能列出两个工艺的差异并预判风险 |

## PDK 里到底有什么（概念框架）

> ⚠️ 不同 foundry 组织方式差异很大，以下是**通用构成**，不是目录名清单。实际文件名以本项目 PDK 为准 → Q-004。

| 内容 | 作用 | 出问题时看它 |
|---|---|---|
| **techfile** | DBU、层定义、颜色、规则参数 | 格点/坐标类问题 |
| **layer map** | GDS 层号 ↔ 层名映射 | 导出/导入层错乱 |
| **PCell 库** | 参数化器件 | 器件几何异常（CASE-002） |
| **CDF 定义** | 参数面板、默认值、回调 | 参数不生效/无法编辑 |
| **DRC deck** | 几何规则 | 判断"DRC 查了什么" |
| **LVS deck** | 连接与器件识别规则 | LVS 认错器件 |
| **PEX 规则** | 寄生提取模型 | 后仿偏差异常 |
| **design rule 手册** | 规则的人话解释 | 理解为什么有这条规则 |
| **device model** | 仿真模型 | 前仿 |

## 关键认知

**Layer 与 Purpose 是两回事。** 同一物理层可以有多个 purpose（drawing / pin / label / fill / dummy），它们参与不同的检查。把 pin 画在 drawing 上，或把 fill 画在 pin 上，都会出问题。

**DBU 与 mfg grid 都在 techfile 里。** 它们不是"经验值"。本库所有涉及格点的结论，都必须回到这里（Q-010 / Q-011）。

**PCell 是代码，不是图形。** 它的几何由参数算出，所以会出现 1 DBU 级的取整差异（见 CASE-002）。

## 已建条目

- 🟡 [Technology File 关键构成与 `markNetOptions` 三级覆盖机制](03_techfile/techfile_and_marknet_config.md)

## 子目录说明

| 目录 | 放什么 |
|---|---|
| `01_pdk_structure` | 目录结构、关键文件清单 |
| `02_layer_purpose` | 层命名、purpose、层映射 |
| `03_techfile` | DBU、grid、参数 |
| `04_pcell_cdf` | PCell 参数体系、CDF 回调 |
| `05_rules` | 规则组织方式、常见规则解读 |
| `06_porting` | 跨 PDK 差异、迁移检查表 |

## 与其他模块的边界

- 具体操作（怎么调器件、怎么跑 DRC）→ 01 / 07
- 本模块只回答"规则是什么、在哪查、为什么"

## 待确认（本模块几乎全部依赖 PDK）

| 问题 | 编号 |
|---|---|
| 180nm PDK 名称与版本 | Q-004 |
| 二层铝工艺 PDK 名称与版本 | Q-005 |
| DBU 值 | Q-010 |
| Manufacturing Grid 值 | Q-011 |
| DRC deck 是否含 grid 检查 | Q-013 |
| PCell 是否有单侧扩展参数 | Q-020 |

## 本模块最容易踩的坑

1. 把某个 PDK 的规则当成"行业通用"，换工艺直接套用
2. 看 DRC 报错但不看 rule 原文，改到"不报了"为止
3. 层名相同但层号不同（跨工艺迁移），GDS 导错层
4. 用了旧版 PDK 的 PCell，几何与新版规则不符
