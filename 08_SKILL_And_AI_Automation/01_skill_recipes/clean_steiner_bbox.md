# 清理残留 Steiner 对象修复 Instance 边界虚大

> **状态**：🟡 draft（整理自 EDA1024 公开讨论，执行前请先保存或备份 cellview）
> **来源**：`eda1024.com` 版图讨论区 `thread-6`（作者：bilayout，2026-05-03）

## 现象

版图看似没有任何多余图形，但选中某个 Instance 时其外框（`bBox`）明显超出实际金属/器件占用面积，影响拼版对齐与顶层 Floorplan。

## 常见原因

Cellview 中残留了不可见的 **Steiner** 对象（布线/飞线规划残留节点），被计入了整体边界框。

## 解决命令（Virtuoso CIW）

在目标 cellview 打开为当前编辑视图时，在 CIW 主窗口执行：

```skill
foreach(st geGetEditCellView()~>steiners dbDeleteObject(st))
```

## 注意事项

- 执行前建议先确认无正在使用的有效引导对象，并提前 `Save` / 备份原 cellview；
- 若清理后边界依然异常，需继续排查 `bBox` 外是否存在隐藏层、空 `text` / `label` 或远端散落图形。
