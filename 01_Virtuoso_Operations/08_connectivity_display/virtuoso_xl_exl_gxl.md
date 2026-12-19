# Virtuoso XL / EXL / GXL 区别

> **状态**：🟡 draft（整理自公开技术视频笔记，具体菜单/快捷键与工艺数值请按本机 Virtuoso/PDK 版本复核）
> **来源**：2026-12-10 · 3:01 · 原文链接：https://www.douyin.com/video/7717599673283841334

## 一句话结论

XL 起步、EXL 加电学与自动化、MXL 最高；GXL 不是一档而是临时借用的 Token——按 23.1 版手册，授权借完还要正确交回。

## 核心要点

- 先记住一句：它们不是四个软件，是同一个版图编辑器的不同档位，越往上自动化越多（按 Virtuoso 23.1 版手册）。
- XL：23.1 起 Layout L 已不再支持，版图从 XL 起步。本事是跟原理图连起来：从原理图生成版图、按连接关系画飞线、同步克隆。
- EXL：包含 XL 全部功能，再加上以前 Layout EAD 那档——边画边看寄生电阻电容、电迁移检查、几个人同时画一个顶层、按仿真结果布线、器件自动摆放和布线。
- MXL：23.1 新加的最高档，在 EXL 之上再加标准单元自动布局布线、换工艺迁移版图。
- GXL：23.1 里不是单独一档，是一包 Token——在 XL 或 EXL 里用高级功能时临时借，大部分命令跑完就交回。例：Margin、阵列助手从 XL 开借 2 个 Token，从 EXL 开不用借；把屏蔽线接到电源的 TiShield 要借 12 个。
- 查档位：File → Set Default Application，第一栏 Current Application 就写着；想换档在 Launch 菜单点，打开时 Open With 里也能选。
- 三个坑：①高一档的授权要等所有版图窗口都关了才交回（开着一个 EXL 窗口就一直占着）；②版图默认用上次保存时那一档打开，在 EXL 里存过、一打开就是 EXL——想固定用 XL：先把 Save View Subtype 设成 NEO，再在 Set Default Application 里选 Layout XL；③存过 EXL 数据的版图 XL 打不开，要用 Layout Viewer（光看不改，也不占 XL 授权）。

## 示意图

![Virtuoso XL / EXL / GXL 区别](../../assets/dy/dy_35_image35.png)
