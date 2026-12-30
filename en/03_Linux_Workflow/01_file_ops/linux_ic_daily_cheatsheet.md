# 03-01 ~ 03-08 · Linux Daily Cheatsheet for IC Layout Engineers

| Meta | Value |
|---|---|
| Entry ID | 03-01 ~ 03-08 |
| Evidence | `E3` (standard Linux / RHEL / CentOS commands) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

```bash
du -sh ./* | sort -h                              # Disk usage
find . -maxdepth 3 -name "cds.lib"                # Locate cds.lib
rsync -avh --dry-run src/ dst/                    # Safe backup dry-run
getfacl shared_lib/                               # Inspect ACL permissions
find . -name "*.cdslck" -exec head -n 20 {} +     # Inspect lock owners (read-only)
ps aux | grep -iE "virtuoso|calibre"              # Check live EDA processes
tail -n 100 ~/CDS.log                             # Inspect recent CIW SKILL log
grep -iE "error|warning|fatal" calibre.log | head -n 40
```
