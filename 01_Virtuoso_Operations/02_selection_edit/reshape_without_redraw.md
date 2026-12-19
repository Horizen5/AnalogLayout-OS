# 版图改形状：不必删了重画

> **状态**：🟡 draft（整理自公开技术视频笔记，具体菜单/快捷键与工艺数值请按本机 Virtuoso/PDK 版本复核）
> **来源**：2026-12-06 · 2:40 · 原文链接：https://www.douyin.com/video/7716136391171755300

## 一句话结论

改形状不用删重画：Shift+R 补/挖（中键切换两种结果），Shift+C 切开（可设一分为二），Shift+M 合并；层太多就用 Layer Set 中键只看几层。

## 核心要点

- 补和挖：按 Shift+R（Edit → Advanced → Reshape），点要改的图形。默认拉矩形：拉一个压住边的矩形，按鼠标中键在两种结果间切换，看中哪个在画布点一下；形状不规则按 F3 把 Mode 改 Line，沿新轮廓一个点点下去，双击结束（改路径要从中心线起笔）。
- 切开：按 Shift+C（Edit → Basic → Chop），选中图形拉框，框住那块就切掉；F3 里 Remove Chop 默认勾着（删框内那块），去掉勾就一分为二、两块都留；Chop Shape 还能换成 Line（Type 选 Mean Spacing，缝按工艺最小间距）或 polygon、圆。
- 合并：切多了想合回去，按 Shift+M，选同一层碰在一起的几块就合成一块。
- 满屏几十层只想看金属：Palette 的 Layers 面板工具条右键 → Layer Set → Save As 起名新建；再右键 Edit Layer Set Members，层列表多出一列 M，勾要的、去掉不要的；Layer Set → Save。用的时候右键 Show Tools 打开 Layer Set Manager，中键点一下层级名，里面层全部可见可选、其余全关；中键点 All Layers 全部看回来；起名 default，以后打开版图默认就用它。
- 记三个键：Shift+R 补挖、Shift+C 切、Shift+M 合；层级用中键一点，单看几层。

## 示意图

![版图改形状：不必删了重画](../../assets/dy/dy_30_image30.png)
