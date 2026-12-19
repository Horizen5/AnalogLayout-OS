# Iterated Instances: I<0:7>

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus, bindkeys, and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-07 · 3:04 · Original URL: https://www.douyin.com/video/7716381372377566505

## TL;DR

Build a single stage as a subcircuit and name the top-level instance `I<0:7>` to represent eight instances with one symbol; if stage sizes differ across the chain, avoid forcing them onto a bus and place them separately at the top level.

## Key Points

- Iterated instance: when instantiating a subcircuit, name it `I<0:7>` so a single symbol represents 8 instances. Set the input net to `in,net<0:6>` (i.e., `in,net0-6`) and the output net to `net<0:6>,out` (i.e., `net0-6,out`) — 8 bits total on each side, mapping in order to the 8 instances: stage 0 outputs `net0`, stage 1 reads `net0`, automatically daisy-chaining all 8 stages. Swap in 7 inverter stages and loop the last output back to the input to form a ring oscillator.
- Per-instance sizing at top level: inside the subcircuit, set the transistor `W` to `pPar("W_in")` (written `PPar("W_in")` in the source notes) so it pulls the value from the parent instance. It will not appear on its own: open `CIW → Tools → CDF → Edit`, set **Scope** to `Cell`, enter the subcircuit library and cell, set **CDF Layer** to `Base`, add `W_in` with a default value under **Component Parameters**, and click **Apply**. Now pressing `Q` on each top-level instance shows `W_in` so each can hold its own value. Note: values passed via `pPar` do not trigger callbacks, so validate ranges manually; within a single device, use `iPar` to link one parameter to another (avoid circular references).
- Override supply per instance: inside the subcircuit, do not use a plain power symbol — use `VDD_Inherit` from the `Basic` library, normally connected to `VDD`. At the top level, select the instance that needs a different supply, press `Q` → **Add**, set **Name** to `VDDType`, **Type** to `Netset`, and **Value** to `VDD2`. After **Check and Save**, every `VDD_Inherit` inside that instance switches to `VDD2` without affecting other instances.
- Three techniques: angle-bracket naming for chains (`I<0:7>`) · `pPar` + CDF for per-instance sizing · `VDD_Inherit` + `Netset` for selective supply overrides.

## Diagram

![Iterated Instances I<0:7>](../../../assets/dy/dy_31_image31.png)
