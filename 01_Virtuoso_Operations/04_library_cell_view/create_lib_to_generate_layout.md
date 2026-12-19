# 从建库到导入器件：Virtuoso Layout XL 完整新手工作流

> **状态**：🟡 draft（通用 IC618 Layout XL 流程整理；具体菜单文字与工艺库名称以本机环境与 PDK 为准）
> **关联**：[IC618 官方默认快捷键实测核验表](../01_shortcuts_mouse/ic618_verified_bindkeys.md) · [常见引脚与连接概念](../../05_Routing_System/01_basic/connection_vs_naming.md)

---

## Step 1 · 创建 Library 并绑定工艺库

1. 在 CIW 主窗口点击 `Tools -> Library Manager...` 打开库管理器。
2. 点击 `File -> New -> Library...`，输入库名（避免中文和空格），点击 `OK`。
3. 弹出 **Technology File for New Library** 窗口时：
   - 选择 **`Attach to an existing technology library`**（**最常用，绑定现有 PDK 工艺库**）；
   - 点击 `OK` 后，在下拉列表中选中目标工艺库（如你的 `180nm` / `55nm` / `28nm` PDK 名称）。
   - *避坑*：不要选 `Do not need process information`，否则后续画图没有图层、没有 DRC/层颜色信息。

## Step 2 · 新建 Cell 与打开原理图

1. 在 Library Manager 中选中刚建好的库，点击 `File -> New -> Cell View...`。
2. 填写 **Cell** 名称，**View** 选 `schematic`，**Type** 为 `schematic`，点击 `OK` 自动打开原理图窗口。
3. 放完器件后，务必区分：
   - **正式端口 Pin**（原理图按 `p` / `Create -> Pin`，红色五边形）：**会自动导入到版图**；
   - **普通 Wire Label**（原理图按 `l`）：仅在原理图命名连线，**不会**自动生成版图 `I/O Pins`。
4. 完成后按 **`Check and Save`**（图标或 `Shift+X`，纯保存 `Shift+S`），确保无未连接/悬空报错。

## Step 3 · 从原理图启动 Layout XL 并新建版图视图

1. 在原理图窗口顶部菜单点击：**`Launch -> Layout XL`**。
2. 弹窗选择：
   - **Layout**：`Create New`
   - **Configuration**：按需保留默认或新建 `physConfig`
3. 在弹出的 `New File` 框中确认 `Library` / `Cell` 与原理图一致，`View` 为 `layout`，点击 `OK` 进入版图编辑窗口。

## Step 4 · 一键导入器件（Generate All From Source）

1. 在 Layout XL 窗口中，点击顶部菜单：
   - **`Connectivity -> Generate -> All From Source...`**（常用工具栏也会有带红色对勾/方块的对应图标；亦可确认 `physConfig` 同步）。
2. 在弹出的 **`Generate Layout`** 窗口中检查 `Generate` 标签页：
   - 勾选 **`Instances`**
   - 勾选 **`I/O Pins`**
   - 视需要勾选 **`PR Boundary`**（不勾时 Pin 会散落在原点/边缘，导入后按 **`f`** 缩放全图即可看到）
   - 建议勾选 **`Extract Connectivity after Generation`**，生成后直接带出电气飞线（flight lines），拉器件时一眼看清连接关系。

## Step 5 · 自动生成 Pin 与 Label 设置（不是 `.txt`！）

> **常见误区**：导入的 Pin **不是 `.txt` 文件**。它由两部分组成：**金属 `pin` purpose 上的矩形 Pin 图形（含 Terminal 电气属性）** + **旁边显示名字的 `Label`（text 文字对象）**。

点开 `Generate Layout` 窗口第 2 个标签页 **`I/O Pins`**：

1. **Pin 图层**：选择 **`M1`（`pin` purpose）**（实际走线层也可按顶层接口规划选 `M2`/`M3`）。
2. **必须勾选 `Create Label`**（不勾的话只会生成极小的无字金属方块，黑底上几乎找不到！）。
3. **Label 字体**：选择 **`roman`**（罗马体，笔画清晰、缩放不发糊，工程最常用）。
4. **Label 字高（Height）按工艺节点经验参考**：

| 工艺节点 | 推荐 Label Height 参考（µm） | 备注 |
|---|---|---|
| **180 nm** | `0.4 ~ 0.5`（大模块可用 `0.5 ~ 1.0`） | 金属线宽较大，`0.5` 清晰不遮挡 |
| **55 / 65 nm** | `0.15 ~ 0.3` | 兼顾可读性与间距 |
| **28 / 22 nm** | `0.05 ~ 0.12` | 更小尺寸，避免跨线盖住相邻 Pin |

5. **看不见 Pin 的排查清单**：
   - 按 **`f`**（`hiZoomAbsoluteScale`）缩放到全图看四周边缘；
   - 在左侧 **Palette / LSW 图层面板** 确认 `M1 pin` 与 `label` / `text` 层的 **`V`（Visible）** 都已开启；
   - 回原理图确认该网络是不是放成了正式 **`Pin`**（而不是普通 Wire Label，比如常见的 `VDD`/`GND` 若没放 Pin 就不会自动导过来）。

## Step 6 · 控制导入器件「打散」还是「不打散」

| 想要的效果 | 设置方式 | 原理说明 |
|---|---|---|
| **并联管拆成独立单个器件摆开（推荐做 ABBA 匹配）** | 1. **`Chain` 不勾选**<br>2. 原理图使用 **`m = N, fingers = 1`**（而非 `fingers = N, m = 1`）<br>3. `Minimum Separation` 调大到 `2 ~ 5` µm | `m = N` 会生成 `N` 个独立 instance，不勾 `Chain` 就不会合并串联，方便自由拖摆对称阵列 |
| **希望源漏自动合并成一条链（省面积）** | 勾选 **`Chain`** | 适合不拆摆、追求紧凑连片的普通开关/逻辑管 |
| **导入后想手动拆开 / 合并** | 选中子模块执行 **`Edit -> Hierarchy -> Flatten`**（勾选 `Preserve Pins`）；普通 PCell 切忌随意 Flatten | **Flatten PCell 会丢失 CDF 参数与 LVS/XL 联动关系**，务必谨慎 |

## Step 7 · 导入后常用快捷操作速查（IC618 官方默认）

| 快捷键 | 功能 | 官方函数（`leBindKeys.il`） |
|---|---|---|
| `f` | 全图适应视图（找散落的 Pin/器件） | `hiZoomAbsoluteScale(hiGetCurrentWindow() 0.9)` |
| `m` / `s` / `c` | 移动 / 拉伸 / 复制 | `leHiMove()` / `leHiStretch()` / `leHiCopy()` |
| `a` | 快速对齐 | `leHiQuickAlign()` |
| `q` | 查看/修改器件属性（检查 `m` / `fingers` / `w` / `l`） | `leHiEditProp()` |
| `o` | 创建 Via / 孔阵 | `leHiCreateVia()` |
| `p` | 交互式走线 | `_weHiInteractiveRouting()` |
| `Ctrl+P` | 手动补放 Pin（比如补 `VDD`/`GND`） | `leHiCreatePin()` |
| `Ctrl+Y` | 叠层穿透轮选 | `geCycleSelectNext()` |
| `Shift+S` | 版图搜索（原理图里是保存） | `leHiSearch()` |
| `k` / `Shift+K` | 拉标尺 / 清标尺 | `leHiCreateMeasurement()` / `leHiClearMeasurement()` |
| `e` | 显示选项（如开关 Pin Name、Dimming） | `leHiEditDisplayOptions()` |

## Step 8 · 典型差分/比较器核心级布局提醒

以常见的五管差分输入 + 交叉耦合负载比较器为例：
1. **差分输入对（如 `m=2, fingers=1`）**：不勾 `Chain` 拆出 4 个独立单指管，对称摆放（`ABBA` / `2×2`），栅极输入走线对称等长。
2. **交叉耦合负载对（交叉连线正反馈，而非普通电流镜）**：必须紧凑镜像对称摆放，两条交叉互连走线尽量等长低寄生。
3. **尾电流管（如 `fingers=2, m=1`）**：居中放在差分对下方，源极就近打足够多且对称的 GND 孔。
4. **检查电源标签**：若原理图中 `VDD`、`GND` 仅写了 Wire Label，导入版图后需按 **`Ctrl+P`** 补上正式 Pin 或在顶层统一接线。
