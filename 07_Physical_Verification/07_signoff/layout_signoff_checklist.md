# Layout Sign-off 自查清单（12 项）

> 来源：由原版图技术笔记 `N.05` 集成归档。主站 `notes.html` 提供带本地进度保存的交互勾选版。

1. [ ] 所有 Pin 已定义 `input` / `output` / `power` 属性与方向
2. [ ] 无浮空金属（floating metal）；无法删除的标注 `no_connect`
3. [ ] 衬底 / 阱每个隔离岛均有 DC 偏置路径
4. [ ] 关键匹配对：共质心 + dummy 环 + 交叉连接到位
5. [ ] 双保护环闭合，电源域间间距满足闩锁规则
6. [ ] ESD 器件间距与路径满足 latch-up / ESD 规则
7. [ ] 天线规则全过（jumper / diode 覆盖所有栅网络）
8. [ ] 金属密度各层达标，dummy fill 不压匹配区
9. [ ] 电源网格通流降额 `1.5×`，via 阵列数量复核
10. [ ] 敏感节点（`Vctrl` / `Vbe` / 反馈）屏蔽与远离时钟
11. [ ] Label / 网络名齐全，PR boundary 已放置
12. [ ] DRC / LVS / ERC clean，Waiver 留档可追溯

> **配套工具**：via 阵列数量复核可直接使用主站 `layout-tools.html` 的金属通流估算器。
