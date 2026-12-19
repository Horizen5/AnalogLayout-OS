# 同步修改：改一个全跟着变

> **状态**：🟡 draft（整理自公开技术视频笔记，具体菜单/快捷键与工艺数值请按本机 Virtuoso/PDK 版本复核）
> **来源**：2026-12-07 · 2:21 · 原文链接：https://www.douyin.com/video/7716506745123671337

## 一句话结论

用 Connectivity → Generate → Clones 把几路相似版图建成同步家族：改一个，其余的一起变。

## 核心要点

- 前提：在 Layout XL 里、版图连着原理图画（器件已与原理图绑定），原和目标在同一个版图 cellview。
- 用 Connectivity → Generate Clones：选中画好的那一路器件（连着走线一起选）→ 点 Generate Clones → 表单里点 Search，它会去原理图里找出结构一样、版图里还没画的几路，列在 Clones Found；Create Clones As 选 Synchronized Family，在列表里选中要生成的几路，光标挪到画布上一个一个点下去放好（放之前可旋转、翻转）。
- 放好以后，每一路各是一个 group，名字都以 clone family 开头，在 Navigator 里能看到。要改时选中其中一路按 X 原地编辑（提示“这是同步家族的成员”，点 OK）：挪一个器件，另外几路对应的器件跟着挪，走线、过孔也同步；改完 Shift+B 退出；在里面新加器件，另外几路也会自动加上。
- 想单独改其中一路：先在 Connectivity → Update Clone Families 里把它移出家族。
- 三个坑：画布上的 Label 不同步，要各自补；器件的 Pin 交换不同步；Update Clone Families 里的操作撤销不了。

## 示意图

![同步修改：改一个全跟着变](../../assets/dy/dy_32_image32.png)
