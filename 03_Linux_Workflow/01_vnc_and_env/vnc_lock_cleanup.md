# CentOS 重启后残留 VNC LOCK 文件导致无法连接

> **状态**：🟡 draft（整理自 EDA1024 公开讨论，涉及系统服务配置请先确认权限与端口号）
> **来源**：`eda1024.com` 讨论区 `thread-9`（作者：IC民工，2026-10-07）

## 现象与根因

Linux 服务器重启后 VNC 连接失败，日志提示 display 已被占用。常见根因是关机/重启时 `systemd` 停止过快，未及执行 `vncserver -kill`，导致以下残留文件未被删除：

- `/tmp/.X1-lock`
- `/tmp/.X11-unix/X1`
- `~/.vnc/*.pid`

## 根治方案

1. **推荐：在 systemd unit 中开机清理**
   编辑 `/etc/systemd/system/vncserver@.service`，在 `[Service]` 段增加：
   ```ini
   ExecStartPre=/bin/sh -c 'rm -f /tmp/.X%i-lock /tmp/.X11-unix/X%i; rm -f /root/.vnc/*.pid'
   ```
   随后重载配置：
   ```bash
   sudo systemctl daemon-reload
   ```
   *(若以普通 EDA 用户运行，请将 `/root/.vnc/*.pid` 替换为对应用户的 `~/.vnc/*.pid`。)*
2. **备选**：在 `/etc/rc.d/rc.local` 中添加开机清理逻辑。

## 避坑提醒

- **不要混用**手动 `vncserver :1` 与 `systemd` 托管服务；
- 拖大版图对延迟敏感时，远程桌面也可对比 NoMachine 等更低延迟的方案。
