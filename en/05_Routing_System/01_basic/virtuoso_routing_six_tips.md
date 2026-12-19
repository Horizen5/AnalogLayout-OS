# Layer Switching, Width Changes, and Finishing: Six Virtuoso Routing Tips

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus/shortcuts and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-15 · 2:36 · Original link: https://www.douyin.com/video/7719469011028741418

## One-Line Takeaway

All six techniques live inside the routing command: switching layers, cycling via alignment, scrolling to resize width, snapping to pin width, auto-finishing, and routing buses together—all available in Layout XL and above.

## Key Points

- One-key layer switch: Press `P` to start routing; `Ctrl-Shift-Q` goes up one layer, `Ctrl-Shift-A` goes down one layer, with vias dropped automatically; `Ctrl-Shift-E` jumps directly to the flight line target's layer.
- Via alignment: While a via follows the cursor, hold `Ctrl` and scroll to cycle through alignment positions before clicking to place.
- Resize width on the fly: `Ctrl+Shift` + scroll wheel widens/narrows the active wire segment without opening a form; also works for buses and wire styles.
- Match pin width: With smart snapping enabled, approaching a pin highlights an edge and adopts its width; `Ctrl+Space` cycles nearby edges, and `Ctrl-L` locks the width (press again to clear).
- Auto-finish: Mid-route, press `Ctrl-Shift-V` to hand off from the current wire tip to the point-to-point router to connect automatically to the nearest target.
- Bus routing: `Ctrl-Shift-X` launches wires together from selected pins; `Ctrl-Shift-G` compacts to min spacing (press again to spread); `Ctrl-Shift-Z` switches which wire tracks the cursor; press `Enter` to finish.

## Diagram

![Layer Switching, Width Changes, and Finishing: Six Virtuoso Routing Tips](../../../assets/dy/dy_44_image44.png)
