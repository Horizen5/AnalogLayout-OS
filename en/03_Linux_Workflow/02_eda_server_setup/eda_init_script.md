# CentOS 7.9 EDA Environment Initialization Script Reference

> **Status**: 🟡 draft (compiled from public EDA1024 discussions; review against corporate security baselines and actual installation paths before running in production. Do not blindly disable the firewall or SELinux on non-isolated hosts.)
> **Source**: `eda1024.com` `thread-21` (Author: Jushiniu, 2026-10-20)

## Core Script Steps (for IC618 / Calibre 2022 / Innovus)

1. **Switch to CentOS Vault yum repositories and install `epel-release`** (CentOS 7 has reached EOL);
2. **Timezone and time sync**: Set timezone to `Asia/Shanghai` and enable `chronyd`;
3. **Install basic ops utilities**: `vim wget net-tools psmisc lsof screen tmux nmtui`;
4. **Install 32/64-bit EDA dependencies**:
   ```bash
   yum install -y glibc-devel glibc-static libstdc++ libX* libXi libXt libXtst libXrender libXext libXmu \
     compat-libstdc++-33 csh ksh tcl tk xterm xorg-x11-server-Xvfb mesa-dri-drivers openssl-devel \
     glibc.i686 libgcc.i686 libstdc++.i686 libXext.i686 libXrender.i686 libXtst.i686 libXi.i686 \
     libXft.i686 libXmu.i686 libpng12 libjpeg-turbo freetype fontconfig libselinux gtk2 \
     perl perl-Env perl-XML-Simple perl-ExtUtils-MakeMaker readline-devel zlib-devel
   ```
5. **Kernel parameter tuning (`/etc/sysctl.conf`)**:
   ```conf
   vm.swappiness = 10
   fs.file-max = 2048000
   kernel.sem = 250 32000 100 128
   ```
6. **File descriptor and process limits (`/etc/security/limits.conf`)**:
   ```conf
   * soft nofile 102400
   * hard nofile 102400
   * soft nproc 65535
   * hard nproc 65535
   ```
7. **After reboot, create a regular user and configure `~/.cshrc`**:
   ```csh
   setenv CDSHOME /eda/cadence/IC618
   setenv CALIBRE_HOME /eda/mgc/calibre2022
   setenv INNOVUS_HOME /eda/cadence/innovus
   setenv LM_LICENSE_FILE 27000@<LICENSE_SERVER_IP>
   set path=($CDSHOME/tools/bin $CDSHOME/tools/dfII/bin $CALIBRE_HOME/bin $INNOVUS_HOME/bin $path)
   ```

## Key Pitfalls

- **Do not run `yum update`** to upgrade the kernel and base system libraries across versions;
- **Do not launch EDA tools directly as `root`**;
- Verification commands: `which ksh`, `which Xvfb`, `ulimit -n`, `checkSysConf IC6.1.8`.
