# 09-03 · Technology File Essentials & `markNetOptions` Precedence

| Meta | Value |
|---|---|
| Entry ID | 09-03 |
| Evidence | `E3` (*VLS L User Guide* IC6.1.8 pp.669–671; *Virtuoso Technology Data UG* 202p) |
| Status | 🟡 draft (generic mechanism only, zero PDK-specific numbers) |
| Updated | 2026-12-30 |

## `markNetOptions` Three-Level Override Order (L UG pp.669–670)

From lowest to highest precedence:

1. `<technologyLibraryName>/.cadence/dfII/markNet/markNetOptions`
2. `<currentWorkingDirectory>/.cadence/dfII/markNet/<technologyLibraryName>/markNetOptions` (auto-saved & overrides #1)
3. File specified by environment variable `markNetOptionsFile` (overrides #1 & #2)

> Official tip (p.669): To stop Mark Net at a via, disable/remove that via in the `Via Layers` tab rather than adding it to `Stop Layers`.
