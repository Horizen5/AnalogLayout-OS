# 芯片空间层级与边界次序（Die Boundary / Seal Ring / PAD Ring / Scribe Lane）

> 状态：🟡 draft

| 项 | 内容 |
|---|---|
| 适用工具版本 | 与工具无关（概念与几何关系）；具体绘制方式 🔷 依赖工具版本 → Q-001 |
| 适用 PDK | 层级次序与 PDK 无关（通用）；各层宽度与间距 🔶 依赖 PDK → Q-050 ~ Q-053 |
| 证据来源 | 行业通用集成流程（E3）；本项目尚未做过 TOP 集成，无实测样本 |
| 证据等级 | E3（概念与次序）／ E5（具体宽度与间距，未取得 PDK 数据） |
| 验证日期 | 未验证 |
| 相关案例 | — |
| 修改记录 | 2026-11-16 · 初稿（第二轮审查新增） |

## 1. 名称

芯片空间层级（芯片边界的分层结构）

## 2. 英文名称与缩写

Die Space Hierarchy / Boundary Stack（Scribe Lane · Die Boundary · Seal Ring · Pad Ring · Core）

## 3. 定义

一颗芯片从外到内由四层边界构成，次序固定：**scribe lane（划片道）→ die boundary（芯片边界）→ seal ring（密封环）→ pad ring（焊盘环）→ core（电路区）**。每一层占用一圈面积，并承担不同的物理职责。

## 4. 工作原理

### 4.1 每一层在挡什么

| 层 | 位置 | 物理职责 | 越界后果 |
|---|---|---|---|
| **Scribe Lane** | die 与 die 之间，切割后消失 | 给切割刀留出的通道，同时容纳 process control monitor / test key | 放进去的电路必然被切掉 |
| **Die Boundary** | 切割后的实际芯片边缘 | 定义"芯片"这个物理对象的边界 | 尺寸定错 → 封装、成本、面积全部错 |
| **Seal Ring** | 紧贴 die boundary 内侧的闭合环 | 阻挡切割产生的微裂纹向内扩展，并阻断水汽/污染物沿层间界面侵入 | 断口 → 可靠性失效路径 |
| **PAD Ring** | seal ring 内侧的一圈 I/O 焊盘 | 芯片与封装之间的电学与机械接口（打线或 bump） | 位置错 → 打线交叉、封装无法实现 |
| **Core** | pad ring 以内 | 实际电路 | 面积不足 → 全盘重排 |

### 4.2 面积是逐层扣减的

core 的可用面积不是 die 面积，而是扣掉外面几圈之后的余量。简化关系（忽略局部缺口）：

```
core_width  ≈ die_width  − 2 × (seal_ring_width + pad_ring_width + 间隙)
core_height ≈ die_height − 2 × (seal_ring_width + pad_ring_width + 间隙)
```

**这个式子说明一件关键的事**：die 尺寸增加 Δ，core 边长只增加 Δ；但 seal ring 或 pad ring 每加宽 δ，core 边长减少 2δ。**边界宽度对 core 的影响是双向的**，这是很多人低估 pad ring 占地的原因。

⚠️ 上式是几何恒等式，不是工艺规则。`seal_ring_width` / `pad_ring_width` / 间隙的实际取值**全部依赖 PDK 与封装**（→ Q-050 ~ Q-053），本库不记录数值。

### 4.3 为什么次序不能反

正确的规划顺序：

```
① 定 die 尺寸（由成本、封装 form factor、pad 数量共同约束）
        ↓
② 排 pad ring（位置由封装 pinout + 测试点决定）
        ↓
③ 退 seal ring（按 PDK 规定，贴着 die 边界内侧）
        ↓
④ 剩下的才是 core 可用区 → 交给模块 floorplan
```

反过来的典型错误是：先把模块摆好、算出"我大概需要这么大"，再去套 die 和 pad。结果是 core 面积不匹配，**所有模块都要整体平移或重排**——而重排会打乱已经调好的匹配环境、走线对称性和寄生预算。

### 4.4 各层之间的从属关系

- **Scribe lane 不属于任何 die**：它属于 wafer，切割后物理消失。所以放在其中的 test key 只服务于工艺监控，不服务于功能
- **Seal ring 属于 die**：随芯片一起交付
- **Pad ring 属于 die**：是封装互连的落点
- **Core 属于 die**：功能电路

## 5. 为什么需要

不懂这个层级，会犯三类代价很高的错误：

1. **面积误算**：以为 die 尺寸就是可用面积，做到一半才发现 pad ring 吃掉了可观的一圈
2. **顺序倒置**：先画 core 再定边界，导致大规模返工
3. **职责混淆**：把 seal ring 当"装饰线"随便开断口，或把 ESD 器件塞进 pad ring 的缝里以为"反正挨着"

## 6. 适用场景

- 第一次接手 TOP 集成，需要理解 die 是怎么"由外向内"搭起来的
- 评估 die 尺寸是否够用（模块面积汇总 vs core 可用面积）
- 审阅别人的 TOP 版图，判断边界处理是否合规
- 跨 PDK 迁移时，重新确认各层宽度与间距

**不适用**：判断模块内部布局好坏（那是 04）、计算电源线宽（那是 06）、跑验证（那是 07）。

## 7. Virtuoso / Calibre 实际操作

⚠️ **本节全部待确认**——本项目尚未做过 TOP 集成，以下仅为需要确认的方向，不作为操作指引：

| 要确认的事 | 确认途径 |
|---|---|
| PDK 是否提供 seal ring / pad 的参考 cell | 查 PDK 库列表与文档（Q-052） |
| die boundary 如何定义（layer / 坐标约定） | 查 PDK 的 assembly 说明或 foundry 交付要求（Q-057） |
| pad 的 cell 名与参数（尺寸、pitch） | 查 PDK I/O 库（Q-050） |
| scribe lane 由谁添加（设计方还是 foundry） | 查流片流程文档（Q-053） |
| TOP 级层次结构如何组织（是否用 assembly view） | 查 PDK 推荐流程（Q-057） |

> 在拿到 PDK 文档之前，**不要凭"见过别人这么画"就在真实项目里落这些结构**。

## 8. 常见错误

| 现象 | 原因 | 后果 |
|---|---|---|
| core 画完发现放不下 pad | 先 core 后边界 | 整体重排，模块全部平移 |
| 用 die 面积当 core 面积做规划 | 忽略 seal ring + pad ring 的双向扣减 | 面积预算严重高估 |
| seal ring 上开断口走线 | 不知道密封环必须闭合 | 可靠性隐患，PDK 可能报错 |
| 把 test key 放进 die 内 | 混淆 scribe lane 与 die 的归属 | 占面积且无意义 |
| die 尺寸"看着够"就定 | 没算 pad 数量与 pitch | 后期加 pad 无位置 |
| pad 位置按电路喜好摆 | 没看封装 pinout | 打线交叉或无法封装 |

## 9. 排查方法

审查一个已有 TOP 版图时，按外到内逐层确认：

1. **先量 die 外框**：与封装/项目要求的尺寸是否一致
2. **看 die 边界内侧是否有一圈闭合环**：闭合性用"沿边界走一圈"的方式检查，而不是只看四角
3. **量 pad 环占宽**：与 PDK 的 pad 单元尺寸 + 间距是否吻合
4. **算 core 余量**：用 §4.2 的式子反推"理论上还剩多少"，与实际模块占用面积对比
5. **查 scribe lane 区域**：die 外一圈是否有任何图形（不该有）
6. **确认各层间距**：seal ring 到 die 边界、pad 到 seal ring 的距离是否满足 PDK

## 10. 验证方法

- **视觉分层检查**：按层关掉显示，逐层确认该层图形只出现在它该出现的区域
- **几何量测**：用标尺或坐标读数确认宽度与间距（不要目测）
- **DRC**：PDK 通常有 seal ring / pad 相关规则；但注意 **DRC 通过不等于结构正确**（纪律 D1）——规则可能只查间距，不查"是否闭合"
- **设计评审**：闭合性、所属关系这类问题，人工走查比工具更可靠

## 11. PDK 或公司流程差异

| 项 | 差异点 | 标注 |
|---|---|---|
| seal ring 宽度与到边界的距离 | 各 foundry 不同 | 🔶 依赖 PDK（Q-052） |
| pad 尺寸与 pitch | 由 I/O 库与封装共同决定 | 🔶 依赖 PDK（Q-050） |
| scribe lane 宽度 | 由 foundry 切割能力与 test key 需求决定 | 🔶 依赖 PDK（Q-053） |
| seal ring / pad 由谁添加 | 有的 PDK 给参考 cell，有的由 foundry 在 assembly 阶段加 | 🔶 依赖 PDK + 🟣 依赖公司流程（Q-057） |
| die size 决定权 | 有的项目由封装先定，有的由成本先定 | 🟣 依赖公司流程 |

## 12. 相关知识链接

- 本库：[TOP 模块说明与条目规划](../README.md)
- 本库：[CASE-001](../../cases/CASE-001_mos_instance_grid.md)（坐标与格点，TOP 级同样适用）
- 本库后续条目（待撰写）：PAD Placement（13-02）、Seal Ring（13-04）、Scribe Lane（13-05）、Package/Bonding（13-06）
- 外部：本项目 PDK 的 assembly / seal ring / I/O 库文档（⚠️ 文件名待补 → Q-050 ~ Q-057）
