# Multi-Finger Transistor Trade-off: Gate Resistance vs. Parasitic Junction Capacitance

> Source: Consolidated and archived from original layout technical note `N.03`.

## 1. Core Trade-off

A large W/L transistor must be split into multiple fingers (`multi-finger`):

- **Larger finger width**: Increases gate series resistance RC delay (the gate signal attenuates along the channel, degrading high-frequency gain).
- **Smaller finger width**: Increases finger count, adding more source/drain junction capacitance and shared boundaries, and fragmenting the layout.

## 2. Empirical Reference Table

| Finger Width (µm) | Gate Resistance | Junction Capacitance | Best Suited For |
|---|---|---|---|
| ≤ 2 | Low | Relatively High | High-frequency, RF signal paths |
| 2 - 5 | Medium | Medium | General-purpose analog |
| ≥ 5 | High | Low | DC / low-speed power devices |

> **Rule-of-Thumb Starting Point**: Analog transistors typically start at `2-5 µm` per finger. Connecting gate contacts on both ends (double-sided gate connection) further cuts gate resistance by half.
