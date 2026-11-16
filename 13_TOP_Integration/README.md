# 13 · TOP Integration 芯片级集成

> **解决的问题**：模块级画得再干净，集成到 TOP 时仍会因为 PAD、ESD、Seal Ring、电源域这些"边界条件"返工。
> 这些不是"最后加几个方块"，而是**芯片与外界唯一的物理接口**——定错了，模块再对也没用。

---

## 模块定位

本模块管的是"**模块之外、芯片之内**"的那一圈，以及模块之间如何拼成一颗完整的 die。

```
           ← 划片道（scribe lane）：切割后消失，不属于任何 die
┌──────────────────────────────────────────────┐
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │  seal ring（密封环，必须闭合）
│ ▓  ┌────────────────────────────────────┐  ▓ │
│ ▓  │ [PAD]  [PAD]  [PAD]  [PAD]  [PAD]  │  ▓ │  pad ring
│ ▓  │  ┌──────────────────────────────┐  │  ▓ │
│ ▓  │  │                              │  │  ▓ │
│ ▓  │  │         Core（模块区）        │  │  ▓ │  ← 04 / 05 / 06 / 07 的地盘
│ ▓  │  │                              │  │  ▓ │
│ ▓  │  └──────────────────────────────┘  │  ▓ │
│ ▓  │ [PAD]  [PAD]  [PAD]  [PAD]  [PAD]  │  ▓ │
│ ▓  └────────────────────────────────────┘  ▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
└──────────────────────────────────────────────┘
           ↑ die boundary 紧贴 seal ring 外侧
```

**从外到内的次序是固定的**：scribe lane → die boundary → seal ring → pad ring → core。

这个次序决定了 TOP 的工作顺序：**先定 die 尺寸，再排 pad，再划 core**。反过来做，core 画完发现 pad 放不下，整个 floorplan 重来。

---

## 与其它模块的边界

这是本模块最容易被误用的地方。划分原则：

| 主题 | 归属 | 理由 |
|---|---|---|
| 模块内部的 floorplan、信号流、电源走向 | **04**（`05_floorplan`） | 模块内部的布局决策 |
| 模块内部的电源走线宽度、IR/EM 估算 | **06** | 器件与线宽的计算方法 |
| 模块之间跨区走线、接口层与宽度定义 | **05**（`07_top_routing`） | 布线策略 |
| DRC / LVS / ERC / PEX 的运行与判读 | **07** | 验证流程与结果分析 |
| **die 尺寸、pad 位置、ESD 布局、seal ring、scribe lane、封装接口** | **13（本模块）** | 芯片边界条件，模块内部无权限决定 |
| **TOP 级电源域划分与地网络拓扑** | **13**（方法）+ **06**（计算） | 域怎么分是集成决策，线多宽是 06 的计算 |
| **TOP signoff 的检查项清单** | **13**（清单）+ **07**（执行） | 查哪些项是集成决策，怎么跑是 07 的流程 |

> 一句话：**"模块内"看 04/05/06，"模块间与芯片边界"看 13，"怎么验证"看 07。**

---

## 能力清单

| 能力 | 达标表现 |
|---|---|
| 空间规划 | 能说清 die / seal ring / pad ring / core 的次序与相互约束，能算出 core 实际可用面积 |
| PAD 规划 | 知道 pad 位置由封装和测试决定，能按信号类型（电源/模拟/数字/时钟）划分 pad 区域 |
| ESD | 知道每个 I/O 都需要 ESD 通路，能判断保护器件与 pad 的距离约束来自哪里（🔶 依赖 PDK） |
| Seal Ring | 知道必须闭合，知道断口要按 PDK 规定处理，不擅自开 |
| 封装接口 | 能读懂封装 pinout 与 bond 图，知道 bond pad 尺寸/pitch 由谁定 |
| 电源域 | 能给 TOP 划分电源与地域，说明在哪汇合、为什么 |
| Signoff | 能列出 TOP 级独有（模块级不会出现）的检查项 |

---

## 条目规划

| 编号 | 条目 | 目录 / 文件 | 状态 | 要回答的核心问题 |
|---|---|---|---|---|
| 13-01 | **芯片空间层级与边界次序** | [`01_die_boundary/space_hierarchy.md`](01_die_boundary/space_hierarchy.md) | 🟡 draft | 谁在谁里面？各层之间留多少？为什么顺序不能乱？ |
| 13-02 | PAD Placement 与 PAD Ring 规划 | `02_pad_placement/` | ⬜ todo | pad 位置由封装定还是由电路定？怎么分区？ |
| 13-03 | ESD 保护结构与版图约束 | `03_esd/` | ⬜ todo | 每个 I/O 的 ESD 通路怎么走？约束来自哪里？ |
| 13-04 | Seal Ring | `04_seal_ring/` | ⬜ todo | 为什么必须闭合？断口怎么处理？ |
| 13-05 | Scribe Lane | `05_scribe_lane/` | ⬜ todo | 多宽？能放什么、绝对不能放什么？ |
| 13-06 | Package / Bonding Interface | `06_package_bonding/` | ⬜ todo | bond pad 尺寸、pitch、线弧、BGA ball 谁说了算？ |
| 13-07 | TOP 电源域与地网络 | `07_power_domain/` | ⬜ todo | 模拟地/数字地分不分？在哪汇合？ |
| 13-08 | TOP Signoff | `08_top_signoff/` | ⬜ todo | TOP 比模块多查哪些项？ |
| 13-09 | 跨模块接口定义（pin 位置/层/宽度/屏蔽） | `07_power_domain/` | ⬜ todo | 模块间接口怎么定死，避免反复改 |

> ⚠️ **本模块只给框架与判据，不给数值。** pad 尺寸、pitch、seal ring 宽度、scribe lane 宽度、ESD 规则**全部依赖 PDK 与封装**，本库不记录具体值——记录了必然被误用到别的工艺上。

---

## 核心认知（通用原理，不依赖具体 PDK）

1. **空间是分层消耗的，不是一次分配的。**
   die 尺寸 − seal ring − pad ring = core 可用面积。这三级每级都吃掉一圈，先画 core 再补边界必然返工。

2. **PAD 位置由封装和测试决定，不由电路决定。**
   bond pad 必须对齐封装 lead frame / BGA ball，这是封装厂与测试板的约束。版图只能服从，不能"我这个信号想放这里"。

3. **ESD 是 PAD 的组成部分，不是附加装饰。**
   每个对外引脚都需要一条低阻泄放通路，且保护器件与被保护节点的**距离**直接影响钳位效果与寄生。距离约束来自 PDK 的 ESD 规则（🔶 依赖 PDK，本库不记数值）。

4. **Seal Ring 必须闭合。**
   它的作用是阻挡切割产生的微裂纹向 die 内部扩展。任何为走线开的断口都会破坏连续性，断口处理方式必须按 PDK 规定，不能自行决定。

5. **Scribe Lane 不属于芯片，绝不能放电路。**
   切割时整条道被切掉。放进去的东西不是"浪费面积"，是"必然失效"。

6. **电源域划分是噪声决策，不是布线决策。**
   分不分地、在哪汇合，决定的是衬底噪声与地弹路径。这必须在 floorplan 阶段定，布完线再改等于重做。

7. **TOP signoff ≠ 模块 signoff 的加总。**
   跨模块的间距、天线、密度、EM/IR、以及只在 TOP 才存在的结构（pad、seal ring），模块级根本查不到。

---

## 常见错误（本模块专属）

| 现象 | 原因 | 后果 |
|---|---|---|
| core 画完发现 pad 放不下 | 先画 core 后定 die / pad | 整体重排，模块全部平移 |
| 为走线在 seal ring 上开断口 | 不知道 seal ring 必须闭合 | 可靠性隐患，PDK 可能直接报错 |
| IO 器件紧贴 pad 但缺 ESD 通路 | 把 ESD 当"后面再加"的东西 | 引脚无保护，ESD 测试不过 |
| pad 按电路需要随意摆放 | 没看封装 pinout | 打线交叉、封装无法实现 |
| 模拟地/数字地在 TOP 直接大面积合并 | 以为"地都是地" | 衬底噪声耦合，模块性能劣化且难定位 |
| 模块 DRC 全过就认为可以签核 | 没跑 TOP 级验证 | TOP 独有的违规全部漏检 |
| 在 scribe lane 放 test key 却与切割道重叠 | 不知道切割道边界 | test key 被切坏或污染 die |

---

## 边界声明与待确认

本模块目前**全部条目标记为 draft/todo**，原因是：所有具体数值（pad 尺寸、pitch、seal ring 宽度、scribe lane 宽度、ESD 规则）都必须来自本项目 PDK 与封装规范，而这两份文档尚未取得。

待确认项见 [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md) §七（Q-050 ~ Q-057）：PAD pitch 与尺寸、ESD 规则来源、seal ring 是否 PDK 自带、scribe lane 宽度、封装形式与 bond 图、电源域划分规范、TOP signoff 清单、die 尺寸约束来源。

---

## 相关

- [01_Virtuoso_Operations](../01_Virtuoso_Operations/README.md)（坐标与格点）
- [04_Layout_Optimization/05_floorplan](../04_Layout_Optimization/README.md)（模块级 floorplan）
- [06_Power_And_High_Current](../06_Power_And_High_Current/README.md)（线宽 / IR / EM 计算）
- [07_Physical_Verification](../07_Physical_Verification/README.md)（验证执行）
- [ROADMAP L4](../ROADMAP.md)（TOP 集成能力验收）
