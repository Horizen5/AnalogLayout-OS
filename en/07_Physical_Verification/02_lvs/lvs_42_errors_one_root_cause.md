# 42 LVS Errors Caused by a Single Mistake

> **Status**: 🟡 draft (compiled from public technical video notes; verify exact menus/hotkeys and process values against your local Virtuoso/PDK version)
> **Source**: 2026-12-09 · 2:03 · Original link: https://www.douyin.com/video/7717135368948059430

## One-Line Takeaway

Eight current-source unit cells and two output lines had one extra via at a crossing; deleting that single via cleared all 42 errors at once. Many reported errors ≠ many distinct bugs.

## Key Points

- Scenario: in Calibre, 8 identical current-source unit cells are arrayed in a row with two output lines running across them. One extra via placed at their crossing caused LVS to report 42 errors, with 16 switch transistors flagged as missing instances.
- Removing that single via made all 42 errors vanish simultaneously—there was only one root cause.
- Why one via explodes into dozens of errors: once the two lines short together, every cell's two switches share both their sources and drains, leaving only their gates distinct. Before comparison, Calibre reduces/packs this parallel structure; the reduced structure does not exist in the schematic, so the entire row of switches fails to match.
- Debugging order: (1) **Extraction report** — check `short circuit`, which lists both net names and coordinates (labels may be attached at misleading spots, so verify whether the metal truly shorts); (2) **Top two tables in the main LVS report** — fewer layout nets than schematic nets indicates a **short**, more layout nets indicates an **open**; (3) **Nets and devices** — read from the first entry down and focus on familiar net names (e.g., `net7`), since most subsequent entries are cascading fallout; (4) **Property/parameter errors (W/L)** — always leave these for last.
- Masked bugs: another transistor had an incorrect channel length, which did not even show up until the via short was fixed. Always resolve shorts first, then recheck parameters.

## Diagram

![42 LVS Errors Caused by a Single Mistake](../../../assets/dy/dy_50_image50.png)
