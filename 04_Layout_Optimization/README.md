# 04 · Layout 布局优化

> **解决的问题**：从"把管子摆下"到"知道为什么这样摆"。
> 模拟版图的核心竞争力不在画得快，而在**布局决策**：匹配、隔离、寄生、面积四者的权衡。

---

## 模块目标

- 能独立完成电流镜、差分对的匹配版图，并说清每个几何决定的理由
- 能做模块级 floorplan，规划信号流、电源走向、隔离边界
- 建立"寄生意识"：画的时候就知道哪里会出问题

## 能力清单

| 能力 | 达标表现 |
|---|---|
| 器件版图 | MOS/电阻/电容/BJT 的正确结构，finger/m 换算无误 |
| 匹配 | 共质心、叉指、dummy 能按需组合，说明抵消的是哪一阶梯度 |
| 差分对 | 走线对称（长度/层/过孔数），后仿不失配恶化 |
| 电流镜 | 源漏共用与匹配的权衡有明确取舍 |
| 隔离 | guard ring / well tap / DNW 用法正确，不破坏匹配环境 |
| 寄生 | 敏感节点走线短、层选择合理 |
| 布局 | 能出 floorplan 草图并解释 |

## 核心知识骨架

```
04 Layout Optimization
├── 器件层：单个器件怎么画才合法且高效
│   ├── MOS：源漏共用、AABB、叉指、W/L/nf/m 换算
│   ├── 电阻/电容：匹配结构、单位器件拼装
│   └── dummy：环境一致性的工具，不是装饰
├── 匹配层：多个器件怎么摆才一致
│   ├── 系统失配 ← 梯度（掺杂、氧化层、应力、温度）
│   │   └── 对策：共质心、交叉指、同取向、同环境
│   └── 随机失配 ← 面积
│       └── 对策：加大面积（与系统失配对策相反，要权衡）
├── 隔离层：怎么不互相干扰
│   ├── guard ring（收集载流子）
│   ├── well tap（防闩锁）
│   └── DNW（阻断衬底耦合）
└── 布局层：模块怎么排
    ├── 信号流：输入→输出单向
    ├── 电源：走向短、宽、少跨区
    └── 边界：与数字/功率区的隔离带
```

## 关键权衡（本模块的灵魂）

| 权衡 | 一端 | 另一端 | 决策依据 |
|---|---|---|---|
| 面积 vs 匹配 | 加大面积降随机失配 | 面积成本、寄生增大 | 失配预算 |
| 匹配 vs 寄生 | 器件靠近降梯度 | 走线拥挤、耦合增加 | 敏感节点优先级 |
| dummy vs 面积 | 环境一致 | 面积与寄生 | 关键匹配对才加 |
| 共用源漏 vs 对称 | 省面积降寄生 | 可能破坏对称 | 是否在匹配对中 |

## 子目录说明

| 目录 | 放什么 |
|---|---|
| `01_devices` | MOS/BJT/R/C 版图、finger/multiplier/dummy |
| `02_matching` | 共质心、叉指、差分对、电流镜 |
| `03_isolation` | guard ring、well tap、DNW、噪声分区 |
| `04_parasitics` | 寄生来源、控制手段、后仿对应 |
| `05_floorplan` | 模块布局、TOP floorplan |

## 已建条目

完整清单见 [INDEX.md](../INDEX.md#04_layout_optimization--布局优化)。已建：

- 🟢 [共质心（Common Centroid）与交叉指状排布（Interdigitation）](02_matching/common_centroid_and_interdigitation.md)
- 🟢 [差分对与电流镜匹配版图实战](02_matching/differential_pair_and_current_mirror.md)
- 🟢 [Fluid Guard Ring（FGR）官方 FAQ 与避坑指南](03_isolation/fluid_guard_ring_faq.md)
- 🟡 [电阻 Segment 与 Connection：串并联等效与 dummy 接法](01_devices/resistor_segment_connection.md)
- 🟡 [MOS 电容的 Nwell 电位隔离](03_isolation/nwell_potential_isolation.md)
- 🟡 [不同电位的 DIFF：DIFF/OD/Active、Implant、Well、STI 的概念分界](03_isolation/diffusion_potential_isolation.md)
- 🟡 [衬底隔离的两种层次与 LVS 软连接（DNW 环 / SUBD·PSUB2 / Soft Connect）](03_isolation/substrate_isolation_soft_connect.md)

> 后两篇要成对读：**有源区靠 STI 分隔，阱不靠 STI**。把两者的判据混用，是隔离类错误的头号来源。

## 术语对照（本模块覆盖范围）

> 下表只做**归属与状态映射**，术语定义统一维护在 [GLOSSARY.md](../GLOSSARY.md)，**不在本文件重复维护定义**（避免同一知识点多处各写一份）。

| 类别 | 术语 | 归属子目录 / 条目 | 状态 |
|---|---|---|---|
| 匹配 | MOS Matching、Common Centroid、Interdigitation、Dummy MOS、Differential Pair、Symmetry | `02_matching`（04-04 ~ 04-06） | ⬜ todo |
| 器件结构 | Multi-Finger、Device Orientation、源漏共用（abutment） | `01_devices`（04-01 / 04-03） | ⬜ todo |
| 隔离 | Well Isolation、Guard Ring、Substrate Contact / Well Tap、DNW、Soft Connect、PSUB2/SUBD | `03_isolation`（04-08 待撰写；**04-12 / 04-13 / 04-15 已建**） | 🟡 部分已建 |
| 寄生 | Parasitic Capacitance、Parasitic Resistance | `04_parasitics`（04-10） | ⬜ todo |
| 布局 | Floorplan、信号流、电源走向、噪声分区 | `05_floorplan`（04-11 / 04-09） | ⬜ todo |

> `04-12` / `04-13` 已写清"不同电位 DIFF ≠ 不同电位 Nwell""阱隔离靠阱间距而非 STI"；`04-14` 已写清电阻 Segment/Connection 与 dummy 接法的三层区分。匹配类条目仍是本模块最大缺口，与 [ROADMAP 当前位置](../ROADMAP.md#当前所处位置)「L1→L2 过渡、补齐 04 匹配」一致。

## 与其他模块的边界

- 布线细节（等长、层切换、via）→ 05
- 大电流线宽/EM → 06
- 后仿与 PEX 操作 → 07；本模块只讲"怎么少产生寄生"

## 待确认

| 问题 | 编号 |
|---|---|
| PDK 的匹配相关规则（如最小 dummy 要求） | Q-004 |
| 1nm 级几何差异对匹配的实际影响 | Q-026 |
| 衬底 / body 电位、悬空与共用（CASE-003 现场观察） | Q-069 ~ Q-078 |
| SUBD/PSUB2 在本 PDK 的层名与规则、两节点电位差、软连接是否有害（CASE-003 派生） | Q-079 ~ Q-084 |

## 本模块最容易踩的坑

1. 管子摆成共质心了，走线一长一短——对称性在最后一层金属被破坏
2. dummy 加在匹配对之间而不是外围，反而制造了不对称环境
3. guard ring 打断匹配对的连续环境
4. 为了省面积共用源漏，忘了这会改变两侧的寄生与热分布
5. 只算随机失配，忽略梯度——面积加大也救不了系统性偏移
