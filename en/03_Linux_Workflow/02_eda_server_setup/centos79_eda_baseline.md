# CentOS 7.9 EDA Workstation Baseline and Hardware Selection Notes

> **Status**: 🟡 draft (summarized from public EDA1024 discussions; contains no licensing/cracking material. For production environments, follow corporate IT policies and vendor compatibility matrices.)
> **Source**: `eda1024.com` `thread-17` / `thread-20` / `thread-21` / `thread-11` (2026-10)

## 1. OS and Partitioning Baseline

- **Common compatibility baseline**: For the IC618 / Calibre 2022 / Innovus stack, CentOS 7.9 (kernel `3.10.0-1160.el7`) closely matches RHEL 7.9 base libraries (avoid running unrestricted `yum update` that upgrades system libraries across minor releases).
- **Reference partition layout**: `/boot` `1G`, `swap` `16-32G`, `/` `≥ 100G`, and remaining space mounted at `/eda` (`xfs` on LVM).
- **Common base dependencies**: `csh`, `tcsh`, `ksh`, `libXp`, `libXScrnSaver`, `compat-libstdc++-33`, `glibc.i686`, `libstdc++.i686`, `libX11.i686`, `xorg-x11-server-Xvfb`.
- **Post-install check**: Run Cadence's bundled `checkSysConf IC6.1.8` to verify missing libraries.

## 2. Common Kernel and Descriptor Tuning Parameters

- `/etc/sysctl.conf` reference values: `vm.swappiness=10`, `fs.file-max=2048000`, `kernel.sem=250 32000 100 128`.
- `/etc/security/limits.conf` reference values: `nofile 102400`, `nproc 65535`.
- Always configure `.cshrc` and launch EDA tools as a non-root user (e.g., `edauser`); avoid running tools as `root`.

## 3. Hardware Selection Trade-offs (Dual-Socket E5 v2 Server Reference)

- **Calibre DRC / LVS / PEX** scale well with parallelism and demand high core counts and large memory; **Spectre / STA** are more sensitive to single-core clock frequency.
- **Balanced reference**: Dual `E5-2680 v2` (20C40T, 115W; balances interactive Virtuoso responsiveness with batch verification runs).
- **Heavy PEX/DRC reference**: Dual `E5-2697 v2` (24C48T, 130W; requires 130W-rated heatsinks and proper server-room airflow).
- **Remote graphics experience**: Compared with native VNC, NoMachine is typically evaluated first when panning and zooming complex layouts.
