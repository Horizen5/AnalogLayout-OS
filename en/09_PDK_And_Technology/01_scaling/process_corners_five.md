# Where the Five Process Corners Come From

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus/shortcuts and process values against your local Virtuoso/PDK version)
> **Source**: 2026-11-21 · 1:56 · Original link: https://www.douyin.com/video/7710452475119127842

## One-Line Takeaway

The five corners (TT/FF/SS/FS/SF) are conservative global-variation bounds: FF/SS sit past 4σ and 7σ, far more conservative than 3σ Monte Carlo; they exclude mismatch, so offset must be checked with a separate Monte Carlo run.

## Key Points

- Naming: First letter is NMOS, second is PMOS; F = fast, S = slow. FS means fast NMOS and slow PMOS.
- At the same bias, FF N/P currents are roughly +11% vs. TT and SS is roughly −11%. Across 1000 Monte Carlo runs, N and P currents form a tilted ellipse (correlation 0.36)—not perfectly correlated—so skewed FS/SF cases genuinely occur.
- Plotting the five corners onto the Monte Carlo scatter plot: FF/SS sit far outside the ellipse (over 4σ for NMOS, over 7σ for PMOS). None of the 1000 points fall outside the five-corner box → standard corners are more conservative than 3σ; this PDK includes separate global corners that sit right on 3σ.
- Measuring speed on a 5-stage ring oscillator: FF/SS shift speed by about 11%, whereas FS/SF shift by only ~1% (fast and slow cancel)—so FS/SF primarily probe N/P imbalance (such as inverter trip point).
- Corners contain no local mismatch: evaluating differential-pair or current-mirror offset requires a separate Monte Carlo simulation.

## Diagram

![Where the Five Process Corners Come From](../../../assets/dy/dy_04_image4.png)
