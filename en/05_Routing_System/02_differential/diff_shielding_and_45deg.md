# Differential Routing: Shielding, Length Matching, and 45° Bends

> Source: Archived from original layout technical note `N.02`.

## 1. Shielding

Run ground shields on both sides of sensitive differential pairs, and add grounded metal on the layers above and below to convert coupling capacitance from nearby aggressor nets into capacitance to ground—symmetrical common-mode coupling can then be rejected by downstream stages.

## 2. Length Matching and Symmetry

Route both traces in parallel, on the same layer, with the same width, identical number of bends, and identical via counts (every via contributes resistance and capacitance). Parasitic asymmetry translates directly into timing and gain mismatch.

## 3. 45° Bends

At a 90° corner, the effective wire width spikes (diagonal length ≈ `1.414×` width), causing a local characteristic impedance drop and radiation. Always use 45° or curved bends on high-frequency paths to keep the effective width constant before and after the corner.

> **Note · 90° Corners**: Besides impedance discontinuities, charge concentration at sharp corners also increases antenna-effect risk—enable 45° routing constraints directly in the tool for high-frequency and clock paths instead of fixing corners manually afterward.
