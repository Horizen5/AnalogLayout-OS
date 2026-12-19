# CentOS 7 + 大容量 SAS 盘 EDA 存储优化（GPT + EXT4）

> **状态**：🟡 draft（整理自 EDA1024 公开讨论，操作 `parted` / `mkfs` 前务必核对目标盘符以免误格式化数据盘）
> **来源**：`eda1024.com` `thread-22`（作者：巨石牛）

## 核心原则

EDA 工程包含大量小文件（PDK、SKILL、CDL、Verilog 网表）与大体积 GDS/DEF，**4K 块大小 + 关闭 `atime` 更新**是提升 IO 响应最稳妥的组合。

## 关键步骤

1. **确认盘符与模式**：使用 `lsblk` / `lsscsi` / `lspci | grep -i raid` 确认当前是 **HBA IT 直通单盘** 还是 **RAID 卡虚拟盘**。
2. **GPT 分区**（>2TB 必选）：
   ```bash
   parted /dev/sdb mklabel gpt mkpart primary 2048s 100%
   ```
3. **格式化 EXT4（4K 块）**：
   ```bash
   mkfs.ext4 -b 4096 -E stride=128,stripe-width=128 /dev/sdb1
   ```
   *(若使用 RAID0/RAID5，需按实际条带大小调整 `stride/stripe-width`，写缓存改由 RAID 卡控制器管理。)*
4. **挂载参数（`/etc/fstab`）**：
   - 无 UPS（数据安全优先）：
     ```text
     UUID="<YOUR_UUID>"  /data4t  ext4  defaults,noatime,nodiratime  0 2
     ```
   - 有 UPS 保护机房：可评估配合写缓存开启 `barrier=0`（断电有丢数据风险，务必确认有 UPS）。
5. **健康与排障命令**：
   - `sg_get_wcache /dev/sdb`（查看 SAS 写缓存）
   - `smartctl -a /dev/sdb`（检查硬件错误计数）
