# 01-03b · Chop 裁剪命令：Rectangle / Line / Polygon 模式与陷阱

| 元信息 | 内容 |
|---|---|
| 条目编号 | 01-03b |
| 证据等级 | `E3`（《Virtuoso Layout Suite L User Guide》IC6.1.8, pp.451–454；《Virtuoso Layout Suite SKILL Reference》IC6.1.8, pp.128–129, 347） |
| 适用版本 | Cadence Virtuoso IC6.1.8 |
| 状态 | 🟢 verified（正式关闭 `Q-040`，推进 `T-001`） |
| 关联条目 | [T-001 多个对象一起选、一起切](../../12_Learning_Backlog/items/T-001_batch_select_and_chop.md) |
| 更新日期 | 2026-12-30 |

## 1. 一句话结论

**IC6.1.8 原生支持 Chop 的 `line` 模式**，可以一次切开多根选中的平行金属线；但它**不支持切 Pin**，**不能对 Instance/Via 做局部任意形状裁剪**，且会**抹除 ROD 对象的对齐与父子属性**。

## 2. 一次切开多根线的官方步骤（User Guide p.452）

1. 先按 `Edit → Basic → Chop` 或快捷键 **`Shift+C`**（`leHiChop()`）。
2. 按 **`F3`** 打开 Chop Options 表单（若被自定义 `bk.il` 覆写 `F3`，请先修正）。
3. 将 `Chop Shape` 设为 **`line`**（还有 `rectangle` 和 `polygon` 两种模式）。
4. 选定合适的 **`Snap Mode`**（例如横切/竖切用正交 `orthogonal` / `horizontal` / `vertical`）。
5. **选中一个或多个目标对象**（可框选多根平行线）。
6. 在版图上点画出切割线穿过这些对象——一次即可全部切开。

> 如想在 `rectangle` / `polygon` 模式下**只分割不删除**中间区域，取消勾选表单里的 **`Remove chop`** 选项（p.452）。

## 3. 三种 Chop 模式与对象支持边界

| 对象类型 | 行为 / 限制 | 来源 |
|---|---|---|
| 普通非 ROD 图形 | 切开后每一段**保留原 net 名称** | L User Guide p.451 |
| Path | 用 `line`/`polygon` + `anyAngle`/`diagonal` 切时会**自动转为 Polygon** | L User Guide p.453 |
| **Pins** | **不支持 Chop！** 必须改用 `Reshape`（`Shift+R`）或 `Stretch`（`s`） | SKILL Ref p.347 |
| **Via** | 仅支持 `rectangle` 模式下切分（`Remove chop` 勾选时拆成两个独立 via）；不支持局部任意形状裁剪 | L User Guide pp.451, 454 |
| **Instance** | 不支持局部裁剪 | L User Guide p.451 |
| **ROD 对象 / MPP** | 被 chop 后**丢失 ROD 属性**，所有挂在该对象上的对齐关系（alignments）被删除；切 multipart rectangle 主矩形会导致所有子矩形被删 | L User Guide p.451 |
| **P&R / Area / Cluster Boundary** | 仅允许正交切割；若把 P&R Boundary 切成两块以上会直接拒绝执行并报 Warning | L User Guide p.452 |
| **PCell 层次内图形** | 不能直接 chop，应使用 `Yank`（`y`） | L User Guide p.452 |

## 4. 对应的 SKILL API（SKILL Ref pp.128–129, 347）

```skill
; 交互式调用
leHiChop([ w_windowId ]) => t / nil

; 编程式切割（注：open/非闭合 chop shape 下，VLS L 不会删除内部对象）
leChopShape(d_shapeId l_points g_closed [g_remove] [x_sides]) => l_newShapes / nil
; 官方示例：
leChopShape(shape2 list(0:0 0:10 8:8) nil nil 10)
```

## 5. 常见误区与安全建议

1. **以为画条斜线切 Path 还是 Path**：实际上已转为 Polygon，后续不能按 Path 改线宽。
2. **用 `leHiChop` 去修 Pin 尺寸**：不会成功，请用 `Reshape` 或 `Stretch`。
3. **一次切多根线后的 Undo**：建议在非关键副本上先试一次确认回退行为（`Q-042` 仍保持实测验证）。

## 6. 变更记录

- `2026-12-30`：据本地 IC6.1.8 官方手册原文建立本条目，确认 `Q-040`（line mode 原生支持）。
