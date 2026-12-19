# Layout Sign-off Checklist (12 Items)

> Source: integrated and archived from original layout technical note `N.05`. The main site `notes.html` provides an interactive version with local progress persistence.

1. [ ] All pins have `input` / `output` / `power` attributes and directions defined
2. [ ] No floating metal; any unavoidable leftovers are labeled `no_connect`
3. [ ] Every isolated substrate / well island has a DC bias tie path
4. [ ] Critical matched pairs: common-centroid + dummy ring + cross-coupling complete
5. [ ] Double guard rings are closed; inter-power-domain spacing meets latch-up rules
6. [ ] ESD device spacing and discharge paths satisfy latch-up / ESD rules
7. [ ] Antenna rules clean (jumpers / diodes cover all gate nets)
8. [ ] Metal density meets spec on every layer; dummy fill does not cover matched regions
9. [ ] Power grid current-carrying capacity derated by `1.5×`; via array counts verified
10. [ ] Sensitive nodes (`Vctrl` / `Vbe` / feedback) are shielded and routed away from clocks
11. [ ] Labels / net names are complete; PR boundary is placed
12. [ ] DRC / LVS / ERC clean, with waivers archived and traceable

> **Companion Tool**: Via array counts can be checked directly using the metal current-capacity estimator in `layout-tools.html` on the main site.
