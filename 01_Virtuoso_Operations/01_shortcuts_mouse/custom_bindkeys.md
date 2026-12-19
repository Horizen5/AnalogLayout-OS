# 给 Virtuoso 绑定自定义快捷键

> **状态**：🟡 draft（整理自公开技术视频笔记，具体菜单/快捷键与工艺数值请按本机 Virtuoso/PDK 版本复核）
> **来源**：2026-12-15 · 2:47 · 原文链接：https://www.douyin.com/video/7719351368363920675

## 一句话结论

菜单动作背后都是 SKILL 命令：先用 Log Filter 抓到命令，再到 Bindkeys 绑定，最后写进 .cdsinit 才会长期生效。

## 核心要点

- 抓命令：CIW → Options → Log Filter，勾上 Accelerated input，点 OK；再点一下想绑的菜单，CIW 里就多出一条 SKILL 命令，就是这个菜单背后的那一条——家目录的 CDS.log 里也记着，就是最后一条。
- 绑定：CIW → Options → Bind Keys，左边选应用（版图 Layout、原理图 Schematics），点 Add Binding，按下想用的键（比如 F8），双击 Command 那一格把命令粘进去，点 Apply；键要是被占了会跳出提示。
- 存下来：点 Save 把绑好的键存成一个文件——注意存了不会自己生效，下次打开就没了；要在 .cdsinit 里加一句 load 把这个文件读进来；也可以不走表单，直接在 .cdsinit 里写 hiSetBindKey，一句绑一个键。
- 一个键做几件事：几条命令中间空一格就行（默认的 Shift+F11 就是这么写的：开关工具栏和助手面板两样）；超过 511 个字符就先写成一个 procedure，键上填它的名字。
- 看绑对没有：回到菜单看一眼，命令右边出现你的键就是绑对了；没出现键也能用，但写法和菜单里的不一样（空格、大小写有一点不同都不显示），所以命令最好从 CIW 里复制。
- 选键之前先查：Search 里填 key 加字母，这个字母带 Shift / Control 的组合一次列出来；F1、F3、F4、F11、F12 别占；Alt 别配字母键；逗号要写成 comma。

## 示意图

![给 Virtuoso 绑定自定义快捷键](../../assets/dy/dy_43_image43.png)
