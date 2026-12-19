# How Many Vias to Drop: Current, Resistance, and Reliability

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus/shortcuts and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-11 · 2:34 · Original link: https://www.douyin.com/video/7717986570896264483

## One-Line Takeaway

Size via counts by three accounts: datasheet current limit (only 0.18 mA per via at 125°C), resistance at current-mirror sources (4.5 Ω per via), and redundancy if one fails (double vias over single vias); matched transistor pairs must be identical on both sides.

## Key Points

- Current: Single-via limits are 0.58 mA at 85°C, 0.28 mA at 110°C, and 0.18 mA at 125°C. At 1 mA, one via already fails at 85°C, and 125°C requires 6 vias. A 1 µm metal line can carry 2.09 mA, matching 4 vias—often the metal is wide enough while vias are the bottleneck.
- Resistance: One via is 4.5 Ω; two stacked layers are 9 Ω. Adding 3.4 Ω at a current-mirror source with gm/Id = 10 at 1 mA causes an estimated ΔI/I ≈ 3.4% (measured −3.7%); stacking two via layers on the ground path drops it by 7%.
- Placing identical vias on both sides cancels mismatch and avoids losing output current—via count and placement on matched devices must be symmetric.
- Reliability: A single open via breaks the net; with double vias, one failure leaves the connection intact. Auto-routers include a single-to-double-via conversion step; when routing by hand, always place two vias where space allows.
- Count stacked vias per layer: every layer in the stack must have enough vias; overall capability equals the weakest layer (four vias below and one via above = effective capacity of one).

## Diagram

![How Many Vias to Drop: Current, Resistance, and Reliability](../../../assets/dy/dy_51_image51.png)
