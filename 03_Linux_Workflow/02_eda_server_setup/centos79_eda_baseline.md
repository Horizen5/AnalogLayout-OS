# CentOS 7.9 EDA 工作站环境基线与选型笔记

> **状态**：🟡 draft（汇总自 EDA1024 公开讨论，不含任何许可证/破解内容；生产环境请以公司 IT 与原厂兼容列表为准）
> **来源**：`eda1024.com` `thread-17` / `thread-20` / `thread-21` / `thread-11`（2026-10）

## 1. 系统与分区基线

- **常见兼容基线**：对于 IC618 / Calibre 2022 / Innovus 组合，CentOS 7.9（内核 `3.10.0-1160.el7`）与 RHEL 7.9 基础库对齐度较高（注意勿随意 `yum update` 跨版本升级系统库）。
- **参考分区方案**：`/boot` `1G`、`swap` `16–32G`、`/` `≥ 100G`、剩余空间挂载 `/eda`（`xfs` LVM）。
- **常用基础依赖**：`csh`、`tcsh`、`ksh`、`libXp`、`libXScrnSaver`、`compat-libstdc++-33`、`glibc.i686`、`libstdc++.i686`、`libX11.i686`、`xorg-x11-server-Xvfb`。
- **安装后自检**：可使用 Cadence 自带 `checkSysConf IC6.1.8` 校验缺库。

## 2. 常见内核与句柄调优项

- `/etc/sysctl.conf` 参考值：`vm.swappiness=10`、`fs.file-max=2048000`、`kernel.sem=250 32000 100 128`。
- `/etc/security/limits.conf` 参考值：`nofile 102400`、`nproc 65535`。
- 始终使用普通用户（如 `edauser`）配置 `.cshrc` 运行 EDA 工具，避免使用 `root` 启动。

## 3. 硬件选型取舍（双路 E5 v2 服务器参考）

- **Calibre DRC / LVS / PEX** 高度并行，吃多核与大内存；**Spectre / STA** 更看重单核主频。
- **均衡参考**：双路 `E5-2680 v2`（20C40T，115W，兼顾 Virtuoso 交互响应与批量校验）。
- **重度 PEX/DRC 参考**：双路 `E5-2697 v2`（24C48T，130W，需匹配 130W 散热模组与机房风道）。
- **远程图形体验**：相比原生 VNC，拖拉复杂版图通常优先评估 NoMachine。
