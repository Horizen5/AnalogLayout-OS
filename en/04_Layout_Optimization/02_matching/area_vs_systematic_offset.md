# Why 4× Larger Area Cut Offset by Only 12%

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus/hotkeys and process numbers against your local Virtuoso/PDK version)
> **Source**: 2026-12-04 · 2:01 · Original link: https://www.douyin.com/video/7715263247074577704

## One-Line Takeaway

The area law `σ ∝ 1/√Area` still holds, but total offset does not come solely from the input pair: mismatch from the load pair refers back to the input with a gain factor of 0.86 and accounts for 70% of the variance — enlarging only the input pair lowers total offset to just 0.88×.

## Key Points

- Textbook rule: scale up transistor area by 4× and offset is cut in half (area law: mismatch `∝ 1/√Area`). Yet in simulation of a five-transistor op-amp, multiplying input-pair area by 4× reduced total offset by only 12% — what happened to cutting it in half?
- Offset has two sources: threshold-voltage mismatch and current-factor mismatch. The area law applies to each pair individually; however, op-amp offset also comes from the current-mirror load. The load pair's mismatch reflects to the input multiplied by the ratio of load transconductance to input transconductance — in this op-amp, that factor is 0.86, so load mismatch passes almost straight through to the input.
- DC mismatch variance breakdown: the two load transistors contribute 70%, while the input pair contributes only 30%. Across 1,000 Monte Carlo runs, increasing input-pair area by 4× reduced overall σ by only 4%. Enlarging only the input pair cuts its own contribution to 0.53×, leaving total offset at 0.88×.
- Better approach: **widen** the input transistors by 4× (not just grow area) -> total offset drops to 0.72× (higher input `gm` reduces the input-referred load contribution). Double the load transistor length -> drops to 0.70×. Doing both -> 0.44×, beating the halving promised by the naive area law. Trade-off: load transistor `Vds` rises, shrinking headroom left for the input pair.
- Pitfalls: mismatch analysis prints `3σ` by default — do not mistake it for `1σ`. Measuring with a source follower also injects roughly −7 mV of systematic offset. The area law is not wrong; focusing only on the input pair is — before shrinking offset, check which device dominates the budget.

## Diagram

![Why 4x larger area cut offset by only 12%](../../../assets/dy/dy_21_image21.png)
