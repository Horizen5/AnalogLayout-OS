# 迭代实例 I<0:7>

> **状态**：🟡 draft（整理自公开技术视频笔记，具体菜单/快捷键与工艺数值请按本机 Virtuoso/PDK 版本复核）
> **来源**：2026-12-07 · 3:04 · 原文链接：https://www.douyin.com/video/7716381372377566505

## 一句话结论

把单级做成子电路，顶层实例写成 I<0:7>，一个符号就是八个实例；尺寸不同的就别硬套总线，顶层分开摆。

## 核心要点

- 迭代实例：放子电路时实例名写成 I<0:7>，一个符号就代表 8 个实例；输入端写 in,net0-6、输出端写 net0-6,out，端子名一共 8 位，正好按顺序对上 8 个实例：第一级出到 net0，下一级从 net0 接着往下，八级自动串成一条链。换成七级反相器、输入端从最后一级接回来，就是环形振荡器。
- 顶层每个实例各填各的尺寸：子电路里管子的 W 写成 PPar(“W_in”)，意思是去上一层实例上找这个值。它不会自己冒出来：CIW → Tools → CDF → Edit，Scope 选 Cell，填子电路的库和 cell，CDF Layer 选 Base，在 Component Parameter 页加 W_in 并给默认值，Apply；顶层每个实例按 Q，属性表里就多了 W_in 这一格，各填各的。注意 PPar 传进来的值不会触发 callback，范围要自己把关；同一器件里一个值跟着另一个走用 iPar，但两个别互相引用。
- 单独换电源：子电路里的电源别放普通符号，换成 Basic 库的 VDD_Inherit，平时照样接 VDD。顶层选中要换电源的那个实例，按 Q → Add 加一个属性：Name 写 VDDType、Type 选 Netset、Value 写 VDD2，Check and Save 后，这个实例下面所有 VDD_Inherit 都换成 VDD2，别的实例不动。
- 三招：名字写尖括号放一整串（I<0:7>）· PPar 加 CDF 各填尺寸 · VDD_Inherit 加 Netset 单独换电源。

## 示意图

![迭代实例 I<0:7>](../../assets/dy/dy_31_image31.png)
