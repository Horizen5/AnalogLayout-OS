# 批量改管子属性与批量贴线名

> **状态**：🟡 draft（整理自公开技术视频笔记，具体菜单/快捷键与工艺数值请按本机 Virtuoso/PDK 版本复核）
> **来源**：2026-12-06 · 2:01 · 原文链接：https://www.douyin.com/video/7716037324504665371

## 一句话结论

批量改参数：选中后按 Q，把 Apply To 换成 All Selected（第二项 Instance、第三项按 Master 过滤）；线名按 L，用空格隔开一次敲完再顺次点线。

## 核心要点

- 改参数：把要改的管子都选上 → 按 Q → 最上面 Apply To 从 Only Current 换成 All Selected；第二个下拉选 Instance；第三个 C Master 只改同一器件（N/P 混选就选 Any Master）。把 W 改成新值点 OK，选中的一起变。
- 只写你动过的参数，别的不碰；哪颗没有这个参数就跳过它。坑在第一个下拉：选成 All（整张图）就不只是选中的，没选的也改。
- 选了一堆器件想看谁的值不一样：Window Assistant → Property Editor，值不一致的参数名变红字、显示 Various；在这一格填一个值，选中的全部改齐。实例名这类必须唯一的，不让一起改。
- 贴线名：按 L，Names 里用空格隔开一次敲完（如 第0 第1 第2 第3），再在线上依次点、按顺序贴上。
- 总线：填 Data 0 到 7 并勾 Expand Bus Names，会拆成 Data 0…Data 7 逐个贴；再勾 Attach to Multiple Wires，拖一条线横穿过去，一排线一次贴完。
- 记两个键就够：Q 配 All Selected，L 配空格。

## 示意图

![批量改管子属性与批量贴线名](../../assets/dy/dy_29_image29.png)
