# Bondwire Inductance: Stop Blindly Estimating at 1 nH/mm

> **Status**: 🟡 draft (compiled from public technical video notes; verify specific menus/shortcuts and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-16 · 3:06 · Original link: https://www.douyin.com/video/7719718885162880299

## One-Line Takeaway

HFSS simulation shows a 1 mm gold wire is about 0.63 nH; inductance is defined over the entire current loop, approaching 1 nH/mm only when the return ground is far away. Two wires in parallel do not cut inductance in half, and lowering the loop height helps more than shortening the wire.

## Key Points

- Single wire (25 µm gold): lengths of 0.5 / 1 / 2 / 3 mm correspond to 0.27 / 0.63 / 1.30 / 1.99 nH (0.54–0.66 nH/mm). Estimating at 1 nH/mm overestimates by 50%–80%, with the error getting worse for shorter wires.
- Inductance belongs to the full loop: signal out, ground back. The closer the ground return, the stronger the magnetic flux cancellation. Moving the ground plane 400 µm farther away raises a 1 mm wire from 0.63 nH to 0.83 nH (+30%). The "1 nH/mm" rule of thumb assumes a very distant return path.
- Two wires in parallel do not halve inductance: at 50 µm center-to-center pitch the inductance is 1.5× half of a single wire; at 100 µm it is 1.34×; even at 400 µm it is still 8% higher—mutual inductance between same-direction currents prevents ideal halving.
- Loop height: keeping pad and lead positions fixed, increasing loop height from 100 → 400 µm lengthens the wire by +42% but boosts inductance by +65%, because loop area grows faster than wire length.
- Wire diameter: shrinking 25 → 18 µm increases inductance by +10%; thickening 25 → 33 µm lowers it by −10%.
- To minimize inductance: keep wires short and loop height low; use multiple parallel wires for power and ground, space them apart, and place return grounds close by.

## Diagram

![Bondwire inductance: stop blindly estimating at 1 nH/mm](../../../assets/dy/dy_52_image52.png)
