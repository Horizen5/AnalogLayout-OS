# 03-01 ~ 03-08 · 模拟版图工程师 Linux 日常高频命令速查

| 元信息 | 内容 |
|---|---|
| 条目编号 | 03-01 ~ 03-08 |
| 证据等级 | `E3`（Linux / RHEL / CentOS 通用 shell 命令） |
| 适用版本 | CentOS 7 / RHEL / Rocky Linux EDA 服务器环境 |
| 状态 | 🟢 verified |
| 关联条目 | [01-09 `.cdslck` 锁机制](../../01_Virtuoso_Operations/06_data_save_lock/cdslck_and_save_safety.md) |
| 更新日期 | 2026-12-30 |

## 1. 一句话结论

在 Linux EDA 虚拟机或服务器上，**先查再动（只读优先）**：找库路径看 `cds.lib`，查空间看 `du -sh`，查锁先 `cat *.cdslck`，查崩机/报错先 `tail`/`grep` 日志。

## 2. 高频命令卡片（按场景分类）

### 2.1 文件与空间（03-01）

```bash
du -sh ./* | sort -h          # 按体积从小到大看当前目录
find . -maxdepth 3 -name "cds.lib"  # 快速找 cds.lib
ln -s /real/path/to/lib mylib # 软链接挂载只读库
rsync -avh --dry-run src/ dst/ # 备份前先 dry-run！
```

### 2.2 权限与团队协作（03-02 / 03-03）

```bash
ls -la                        # 查看权限位与属主
getfacl shared_lib/           # 查看 ACL 细粒度权限
chmod 644 file.il             # 标准脚本权限
# ⚠ 团队共享库内谨慎使用 chmod -R 777
```

### 2.3 锁文件、进程与日志排查（03-06 / 03-07）

```bash
find . -name "*.cdslck" -exec head -n 20 {} +   # 只读查看全部锁文件及持有者
ps aux | grep -iE "virtuoso|calibre"            # 查 EDA 进程是否还活着
tail -n 100 ~/CDS.log                           # 看最后 100 行 Virtuoso 执行命令
grep -iE "error|warning|fatal" calibre.log | head -n 40
```

### 2.4 `cds.lib` 快速自检（03-04 / 03-05）

```bash
which virtuoso                # 确认当前加载的 EDA 版本路径
cat cds.lib | grep -v "^--"   # 过滤注释查看库映射
```

> **提示**：想抓某个菜单背后的 SKILL 命令，打开 `CIW → Options → Log Filter → Accelerated input` 后再执行 `tail -f ~/CDS.log`，实时就能看见每一条函数调用。

## 3. 变更记录

- `2026-12-30`：补齐 03 模块核心速查条目。
