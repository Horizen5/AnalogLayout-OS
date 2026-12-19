# CentOS 7 + High-Capacity SAS Drive EDA Storage Optimization (GPT + EXT4)

> **Status**: 🟡 draft (compiled from public EDA1024 discussions; always double-check the target block device before running `parted` or `mkfs` to avoid formatting a data disk by mistake)
> **Source**: `eda1024.com` `thread-22` (Author: Jushiniu)

## Core Principle

EDA projects combine a huge number of small files (PDK, SKILL, CDL, Verilog netlists) with very large GDS/DEF files. A **4K block size combined with disabled `atime` updates** is the safest baseline for improving I/O responsiveness.

## Key Steps

1. **Verify device name and controller mode**: Use `lsblk` / `lsscsi` / `lspci | grep -i raid` to confirm whether the drive is an **HBA IT-mode passthrough disk** or a **RAID-controller virtual disk**.
2. **Create a GPT partition** (mandatory for >2TB drives):
   ```bash
   parted /dev/sdb mklabel gpt mkpart primary 2048s 100%
   ```
3. **Format as EXT4 (4K block size)**:
   ```bash
   mkfs.ext4 -b 4096 -E stride=128,stripe-width=128 /dev/sdb1
   ```
   *(If using RAID0/RAID5, adjust `stride`/`stripe-width` to match the actual stripe size; write caching is managed by the RAID controller.)*
4. **Mount options (`/etc/fstab`)**:
   - Without UPS (data safety first):
     ```text
     UUID="<YOUR_UUID>"  /data4t  ext4  defaults,noatime,nodiratime  0 2
     ```
   - With UPS-protected server room: You may evaluate enabling `barrier=0` alongside write caching (risk of data loss on sudden power failure; confirm UPS protection first).
5. **Health and troubleshooting commands**:
   - `sg_get_wcache /dev/sdb` (check SAS write cache status)
   - `smartctl -a /dev/sdb` (inspect hardware error counters)
