# GLOSSARY · 中英文术语表

> 用途：统一全库用词，避免同一概念多种写法；同时供 AI 检索时做同义词扩展。
> 规则：**英文术语 + 中文惯用译名 + 一句话解释 + 易混淆项**。译名以业界习惯为准，不强行直译。

---

## A. 工具与平台

| 英文 | 缩写 | 中文 | 说明 |
|---|---|---|---|
| Virtuoso Layout Suite | VLS | Virtuoso 版图套件 | Cadence 版图编辑环境总称，分 L / XL / GXL 等级 |
| Layout L | — | 基础版图编辑器 | 无原理图联动，纯几何编辑 |
| Layout XL | — | 扩展版图编辑器 | 与原理图连通性联动（connectivity-driven），本项目主用 |
| Layout GXL | — | 高级版图编辑器 | 面向大规模 / 约束驱动 |
| Virtuoso Floorplanner | VFP | 版图规划器 | 独立产品，提供 pin 规划、飞 pin、P&R boundary 等 |
| Design Framework II | DFII | 设计框架 | Virtuoso 底层数据框架，DBU 等概念来自此 |
| Command Interpreter Window | CIW | 命令解释窗口 | 启动后的主窗口，SKILL 命令在此输入 |
| Library Manager | — | 库管理器 | 管理 library/cell/view 的图形入口 |
| Analog Design Environment | ADE | 模拟设计环境 | 仿真设置与结果查看 |
| Calibre | — | Calibre 验证工具 | Siemens EDA（原 Mentor）物理验证套件 |
| RVE | — | 结果查看环境 | Calibre 的结果浏览器，定位 DRC/LVS 错误 |
| Calibre Interactive | — | Calibre 交互界面 | 从 Virtuoso 内启动 Calibre 的接口 |

---

## B. 数据与库结构

| 英文 | 缩写 | 中文 | 说明 |
|---|---|---|---|
| Library | lib | 库 | 一组 cell 的集合，通常对应一个项目或 PDK |
| Cell | — | 单元 | 一个电路/版图单元，如 `Inv`、`OTA` |
| View | — | 视图 | cell 的一种表示，如 `layout`、`schematic`、`symbol`、`extracted` |
| Cellview | — | 单元视图 | Cell + View 的组合，是实际文件单位 |
| Master | — | 主单元 | 被实例引用的原始 cellview |
| Instance | inst | 实例 | 对 master 的引用，**自身只有原点，几何在 master 内** |
| Hierarchical / Flat | — | 层次化 / 打平 | 保留调用关系 vs 展开为几何 |
| `.cdslck` | — | 数据锁文件 | 编辑时生成的锁，异常退出会残留 |
| `cds.lib` | — | 库定义文件 | 声明逻辑库名 → 物理路径的映射 |
| `lib.defs` | — | 库定义（旧式） | 早期版本的等价物 |
| GDSII / OASIS | GDS | 版图交换格式 | 交付给 foundry 的最终数据 |

---

## C. 坐标与格点（本项目高频混淆区）

| 英文 | 缩写 | 中文 | 说明 |
|---|---|---|---|
| Database Unit | DBU | 数据库单位 | Virtuoso 内部整数坐标的最小单位，由 techfile 定义；常见为 1nm，**待以本项目 PDK 确认** |
| User Unit | — | 用户单位 | 界面上显示的 μm |
| Snap Grid | — | 捕捉格点 | 编辑器交互时的吸附间距，**影响手感，不等于工艺要求** |
| Manufacturing Grid | MFG | 制造格点 | 工艺能分辨的最小位置精度，由 foundry 规定，**DRC 可能单独检查** |
| Editing Grid / Display Grid | — | 编辑/显示网格 | 仅用于显示与操作辅助 |
| Origin | — | 原点 | 实例的放置参考点，`inst~>xy` 返回此点 |
| Bounding Box | bBox | 包围盒 | 对象外接矩形，`inst~>bBox` 含 master 几何 |
| Off-Grid | — | 偏离格点 | 坐标或边长不是格点整数倍 |
| Transform | — | 变换 | 旋转 + 镜像 + 平移的组合 |
| R0 / R90 / R180 / R270 | — | 旋转 | 绕原点旋转 |
| MX / MY | — | 镜像 | 沿 X / Y 轴镜像（注意与旋转组合顺序） |

---

## D. 器件与版图结构

| 英文 | 缩写 | 中文 | 说明 |
|---|---|---|---|
| Parameterized Cell | PCell | 参数化单元 | 由 SKILL 按参数实时生成几何的器件 |
| Component Description Format | CDF | 器件描述格式 | 定义 PCell 的参数字段、默认值、回调 |
| Finger | nf | 指 | MOS 拆分的栅条数量 |
| Multiplier | m | 并联倍数 | 整体并联个数，与 finger 共同决定总 W |
| Dummy | — | 虚拟器件 | 不参与电路功能，用于保证环境一致性 |
| Guard Ring | — | 保护环 | 环绕器件的衬底/阱接触环，收集载流子、隔离噪声 |
| Well Tap | — | 阱接触 | 给阱提供电位的接触，防止闩锁 |
| Deep N-Well | DNW | 深 N 阱 | 形成隔离岛，阻断衬底噪声耦合 |
| Active / Diffusion | AA / OD | 有源区 | 形成源漏的区域；**同一块连续硅 = 一个电学节点** |
| Shallow Trench Isolation | STI | 浅槽隔离 | 挖槽把有源区切成互相绝缘的岛；**只切硅，不切阱** |
| Segment | seg | 段 | 电阻体在版图上折成的段数（几何参数） |
| Connection | — | 段间连接 | 电阻各段之间串/并的连接方式（拓扑参数），与实例级 `m` 不同 |
| Poly | PO | 多晶硅 | 栅极材料 |
| Contact | CO | 接触孔 | 有源区/多晶到金属层的连接 |
| Via | — | 通孔 | 金属层之间的连接 |
| Interdigitation | — | 交叉指状 | 器件按 A-B-A-B 交替排布 |
| Common Centroid | — | 共质心 | 匹配器件围绕同一几何中心对称分布 |
| Abutment | — | 邻接 / 共用 | 相邻器件共用源或漏 |
| P&R Boundary | — | 布局布线边界 | 限定自动布线 / 飞 pin 的作用范围 |
| Substrate / Bulk | p-sub | 衬底 / 硅本体 | 整片硅本体；单阱工艺里 **全片一个连续节点**，通常接最低电位。**不是局部岛**，与 Nwell 的"合并"是不同层级（见 CASE-003 §3） |
| Body / Bulk Terminal | B | 体端 / 第 4 端 | MOS 沟道下方那块硅的电气端子：NMOS→p-sub/Pwell，PMOS→Nwell |
| Body Tie / Substrate Contact | — | 体连接 / 衬底接触 | 把 body/衬底经重掺杂区 + contact 接到金属的低阻通路；决定 body 属于哪个 net。**有 tap ≠ 接对 net** |
| Floating Node / Floating Body | — | 悬空节点 / 悬空体 | body/阱/衬底无低阻直流路径到确定电位 → 电位不定、体效应、结正偏、闩锁风险；判据用提取网表而非目视 |
| Triple Well / Deep N-Well | DNW | 三阱 / 深 N 阱 | 提供隔离岛，使局部 p 阱可与全局 p-sub 分开偏置（是否可用 🔶 依赖 PDK → Q-073） |

---

## E. 寄生与电气

| 英文 | 缩写 | 中文 | 说明 |
|---|---|---|---|
| Parasitic Extraction | PEX | 寄生提取 | 从版图提取 R/C 生成后仿网表 |
| IR Drop | — | 电压降 | 电流流过电阻导致的电位下降 |
| Electromigration | EM | 电迁移 | 大电流密度导致金属原子迁移，长期开路/短路 |
| Current Density | — | 电流密度 | 单位截面积电流，EM 规则的核心量 |
| Current Crowding | — | 电流拥挤 | 拐角、接触孔处电流分布不均 |
| Latch-up | — | 闩锁 | CMOS 寄生可控硅被触发导致大电流 |
| Substrate Coupling | — | 衬底耦合 | 噪声经衬底传播 |
| Antenna Effect | — | 天线效应 | 长金属在等离子刻蚀中积累电荷击穿栅氧 |
| Density | — | 密度 | 某层图形占面积比，过低/过高都会引发问题 |
| CMP | — | 化学机械抛光 | 平坦化工艺，受金属密度影响 |

---

## F. 验证

| 英文 | 缩写 | 中文 | 说明 |
|---|---|---|---|
| Design Rule Check | DRC | 设计规则检查 | 检查几何是否满足工艺规则 |
| Layout Versus Schematic | LVS | 版图与原理图一致性 | 比对网表，确认连接与器件参数一致 |
| Electrical Rule Check | ERC | 电气规则检查 | 悬空节点、电源短路等 |
| Rule Deck | — | 规则文件 | foundry 提供的规则集合（通常为 SVRF 等格式） |
| Runset | — | 运行配置 | 指定 rule deck + 选项 + 输入数据的配置文件 |
| Device Filtering | — | 器件过滤 | LVS 中对特定器件忽略/合并的处理，**可能掩盖真实错误** |
| Netlist | — | 网表 | 电路连接描述 |
| Signoff | — | 签核 | 交付前的最终确认 |
| Waiver | — | 豁免 | 对已知可接受违规的正式放行记录 |
| LVS Rule File | — | LVS 规则文件 | 定义器件识别、层映射、连接提取与比对规则；**是规则，不是网表**（见 07-11） |
| Source Netlist | — | 原理图 / source 网表 | 从 schematic 导出，代表设计意图（SPICE / CDL 等） |
| Extracted Netlist | — | 版图提取网表 | 从版图几何按 LVS 规则识别出来，代表实际画出的电路；LVS 比对的是这两份网表 |
| Property Mismatch | — | 器件属性不匹配 | 提取属性（W/L、R、C、area/perimeter 等）与 source 不一致 |
| Parameter Mismatch | — | 参数不匹配 | 更广义的模型 / 参数差异；**与 Property 的分界随工具与 rule file 而异**（Q-063） |
| Density Fill | — | 密度填充 | 为 CMP 密度插入的图形；会改变寄生，填完必须回归 DRC/LVS/PEX |
| Soft Connect / Soft Check | — | 软连接 / 软检查 | LVS 对阱、衬底等**高阻层**上连接的一种建模：两个 net 经高阻层相通，非低阻金属连接；是否算错误取决于规则与电位关系（见 04-15） |
| SCONNECT | — | 软连接定义 | Calibre/SVRF 中定义软连接的命令；连接信息**单向**从上层传到下层，使不同 net 共享高阻阱/衬底时不互相污染（E4） |
| Stamping Conflict | — | 打标冲突 | 多个 net 想给同一块高阻阱/衬底赋不同 net 名，工具无法确定归属而报错（E4） |
| PSUB2 / SUBD | — | 衬底标识层 | foundry 定义的 **mark layer**：让 LVS 把包围区当成独立衬底节点、不再报 soft connect；**不是物理结构，不真的切断硅片**（E4，本项目命名待确认 → Q-080） |
| Mark Net | — | 标记网络 / 高亮网络 | 版图里"点一下某层图形，高亮所有相连图形"的**查看工具**；基于 shape 传播，**不依赖数据库已有 connectivity**（E3，见 01-13） |
| Via Layers (used by Mark Net) | — | 过孔追踪层 | Mark Net 选项表里逐条声明"哪两层允许经哪种孔（via/contact）跨层传播"；**从 techfile 播种**、带 Enable 勾选；缺规则则高亮跨不过去（见 01-13） |
| Net Highlight | — | 网络高亮 | 把某 net 的图形染色显示；只是**查看状态**，既非电气连接判据也非物理几何（见 01-13 / 05-12） |

---

## G. 操作术语（效率相关）

| 英文 | 缩写 | 中文 | 说明 |
|---|---|---|---|
| Chop | — | 裁切 / 切断 | 把一条 path/polygon 切成两段或多段；有 wire mode 与 line mode |
| Line mode | — | 直线模式 | Chop 的批量模式：画一条线穿过多个对象，一次全切 |
| Wire mode | — | 单线模式 | Chop 的单对象模式，一次只切一根 |
| Stretch | — | 拉伸 | 拖动选中边/点，改变几何；与 Move 不同 |
| Partial Select | — | 部分选择 | 框选只覆盖对象一部分即可选中（F4 切换） |
| Select By Layer | — | 按层选择 | 一次选中某层的全部对象 |
| (De)Select Under Cursor | — | 光标下选择 | 右键菜单，列出叠在同一位置的所有对象供挑选 |
| Bindkey | — | 键位绑定 | 通过 `hiSetBindKey` 等定义，可被 `.cdsinit` 覆盖 |
| Flight Line | — | 飞行线 / 飞线 | pin 与端子"逻辑同 net、物理未连"的可视指示；**由 connectivity 驱动，不是几何**；仅 XL/GXL 可见 |
| Pin Figure | — | pin 图元 | pin 的实际几何（某 layer/purpose 上的 shape + label）；Pin Placement 摆的是图元，不是 net |
| Net Tracer | — | 网络追踪 | 高亮一条 net 上所有连接对象 |
| XL Probe | — | 跨视图探针 | 原理图与版图互相高亮对应节点 |

---

## H. TOP 集成与封装（13 模块）

| 英文 | 缩写 | 中文 | 说明 |
|---|---|---|---|
| Die Boundary | — | 芯片边界 | 切割后芯片的物理边缘；TOP 面积规划的起点 |
| Scribe Lane / Scribe Line | — | 划片道 | die 之间的切割通道，切割后消失，**不属于任何 die**，不得放功能电路 |
| Seal Ring | — | 密封环 | 紧贴 die 边界内侧的闭合环，阻挡切割微裂纹与湿气侵入；**必须闭合**，断口处理依 PDK |
| PAD | — | 焊盘 | 芯片与封装的电学 / 机械接口落点；位置由封装 pinout 决定 |
| PAD Ring | — | 焊盘环 | 沿 die 周边布置的一圈 PAD |
| Bond Pad | — | 打线焊盘 | 供 wire bonding 使用的 PAD |
| Wire Bonding | WB | 引线键合 | 用金属线把 die 焊盘连到封装引脚 |
| Bond Wire / Wire Arc | — | 键合线 / 线弧 | 连接 die 与封装的金属细线及其拱形路径 |
| Flip Chip / Bump | — | 倒装 / 凸点 | 面阵互连方式，替代周边打线 |
| ESD | — | 静电放电 | 静电荷经引脚泄放造成的器件损伤；每个对外 I/O 都需要保护通路 |
| ESD Device | — | ESD 保护器件 | 提供低阻泄放路径的器件，类型与规则依 PDK |
| Power Domain | — | 电源域 | 一组共享同一电源 / 地网络的电路 |
| Ground Bounce | — | 地弹 | 大电流瞬变在地阻抗上产生的电位波动 |
| Test Key / PCM | — | 测试键 / 工艺监控结构 | 放在 scribe lane 中用于工艺监控，不参与功能 |
| Lead Frame | — | 引线框架 | 封装内部引脚框架 |
| Bond Diagram | — | 键合图 | 描述 die 焊盘与封装引脚连接关系的图 |

---

## I. 常见混淆对（重点）

| 容易混 | 区别 |
|---|---|
| Snap Grid vs Manufacturing Grid | 前者是编辑手感，后者是工艺能力；**两者值可以不同** |
| Instance Origin vs 几何坐标 | 原点可不在格点上，而内部几何仍在格点上；反之亦然 |
| DRC 通过 vs 合规 | DRC 只检查 rule deck 里写了的规则；格点、密度等可能另跑 |
| Move vs Stretch | Move 整体平移；Stretch 只动选中边/点，会改变几何 |
| LVS 通过 vs 功能正确 | LVS 只保证连接与参数一致，不保证匹配、寄生、对称 |
| **W/L 相同 vs 电学等效** | W/L 只覆盖沟道尺寸；寄生电容、栅电阻、应力/邻近效应、匹配关系都会改变行为。**LVS 干净 ≠ 电学等价** |
| Finger vs Multiplier | 前者拆栅、共源漏；后者整体并联，版图排布不同 |
| MX vs R180 | 单轴镜像 ≠ 旋转 180°，组合后结果不同 |
| **Seal Ring vs Guard Ring** | Seal ring 在 die 边界，防切割微裂纹与湿气；guard ring 在器件周围，收载流子、做噪声隔离。作用与位置都不同 |
| **PAD vs PIN** | PAD 是物理焊盘（封装接口，真实金属）；PIN 是电路端口（连接性概念，LVS 用） |
| **Scribe Lane vs Die 内部** | 前者切割后消失、不属于任何 die；后者才是可交付的芯片区域 |
| **TOP DRC 通过 vs 可签核** | TOP 级检查项（跨模块间距、天线、密度、seal ring 结构）不在模块级 deck 里，模块全过不代表 TOP 可签 |
| **有源区隔离 vs 阱隔离** | 有源区靠 **STI + 间距** 断开；阱**不靠 STI**，靠阱间距或深 N 阱。把"硅能隔开"套到"阱也能隔开"，是隔离类错误的头号来源 |
| **Layer Display vs Layer Mapping vs Technology Definition** | 显示=看不看得见（不改数据）；映射=导出时的层号对照（改错=流片错层）；定义=techfile（改错=全库基线变化）。只有后两者影响流片 |
| **电阻 Segment（串）vs 实例 m（并）** | Segment 折叠段数，是否改阻值取决于 PCell 语义；`m` 是实例级并联，阻值直接按 1/m 变化。两者不能互相替代 |
| **引脚摆放 vs 建立连接** | Pin Placement 只把已有 pin 图元摆到位置；flight line 消失才算电气连通。摆放成功 ≠ 连上 |
| **DRC Runset vs Rule Deck** | 前者是一次运行的配置（指向 deck + 输入/开关），后者是 foundry 的规则集合本身（见 07-11） |
| **原理图网表 vs 版图提取网表** | 前者是设计意图，后者是从几何识别出的实际结果；LVS 比对的是这两者，不判断谁对 |
| **`.sp` 文件 vs LVS 规则文件** | 前者通常是网表（数据），后者是规则文本；**扩展名不是判据，看内容** |
| **Device Filtering vs 普通器件筛选** | 前者只在 LVS 比对时排除对象（不改数据），后者真的增删设计器件；前者可能制造假通过 |
| **Ignore / Filter / Reduce / Remove** | 四个词概念不同，且**是否标准关键字、语义与默认值随工具 / PDK 而变**，不得跨工具套用（Q-063，见 07-11） |
| **图形相邻 vs 电气连接** | 相邻 ≠ 相接；同一图层 ≠ 同一 net（见 05-12、04-13） |
| **显示颜色变化 vs 真实图层变化** | 颜色 / 可见性是显示状态，不改数据库里的 layer/purpose（见 01-12） |
| **高亮点不亮 vs 电气连接通断** | Via Layers 只控制高亮能否跨层，不改数据库；M4 点不亮可能是缺高亮规则，**不能**据此断言电气断开；判据是 LVS / 提取网表（见 01-13） |
| **Via Layers 加孔规则 vs 版图真的打孔** | 选项表里加 `(M3)(V3)(M4)` 只是给查看工具发"跨层通行证"；版图无 V3 几何则物理仍不通（见 01-13 §4.4） |
| **Label / 文字名 vs 实际 net 归属** | 文字写 `VSS` 不代表该图形连到 VSS；net 归属由几何 + connectivity 决定，以提取网表为准（见 05-12、CASE-003） |
| **p-sub 全局节点 vs Nwell 局部岛** | p-sub 全片连续、天然共用；Nwell 是局部岛，才有"要不要合并"。把阱的合并判据套到衬底是层级错误（CASE-003 §3） |
| **衬底/阱悬空 vs body 端子未接** | 整片浮空、单个阱浮空、单个器件 body 未连是三种失效，排查方向不同（04-12 §4.1、CASE-003 §4.2） |
| **物理隔离 vs 验证层声明** | DNW/三阱靠反偏结**真的切断**衬底；SUBD/PSUB2 只是让 LVS 把区域当独立节点，**硅片仍连续**。LVS 过 ≠ 物理安全（见 04-15） |
| **DNW 环 vs SUBD 标层** | 前者改物理、需 DNW 器件与反偏电位；后者改规则判断、用于电位恒等的域。有真实电位差时 SUBD 不能替代 DNW（04-15 §4.5） |
