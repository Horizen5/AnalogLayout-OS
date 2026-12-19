# Calibre Runset 按 Cell 名自动生成验证目录

> **状态**：🟡 draft（整理自 EDA1024 公开讨论，变量行为请按本机 Calibre 版本复核）
> **来源**：`eda1024.com` 版图讨论区 `thread-16`（作者：巨石牛，2026-10-15）

## 一句话结论

使用 `%l`（小写）动态引用 Layout Cell 名作为 Run Directory，配合 Unix `LF` 换行格式，即可避免每次换模块都手动改输出路径或互相覆盖 SVDB。

## 常用 Runset 变量

| 变量 | 含义 |
|---|---|
| `%l` | Layout Module / Cell 名（**注意必须小写**，不能写 `%L`） |
| `%s` | Schematic Module 名 |
| `%r` | Runset 文件名 |
| `%u` | 当前用户名 |

## 4 种配置方式

1. **直接编辑 runset 文件**（推荐统一团队模板）：
   ```text
   *cmnTemplate_RN: ./calibre_run/%l
   cmnOverwriteRN: 1
   ```
2. **Calibre Interactive GUI**：`Inputs` → `Run Directory` 填写 `./calibre_run/%l`。
3. **SKILL 动态传参**（优先级高于 runset 默认值）：
   ```skill
   calibreStart(?runsetFile "./lvs.runset"
                ?runDirectory strcat("./calibre_run/" geGetSelCellview()->cellName))
   ```
4. **命令行 CLI 调用**：
   ```bash
   calibre -run drc.rule ./gds ./calibre_run/$CELL_NAME
   ```

## 常见避坑

- 变量区分大小写，误写 `%L` 会导致路径替换失败；
- Windows 编辑过的 `.runset` 若含 `CRLF` 换行，需先转成 Unix `LF`（如 `dos2unix`）再加载。
