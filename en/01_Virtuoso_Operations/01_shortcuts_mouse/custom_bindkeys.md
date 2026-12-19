# Binding Custom Shortcuts (Bindkeys) in Virtuoso

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-15 · 2:47 · Original URL: https://www.douyin.com/video/7719351368363920675

## TL;DR

Every menu action is backed by a SKILL command: capture the command with Log Filter first, bind it in Bindkeys, and load it from `.cdsinit` so it persists across sessions.

## Key Points

- Capture the command: CIW → Options → Log Filter, check **Accelerated input**, and click OK. Then click the menu item you want to bind — a new SKILL command appears in the CIW, which is the command behind that menu item (it is also recorded as the last line in `CDS.log` under your home directory).
- Bind the key: CIW → Options → Bind Keys, select the application on the left (`Layout`, `Schematics`, etc.), click **Add Binding**, press the desired key (e.g., `F8`), double-click the **Command** cell to paste the command, and click **Apply**. A prompt pops up if the key is already occupied.
- Persist it: click **Save** to save the bindings to a file — note that saving alone does not make it auto-load next time; you must add a `load` call in `.cdsinit` to source that file. Alternatively, skip the form and write `hiSetBindKey` directly in `.cdsinit`, one line per key.
- Run multiple commands with one key: separate commands with a single space (this is how the default `Shift+F11` works: toggling both toolbars and assistant panels). If the command string exceeds 511 characters, wrap it in a SKILL `procedure` and assign the procedure name to the key.
- Verify the binding: reopen the menu and check whether your key appears to the right of the command. Even if it does not show up, the binding can still work, but any mismatch in spacing or capitalization prevents the label from displaying — so copying the command verbatim from the CIW is safest.
- Check before choosing a key: type `key` plus a letter in **Search** to list all `Shift` / `Control` combinations for that letter at once. Avoid overwriting `F1`, `F3`, `F4`, `F11`, and `F12`; avoid pairing `Alt` with letter keys; write the comma key as `comma`.

## Diagram

![Binding Custom Shortcuts in Virtuoso](../../../assets/dy/dy_43_image43.png)
