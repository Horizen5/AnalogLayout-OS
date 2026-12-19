# Why Does a Layout Trigger an "Antenna Effect" Violation?

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus/hotkeys and process values against your local Virtuoso/PDK version)
> **Source**: 2026-11-25 · 1:47 · Original link: https://www.douyin.com/video/7712046376284114210

## One-Line Takeaway

During plasma etching, metal lines act like antennas collecting charge from the plasma; if a line is connected only to a gate and not to any source/drain diffusion, that charge can only discharge through the thin gate oxide, damaging the transistor.

## Key Points

- Chips are fabricated layer by layer: plasma is used to etch metal and vias. A metal line being patterned collects charge from the plasma—the longer the line or the larger its area, the more charge it accumulates, just like an antenna.
- If the line connects only to transistor gates and has not yet been connected to any source/drain, the charge has no alternate escape path: voltage builds up until it discharges through the thin gate oxide → degrading the oxide, shifting transistor characteristics, shortening device lifetime, or causing catastrophic breakdown in the worst case.
- The design rule checks the **antenna ratio**: the area of metal connected to the gate (without a diffusion discharge path) divided by the gate oxide area, with a separate upper limit per metal layer.
- Fix 1 · **Metal Jumper**: break the long metal line close to the gate and route a short hop up to a higher metal layer. During etching of the lower layer, only a short stub is attached to the gate; by the time the upper layer reconnects the two segments, the lower layer is already etched and covered by dielectric, so it no longer collects charge.
- Fix 2 · **Reverse-Biased Antenna Diode**: during etching, charge drains safely through the diode (which turns on/breaks down before the gate oxide without damaging the junction). During normal circuit operation, the diode remains reverse-biased and inactive, at the small cost of extra parasitic capacitance.

## Diagram

![Why Does a Layout Trigger an Antenna Effect Violation](../../../assets/dy/dy_09_image9.png)
