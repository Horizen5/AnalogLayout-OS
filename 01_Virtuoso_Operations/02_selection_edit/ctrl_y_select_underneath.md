# 叠层穿透选择：Ctrl+Y

> **状态**：🟡 draft（整理自公开技术视频笔记，具体菜单/快捷键与工艺数值请按本机 Virtuoso/PDK 版本复核）
> **来源**：2026-12-05 · 2:40 · 原文链接：https://www.douyin.com/video/7715747677887139123

## 一句话结论

对象叠在一起点不中，先点最上面再按 Ctrl+Y 轮着选；再配 Dynamic Selection（Ctrl+H 定住）看清光标下压着什么——以及一批版图少点几下鼠标的默认键。

## 核心要点

- 叠着点不中：先点一下选中最上面那个，再按 Ctrl+Y，就在叠着的几个之间轮着选，不用把上层一层层关掉。
- 想一眼看清下面压着什么：打开 Windows Assistant → Dynamic Selection，光标底下的对象全列出来（层和网络都写着）；光标停在那一摞按 Ctrl+H 定住，再在列表里点谁，版图里就选中谁。
- 几根线一起拉：按 F4 切到部分选择（状态栏 Select 前多一个 P），框住线头按 S 一起拉，拐角角度不变；再按 F4 切回。
- 走线换层：按 P 走线，到换层处按空格弹出 Select Via，点目标层再在画布点一下放孔，接着走；连点几层再放就是叠孔。
- 两层金属叠着打孔：按 O，Mode 选 Auto，在交叠处点一下，孔的大小和间距按工艺最小规则算好；预览时 Ctrl+滚轮加减一排、Shift+滚轮加减一列（Auto 模式下 O 的表单不弹出，要按 F3 打开）。
- 一排 Pin：按 Ctrl+P，Terminal Names 里用空格隔开写名字，Mode 选 Auto、勾 Create Label，按顺序点线头，一个名字一个 Pin，层和宽度跟着线。
- 子单元就地编辑：选中按 X 原地编辑；按 E，在 Dimming 页勾 Enable Dimming、Scope 选 Outside，周围按下去；改完按 Shift+B 退回（别按 Ctrl+B，那是鼠标悬停信息小窗）。
- 顺手键：K 拉标尺，Shift+K 依次清掉，G 开关吸附。

## 示意图

![叠层穿透选择：Ctrl+Y](../../assets/dy/dy_28_image28.png)
