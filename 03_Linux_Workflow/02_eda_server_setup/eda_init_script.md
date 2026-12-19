# CentOS 7.9 EDA 环境初始化脚本参考

> **状态**：🟡 draft（整理自 EDA1024 公开讨论，生产环境执行前请按公司安全基线与实际安装路径审查，勿在非隔离机器盲目关闭防火墙/SELinux）
> **来源**：`eda1024.com` `thread-21`（作者：巨石牛，2026-10-20）

## 脚本核心步骤（适配 IC618 / Calibre 2022 / Innovus）

1. **切换 Vault yum 源并安装 `epel-release`**（CentOS 7 已 EOL）；
2. **时区与时间同步**：设为 `Asia/Shanghai` 并启用 `chronyd`；
3. **安装基础运维工具**：`vim wget net-tools psmisc lsof screen tmux nmtui`；
4. **安装 EDA 32/64 位依赖**：
   ```bash
   yum install -y glibc-devel glibc-static libstdc++ libX* libXi libXt libXtst libXrender libXext libXmu \
     compat-libstdc++-33 csh ksh tcl tk xterm xorg-x11-server-Xvfb mesa-dri-drivers openssl-devel \
     glibc.i686 libgcc.i686 libstdc++.i686 libXext.i686 libXrender.i686 libXtst.i686 libXi.i686 \
     libXft.i686 libXmu.i686 libpng12 libjpeg-turbo freetype fontconfig libselinux gtk2 \
     perl perl-Env perl-XML-Simple perl-ExtUtils-MakeMaker readline-devel zlib-devel
   ```
5. **内核参数调优（`/etc/sysctl.conf`）**：
   ```conf
   vm.swappiness = 10
   fs.file-max = 2048000
   kernel.sem = 250 32000 100 128
   ```
6. **句柄与进程数上限（`/etc/security/limits.conf`）**：
   ```conf
   * soft nofile 102400
   * hard nofile 102400
   * soft nproc 65535
   * hard nproc 65535
   ```
7. **重启后创建普通用户并配置 `~/.cshrc`**：
   ```csh
   setenv CDSHOME /eda/cadence/IC618
   setenv CALIBRE_HOME /eda/mgc/calibre2022
   setenv INNOVUS_HOME /eda/cadence/innovus
   setenv LM_LICENSE_FILE 27000@<LICENSE_SERVER_IP>
   set path=($CDSHOME/tools/bin $CDSHOME/tools/dfII/bin $CALIBRE_HOME/bin $INNOVUS_HOME/bin $path)
   ```

## 关键避坑

- **不要执行 `yum update`** 跨版本升级系统内核与基础库；
- **不要用 `root` 账号直接启动 EDA 工具**；
- 校验命令：`which ksh`、`which Xvfb`、`ulimit -n`、`checkSysConf IC6.1.8`。
