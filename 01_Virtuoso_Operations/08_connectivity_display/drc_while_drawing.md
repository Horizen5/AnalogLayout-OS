# 画图时实时查 DRC

> **状态**：🟡 draft（整理自公开技术视频笔记，具体菜单/快捷键与工艺数值请按本机 Virtuoso/PDK 版本复核）
> **来源**：2026-12-08 · 2:34 · 原文链接：https://www.douyin.com/video/7716761622747925794

## 一句话结论

Layout XL 里 Ctrl+E 开实时检查（默认关）：Enforce 直接拦住间距，Notify 用光晕提示，Post Edit 留标记；F7 可挑规则，画完仍要跑完整 DRC。

## 核心要点

- 打开：版图里按 Ctrl+E（默认关着，再按一下换下一个模式；注意原理图里的 Ctrl+E 是返回上一层）。三个模式：Enforce——图形拖到最小间距光标就停住，想画近也画不近，拦的是间距/宽度/面积这类规则（要靠 Notify 提示）；Notify——不拦，在违规处画光晕和箭头标出违反哪条，松手就没了；Post Edit——违规留下标记，在 Annotation Browser 的 DRC/DFM 页一条条过。
- 常用搭法：Enforce + Notify（既拦住又提示），或 Notify + Post Edit（边看边留底）。F7 打开 DRC Options → Filters 页，可以挑几条规则、几层来查；E/N/P 三列标着每条规则支持哪个模式。
- 顺手：开着 Notify 时在 DRC Options 勾上 Smart Snap——拖图形出了光晕，按反引号键把图形“定住”，往光晕边上一靠就吸在最小间距；违规多看不过来按 Ctrl+Shift+M 用上下键一条条翻，Esc 回去接着画，手上的命令不丢。
- 三个坑：①它代替不了 signoff 的完整 DRC，画完照样要跑一遍；②鼠标拖太快或画面缩太小，实时检查会停下来，放大了慢慢拖；③ Enforce 别和 maintain connections 一起开，跟着走的线仍可能短路。

## 示意图

![画图时实时查 DRC](../../assets/dy/dy_33_image33.png)
