# 01-15 · Virtuoso Schematic Editor (VSE) Productivity Shortcuts

| Meta | Value |
|---|---|
| Entry ID | 01-15 |
| Evidence | `E3` (*Virtuoso Schematic Editor: Productivity Shortcuts*, IC6.1.8, 32p) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Mouse Drag Gestures (pp.6–7)

- `Shift` + drag from a pin: draw wire directly
- Drag instance/wire: **Stretch** (keeps connected)
- `Shift` + drag: **Copy**
- `Ctrl` + drag: **Move** (disconnects)

## High-ROI Shortcuts (pp.8–21)

- Array instances via `Rows`/`Columns` in Add Instance (p.8)
- `Space`: auto wire stubs (`schHiCreateWireStubs()`)
- `=`: toggle Schematic ↔ Symbol view
- `9`: Net Probe + save probe paths via Probes Assistant (pp.11–12)
- `dbSetAutoSave(t)` in `.cdsinit` for auto-save (p.13)
- Hold `Ctrl` while dragging assistants to prevent auto-docking (p.18)
- `~/.Xdefaults`: `Opus.editorBackground: white` (affects both Schematic & Layout, p.20)
