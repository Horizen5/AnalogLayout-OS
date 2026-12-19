# Auto-Generating Calibre Verification Directories by Cell Name

> **Status**: 🟡 draft (compiled from public EDA1024 discussions; verify variable behavior against your local Calibre version)
> **Source**: `eda1024.com` layout forum `thread-16` (Author: Jushiniu, 2026-10-15)

## One-Line Takeaway

Use lowercase `%l` to dynamically substitute the layout cell name as the Run Directory, and ensure Unix `LF` line endings so you never have to manually edit output paths or overwrite SVDB results when switching blocks.

## Common Runset Variables

| Variable | Meaning |
|---|---|
| `%l` | Layout module / cell name (**must be lowercase**, never `%L`) |
| `%s` | Schematic module name |
| `%r` | Runset file name |
| `%u` | Current username |

## 4 Configuration Methods

1. **Edit the runset file directly** (recommended for a shared team template):
   ```text
   *cmnTemplate_RN: ./calibre_run/%l
   cmnOverwriteRN: 1
   ```
2. **Calibre Interactive GUI**: set `Inputs` → `Run Directory` to `./calibre_run/%l`.
3. **Pass dynamically via SKILL** (takes precedence over runset defaults):
   ```skill
   calibreStart(?runsetFile "./lvs.runset"
                ?runDirectory strcat("./calibre_run/" geGetSelCellview()->cellName))
   ```
4. **Command-line CLI invocation**:
   ```bash
   calibre -run drc.rule ./gds ./calibre_run/$CELL_NAME
   ```

## Common Pitfalls

- Variables are case-sensitive; accidentally writing `%L` breaks path substitution.
- Any `.runset` file edited on Windows may contain `CRLF` line endings—convert it to Unix `LF` (e.g., via `dos2unix`) before loading.
