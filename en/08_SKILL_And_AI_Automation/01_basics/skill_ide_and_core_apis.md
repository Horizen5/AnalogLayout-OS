# 08-01 / 08-02 · SKILL IDE Quick Start & Verified Core APIs

| Meta | Value |
|---|---|
| Entry ID | 08-01 / 08-02 |
| Evidence | `E3` (*SKILL IDE QS* 30p, *Pcell IDE QS* 13p, *VLS SKILL Ref* 2442p, IC6.1.8) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Official Toolchain

- **SKILL IDE**: Finder Assistant, Code Browser (p.23), Profiler (p.25), interactive debugger (p.11).
- **Pcell IDE**: PCell evaluation debugger (p.6).
- **Capture commands**: `CIW → Options → Log Filter → Accelerated input` logs SKILL calls directly into CIW / `~/CDS.log`.

## Two Classic SKILL Pitfalls

1. `;` is end-of-line comment only — use `/* ... */` for multi-line blocks.
2. Do not mutate shared lists in-place with `setcar`/`setcdr`; construct new lists instead.

## Verified Prefix Map

- `db*`: database (`dbOpenCellViewByType`, `dbDeleteObject`, `dbSetAutoSave`, `dbRegSaveTrigger`)
- `le*`: layout (`leHiChop`, `leChopShape`, `leMarkNet`, `leUnmarkNet`, `leToggleDrdMode`, `leHiQuickAlign`)
- `ge*`: window/selection (`geGetEditCellView`, `geSave`, `geCycleSelectNext`, `geSelectViaPile`)
- `hi*`: UI/bindkeys (`hiSetBindKey`, `hiGetBindKey`, `hiToggleEnterForm`, `hiUndo`, `hiRedo`)
- `pte*`: Palette assistant (`pteSetLSActive`, `pteToggleAllVisible`, `pteSaveLayerSet`)
