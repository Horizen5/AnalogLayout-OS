# AnalogLayout OS

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](LICENSE)

> 个人模拟 IC Layout 工程知识系统 —— 把「操作、规则、踩坑、验证」沉淀成可检索、可复用、可持续演进的工程资产。

---

## 1. 这是什么

AnalogLayout OS 不是教程笔记合集，而是一套**面向真实交付流程**的知识库：

- **对象**：一名初级 Analog IC Layout Engineer（当前主攻 180nm / 海力士二层铝工艺）
- **目标**：从 Virtuoso 基础操作 → 模块级 Layout → Routing → TOP 集成 → Physical Verification → 跨 PDK 适配，逐步具备独立交付能力
- **形态**：Markdown 文件树 + 统一条目模板 + 案例库 + 待确认清单，用 Git 做版本管理

设计上刻意区分三类知识，避免混为一谈：

| 类型 | 例子 | 稳定性 |
|---|---|---|
| **通用原理**（跨 PDK / 跨工具成立） | 共质心为什么能抵消线性梯度、IR Drop 的物理来源 | 高，可放心复用 |
| **工具操作**（依赖 Cadence 版本） | Layout XL 某菜单路径、某 SKILL 函数签名 | 中，需标注版本 |
| **工艺/公司规则**（依赖 PDK / 流程） | 制造格点值、DRC 规则号、交付 checklist | 低，**必须标注来源** |

> ⚠️ **核心纪律**：本库不把任何单一项目的参数、菜单、规则当成通用标准。凡涉及具体数值与路径，一律标注 `依赖 PDK` / `依赖工具版本` / `依赖公司流程`，无法确认的写入 `OPEN_QUESTIONS.md`。

---

## 2. 技术环境（当前基线）

| 项 | 值 | 备注 |
|---|---|---|
| 版图工具 | Cadence Virtuoso Layout XL | 版本号待补录 → Q-001 |
| 物理验证 | Calibre DRC / LVS / RVE | 版本号待补录 → Q-001 |
| 操作系统 | Linux | 发行版待补录 |
| 主用工艺 | 180nm | 制造格点、DBU 待以 PDK 文档确认 |
| 接触工艺 | 海力士 二层铝（2P2M 类） | 与 180nm 规则差异需单独建档 |
| 设计类型 | 模拟 / 混合信号 | — |
| 典型模块 | PLL、PFD、Charge Pump、Bandgap、VCO、Current Mirror、Divider、DFF、XOR | 见 `04_Layout_Optimization` |

> 环境差异提示：相同操作在不同 PDK 下可能产生不同几何结果，**任何"我这里能过"都不能直接外推**。

---

## 3. 目录结构

```
AnalogLayout-OS/
├── README.md                 # 本文件：定位、约定、使用方式
├── INDEX.md                  # 知识索引（模块 × 条目 × 状态）
├── ROADMAP.md                # 能力成长路线 L1→L5
├── GLOSSARY.md               # 中英文术语表
├── CASES.md                  # 工程案例索引
├── OPEN_QUESTIONS.md         # 待确认问题总清单（本库的"未决账本"）
├── CONTRIBUTING.md           # 写作规范 + Git 工作流
├── docs/
│   └── KNOWLEDGE_TEMPLATE.md # 12 字段统一条目模板
├── 01_Virtuoso_Operations/       # 操作体系
├── 02_Project_And_Version_Management/
├── 03_Linux_Workflow/
├── 04_Layout_Optimization/       # 器件、匹配、隔离、寄生、布局
├── 05_Routing_System/
├── 06_Power_And_High_Current/
├── 07_Physical_Verification/
├── 08_SKILL_And_AI_Automation/
├── 09_PDK_And_Technology/
├── 10_AI_Knowledge_Assistant/
├── 11_Project_Logs/          # 项目实战日志（PROJ-xxx：项目卡/日志/复盘）
├── 12_Learning_Backlog/      # 待了解清单（T-xxx：痛点+候选方案+验证）
├── cases/                    # 实际工程问题（CASE-xxx）
└── assets/                   # 截图、波形、DRC 报错图（按 case 编号）
```

每个一级模块的 `README.md` 包含：**模块目标 / 能力清单 / 已建条目 / 计划条目 / 与他模块的边界 / 待确认项**。子目录当前多为占位（`.gitkeep`），条目按实际需要逐个补，**不预先灌水**。

---

## 4. 三类记录，别混用

本库有三条并行的记录线，**职责不同，写错地方就会失效**：

| 板块 | 记什么 | 什么时候写 | 形态 |
|---|---|---|---|
| `01`–`10` 知识模块 | **已经搞懂**的东西 | 解决问题之后 | 12 字段条目 |
| `11_Project_Logs` | **项目过程**：卡点、决策、上下文 | 每天 / 每事件 | 项目卡 + 日志 + 复盘 |
| `12_Learning_Backlog` | **还没搞懂**的事：效率痛点、想学的操作 | 想到就记 | 痛点 + 候选方案 + 验证方式 |
| `cases/` | **单个问题的完整排查链** | 问题查清后 | 现象→假设→验证→根因 |

流转关系：

```
项目里卡住 → 11 的 LOG 记一笔
            ├─ 是个具体技术问题 → 升级为 cases/CASE-xxx
            └─ 是个能力缺口     → 转 12 的 T-xxx
                        ↓ 学会后
                 写进 01–10 对应模块，Backlog 留一行链接
```

## 5. 怎么用

**日常查**：`INDEX.md` 找主题 → 进模块 README → 进具体条目。

**遇到问题**：先查 `CASES.md` 有没有同类；没有就按 `docs/KNOWLEDGE_TEMPLATE.md` 的「问题排查卡」格式记一条，并同步在 `OPEN_QUESTIONS.md` 挂一个待确认项。

**学新东西**：按 `ROADMAP.md` 的阶段推进，每阶段有明确的「能独立完成什么」的验收标准。

**写条目**：严格遵守 12 字段模板，凡不确定一律打标签，不猜、不编。

---

## 6. 状态标记体系

| 标记 | 含义 |
|---|---|
| ✅ `verified` | 在当前环境实测通过，记录了版本与 PDK |
| 🟡 `draft` | 有内容但未完整验证 |
| ⬜ `todo` | 已规划，尚未撰写 |
| ⚠️ `待确认` | 关键事实缺失，结论不可直接使用 |
| 🔶 `依赖 PDK` | 结论随工艺变化 |
| 🔷 `依赖工具版本` | 结论随 Cadence/Calibre 版本变化 |
| 🟣 `依赖公司流程` | 结论随团队规范变化 |

---

## 7. 版本管理

- 仓库：GitHub `Horizen5/AnalogLayout-OS`（私有）
- 分支：`main` 为稳定线；结构性重构走 `restructure/xxx` 分支
- 提交规范：`<type>(<scope>): <subject>`，type ∈ `feat|fix|docs|refactor|case|chore`
- 每次提交只做一件事，便于 `git diff` / `git revert` 精确定位
- 详细规范见 `CONTRIBUTING.md`

---

## 8. 公开与许可

本仓库为**公开**项目，文字与结构采用 [CC BY 4.0](LICENSE) 许可，可自由转载与改编，注明来源即可。

欢迎纠错：如果你发现某条结论与你的 PDK 或工具版本不符，请开 issue 并附上版本信息——
**这条知识库最大的风险是"把某个项目的经验当成通用规律"**，外部纠错是最好的解药。

## 9. 边界声明

本库记录的是**个人工程实践与推演**，不代表 Cadence、代工厂或任何公司的官方立场。工艺规则以 PDK 文档与 foundry rule deck 为唯一准绳；公司流程以内部规范为准。库中所有「建议」在落到真实流片前，必须回到 PDK 文档与 DRC/LVS 实测验证。
