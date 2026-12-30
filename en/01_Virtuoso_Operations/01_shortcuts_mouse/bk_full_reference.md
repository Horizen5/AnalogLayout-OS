# 01-01 · IC618 Bindkeys Reference, Interactive Explorer & Conflict Alerts

| Meta | Value |
|---|---|
| Entry ID | 01-01 |
| Evidence | `E1` (local IC618 default samples & verified `bk.il`) + `E3` (`Bindkeys_in_VLS_L.pdf`, IC6.1.8, 17p) |
| Version | Cadence Virtuoso IC6.1.8 (verify with `hiGetBindKey` in CIW for other releases) |
| Status | 🟢 verified |
| Related | [01-14 VLS L FAQ & DRD Tips](vls_l_faq_and_drd_tips.md), [IC618 Verified Default Bindkeys](ic618_verified_bindkeys.md) |
| Updated | 2026-12-30 |

## 1. One-line Takeaway

This page unifies **IC6.1.8 default bindkeys** and a production-exported **`bk.il` (802 bindings across 21 contexts)**. Watch out for three pitfalls: **`F3` overridden by custom scripts (breaking option forms)**, **`Shift+S` having opposite meanings in Layout vs. Schematics vs. Palette**, and **external custom SKILL procs that fail if imported standalone**.

## 2. Interactive Full Keyboard Map (Fullscreen, Import `bk.il`, Bottom Popup & Right Inspector)

<VisualKeyboard />

## 3. Table Bindkey Explorer

<BindkeyExplorer />

## 3. High-Risk Cross-Context Conflicts

| Key | `Layout` | `Schematics` | `Palette` |
|---|---|---|---|
| `Shift+S` | `leHiSearch()` (Search) | `_schHiSave()` (Save) | `pteSaveLayerSet()` |
| `r` | `leHiCreateRect()` | `schHiRotate(t)` | — |
| `m` | `leHiMove()` | `schHiStretch()` | — |
| `5` | `leHiMarkNet()` | `schHiRouteFlightLine()` | Layer Set 5 |
| `g` | `leToggleGravity()` | `schHiFindMarker()` | — |
| `w` | `hiPrevWinView()` | `schHiCreateWire(0.0)` | `pteToggleWindowSynchro()` |

## 4. Three Pitfalls Before Importing `bk.il`

1. **`F3` override**: Custom `bk.il` may rebind `<Key>F3` to `leHiSaveACopy()`. Official default is `hiToggleEnterForm()`. Keep `F3` for option forms.
2. **External dependencies**: `!`, `#`, `$`, `@`, `[`, `]` invoke external custom procs or Calibre menus and error if not loaded.
3. **Save ≠ auto-load**: Add `load(...)` or `hiSetBindKey(...)` explicitly inside `~/.cdsinit`.

```skill
hiSetBindKey("Layout" "<Key>5" "leHiMarkNet()")
hiSetBindKey("Layout" "<Key>6" "leHiUnmarkNet()")
hiSetBindKey("Layout" "<Key>0" "leHiUnmarkNetAll()")
hiSetBindKey("Layout" "Shift<Key>S" "leHiSearch()")
hiSetBindKey("Layout" "Ctrl<Key>E" "leToggleDrdMode()")
hiSetBindKey("Layout" "<Key>F3" "hiToggleEnterForm()")
```
