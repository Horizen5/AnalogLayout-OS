# 一键找出差分对与电流镜

> **状态**：🟡 draft（整理自公开技术视频笔记，具体菜单/快捷键与工艺数值请按本机 Virtuoso/PDK 版本复核）
> **来源**：2026-12-09 · 2:29 · 原文链接：https://www.douyin.com/video/7717239745536904482

## 一句话结论

Schematics XL 的 Circuit Prospector 按结构一键识别差分对、电流镜、共源共栅、传输门、反相器，并生成约束带到版图。

## 核心要点

- 入口：原理图先切到 Schematics XL（Launch 里切），点 Window → Assistance → Circuit Prospector；嫌麻烦就把工作区切成 Constraint Helper，Constraint Manager 会一起出来。
- 识别：Category 选 Structures，Search for 里 MOS Differential Pair 是差分对、MOS Current Mirror 是电流镜；直接选 All，差分对、电流镜、共源共栅、传输门、反相器一次全列出来。结果按组列在下面，点哪一组，画布就跳过去把那几个管子高亮，Navigator、Property Editor 也跟着选中。
- Ground Finder 可以选“在整个层次里跑”，下面每一层 cell 的差分对、电流镜按层分好组，一次看全。
- 生成约束：挑好要的组，点 Run Default Action，约束一次生成进 Constraint Manager（差分对、电流镜默认生成的是 Margin）；再到 Layout XL 的 Constraint Manager 点 Update Layout Constraints，这些约束就带到版图上。
- 顺手：把自己常用的结构选中那几个器件，点 Capture Structure 存下来，以后在别的图里一键就能找。
- 三个坑：什么都找不到，先看 PDK 有没有给管子注册（没注册的管子它不认）；它不跨层次找，一对差分管要在同一个 cell 里才能找到；生成约束时原理图要用可写方式打开。

## 示意图

![一键找出差分对与电流镜](../../assets/dy/dy_34_image34.png)
