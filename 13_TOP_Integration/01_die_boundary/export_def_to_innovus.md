# 从 Virtuoso 导出 APR 边框与 Pin 为 DEF 格式

> **状态**：🟡 draft（整理自 EDA1024 公开讨论，具体菜单名称随 IC / Innovus 版本略有差异）
> **来源**：`eda1024.com` 版图讨论区 `thread-8`（作者：芯坐标，2026-08-04）

## 适用场景

数模混合芯片由模拟做 TOP 或划定子模块边界时，需要把模块 `P&R boundary`、端口 `Pin` 坐标与电源网络（Special Net）准确交给数字后端（Innovus 等）。

## 基本流程

1. **画 APR 边框**：在 Virtuoso 中使用 `Create -> P&R objects -> P&R boundary` 定义模块外形边界。
2. **规范创建 Pin**：
   - 先绘制矩形金属图形（rectangle shape），再通过 `Create -> Pin` 生成正式 Pin 对象；
   - **避免**仅用普通 `shape + label` 替代，否则导出 DEF 时可能丢失端口信息。
3. **导出 DEF**：`File -> Export -> DEF...` 输出 `.def` 文件。
4. **数字端导入**：在 Innovus 中执行 `defIn xxx.def` 读入边框与端口坐标。

## 检查要点

- 导入后在数字端核对 Pin 所在金属层、方向与端口名称是否与网表一致；
- 核对坐标系原点及制造格点（Manufacturing Grid）是否对齐，防止后续出现 off-grid DRC。
