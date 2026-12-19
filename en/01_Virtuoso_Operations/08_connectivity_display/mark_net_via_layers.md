# Mark Net Highlighting and Via Layers: Why M4 Fails to Light Up and Adding a Via Rule Fixes It

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Version | ⚠️ TBD → Q-001; screenshot panel layout follows IC6.1.x style → Q-089 (menu path `Connectivity → Nets → Mark`, IC61x; invoke options with `F3`) 🔷 |
| Applicable PDK | ⚠️ TBD → Q-004; the **Via Layers** list is **seeded from the techfile** and changes with PDK layer names/connectivity definitions 🔶 |
| Evidence Source | On-site user screenshot + verbal notes (2026-11-18: "M4 will not highlight; senior engineer said to add a via"; screenshot shows `MarkNet Options → Via Layers`); mechanism cross-checked against Cadence Community posts (Andrew Beckett) and public `marknet.tf` configuration guides |
| Evidence Level | E1 (panel state in screenshot, user-reported "add a via" workflow); E3 (Mark Net propagates via shapes, Via Layers seeded from techfile, editable via `F3` — Cadence engineer replies); E5 (generalizing "adding this entry always lights up M4" — not yet reproduced locally, excluded from conclusions) |
| Verification Date | Unverified (whether M4 reliably highlights after adding the rule and whether LVS extraction is unaffected await read-back → Q-086 / Q-088) |
| Related Cases | — (mechanism is clear with no unresolved failure mode; per repository discipline no new CASE is created; field notes logged in §4.3) |
| Revision History | 2026-11-18 · Initial draft · Separated user screenshot/verbal report (E1) from official mechanism (E3); core distinctions: "highlight not lighting up ≠ electrical open" and "Via Layers rule ≠ physical via geometry"; open items tracked as Q-085~Q-089 |

## 1. Name

Mark Net Highlighting and Via Tracing Layers

## 2. English Name and Abbreviations

Mark Net; Via Layers used by Mark Net; `Connectivity → Nets → Mark`

## 3. Definition

**Mark Net** is the layout viewer tool that highlights all shapes connected to the shape you click. **Via Layers** is its option table specifying, entry by entry, which via/contact layer is allowed to carry the highlight between any two routing layers.

In one sentence: **how far the highlight can travel is dictated by the Via Layers "inter-layer pass" table**; any vertical transition missing from that table blocks highlight propagation.

## 4. How It Works

### 4.1 Mark Net Propagates by Shapes, Not Database Connectivity

Cadence engineers state this plainly on the official forums:

- *"Mark Net does not require any connectivity in the database."*
- It simply *"looks at the shapes"* — walking touching/overlapping shapes layer by layer with minimal intelligence.

Contrast this with [05-12 Electrical Connectivity / Physical Connectivity / Naming System](../../05_Routing_System/01_basic/connection_vs_naming.md), where geometry decides physical contact and connectivity decides net membership:

> **Mark Net follows the "geometry/shape" path, whereas LVS follows the "extraction + connectivity" path.** The two paths operate independently and can agree or disagree — which is the core trap of this topic (§4.4).

### 4.2 Via Layers Act as Inter-Layer Passes

Mark Net propagates across same-layer shapes automatically. To jump **between layers** (`M3 → V3 → M4`), it must know which via layer connects those two metals. That rule comes from the **Via Layers** table:

| Triplet | Meaning |
|---|---|
| `(M2) (V2) (M3)` | Highlight may propagate between `M2` and `M3` through `V2` |
| `(M1) (V1) (M2)` | Highlight may propagate between `M1` and `M2` through `V1` |
| `(M3) (V3) (M4)` | Highlight may propagate between `M3` and `M4` through `V3` |

- Each triplet has an independent **Enable** checkbox: **if unchecked, highlighting cannot cross through it.**
- The table is **seeded from the techfile**: whatever stack connections are defined in the PDK techfile normally populate here. Switching PDKs or attached technology libraries can change the table (🔶 Q-004).

### 4.3 Why M4 May Fail to Highlight

Putting the mechanism together explains the reported symptom (**mechanism is E3; the exact local root cause still awaits reproduction**):

```
Click M3 to highlight → tool propagates along M3 shapes
                      → attempts to jump to M4, but Via Layers lacks (M3)(V3)(M4)
                         (or entry exists but Enable is unchecked)
                      → highlight stops at M3 → "M4 does not light up"
```

When a senior engineer says "you can add a via", the corresponding UI action is: in `MarkNet Options → Via Layers`, **add `(M3)(V3)(M4)` and enable it** (or press `F3` → **Select Via Layers** to check it manually), permitting highlight propagation through `V3` to `M4`.

> ⚠️ Terminology clarification: "add a via" here means **adding a highlight-propagation rule allowing traversal through V3**, **not placing a physical V3 via geometry in the layout**. The two are completely different — see §4.4 and §8. Confirm with the mentor/user which action was actually meant (Q-085).

### 4.4 Three Boundaries You Must Keep Separate (Core Value of This Note)

| Boundary | Explanation | Consequence of Confusing Them |
|---|---|---|
| **Highlight stops ≠ electrical open** | Via Layers only governs whether display highlighting crosses layers; it edits neither database nor connectivity | M4 staying dark may merely mean highlighting lacks permission to cross — **never** conclude M3/M4 is electrically open from highlight alone; conversely, lighting up does not guarantee LVS passes |
| **Via Layers rule ≠ physical via placed** | Adding `(M3)(V3)(M4)` only gives a viewer tool permission to trace; without physical `V3` geometry in the layout, the connection remains physically open | Assuming "rule added = connected" leads to skipping required physical vias or LVS |
| **Mark Net tracing ≠ LVS connectivity extraction** | Mark Net uses shapes + Via Layers; LVS is driven by rule-deck connectivity definitions | Highlighting is **indirect evidence** only; the final authority is LVS / extracted netlist (see 07-11) |

> Same discipline as [04-15 Soft Connect](../../04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md): **"tool display shows lit/pass" ≠ "physically correct"** (Discipline D1). Highlighting is an inspection aid, not a verification signoff.

### 4.5 Why Certain Contact Combinations Are Left Unchecked

In the screenshot, `(AA)(CT)(M1)`, `(GT)(CT)(M1)`, and `(P2)(CT)(M1)` (active/poly through `CT` to `M1`) are **unchecked**, while metal-to-metal entries `(M2)(V2)(M3)`, `(M1)(V1)(M2)`, and `(M3)(V3)(M4)` are checked.

Cadence engineers commonly recommend **turning off contact entries to diffusion/active to avoid flooding the entire substrate/active region into one giant highlight** (e.g., disabling `NP`/`PP`/`CO` to prevent highlighting the substrate). This mirrors the issue in [04-13 DIFF at Different Potentials](../../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md), where continuous active regions are easily misread as a single node.

> Why those three rows are unchecked in this project (PDK default vs. manual edit) is unconfirmed → Q-087.

## 5. Why It Matters

- **Trace routing quickly**: Analog nets frequently jump across multiple metal layers; Mark Net is the fastest visual net tracer.
- **Inspect connectivity scope**: Checking whether a net covers all intended shapes and nothing extraneous (troubleshooting steps in 04-13 / 04-12 rely on highlighting).
- **Hidden dependency**: Because those workflows trust highlighting, **an incomplete Via Layers table breaks all highlight-based checks at once** — the most important gap this entry closes.

## 6. Applicable Scenarios

| Scenario | Suitable? |
|---|---|
| Click a shape to quickly trace its net across layers | ✅ Primary use |
| Debug why a net highlight stops halfway or misses one layer | ✅ Exact scenario of this note |
| Prove electrical connectivity or replace LVS | ❌ Indirect evidence only; authority is LVS / extracted netlist |
| Check whether a via passes DRC | ❌ Belongs to 07 DRC, not highlighting |
| Team maintains a shared `marknet.tf` / constraint group | 🟡 Prefer team configuration over ad-hoc manual edits (§7 Step 5, Q-089) |

## 7. Practical Operations in Virtuoso / Calibre

> ⚠️ Menu paths vary by version (Q-001 / Q-089); steps below reflect typical IC61x paths — **confirm locally before promoting to team SOP**.

**Step 1 · Start Mark Net**
- Goal: highlight the target net.
- Action: `Connectivity → Nets → Mark` (IC61x), then click the target shape.
- Check: which layers light up and which layer stops the highlight.

**Step 2 · Open Options Form**
- Goal: inspect or edit inter-layer propagation rules.
- Action: before clicking a shape, press `F3` to open `MarkNet Options` (official reply confirms `F3` edits "Via Layers used by Mark Net"). The screenshot shows four tabs: `Options`, `Via Layers`, `Connected Layers`, and `Stop Layers`.
- Check: confirm you are on the `Via Layers` tab.

**Step 3 · Inspect the Target Via Triplet**
- Goal: verify whether the transition is allowed.
- Action: look for `(layer1)(viaLayer)(layer2)` in the Via Layers list — here `(M3)(V3)(M4)`.
- Check: does the row exist, and is **Enable** checked? In the screenshot, the row **already exists and is checked**.

**Step 4 · Add a Missing Rule When Needed**
- Goal: supply a missing vertical transition rule.
- Action: under **Add Via Layers**, enter `layer1=M3`, `viaLayer=V3`, `layer2=M4` (already populated in the screenshot) and click **Add**, or check entries manually via **Select Via Layers**.
- Check: the new row appears in the list with **Enable** checked. → This matches the mentor's "add a via" advice (Q-085).

**Step 5 · Persist Configuration (Optional, Requires Team Approval)**
- Goal: avoid re-adding rules every session.
- Action: Cadence forum guidance outlines two paths: (1) put connectivity rules in `layerRules/viaLayers` inside a techfile snippet (public tutorial example: `layerRules(viaLayers((metal1 via metal2)))`, merged with the techfile on load); (2) define `validVias` / `validLayers` in a constraint group paired with `cdsenv`. **Both affect shared technology setup — get PDK/CAD lead approval first** (Q-089); never edit the techfile unilaterally.

**Step 6 · Read Back and Verify**
- Goal: confirm the fix works with no side effects.
- Action: re-run Mark Net on `M3` → check whether `M4` highlights; then run LVS / connectivity verification on that net to cross-check (Q-086 / Q-088).
- Check: highlight scope matches LVS. If it highlights cleanly yet LVS reports an open, physical via geometry is missing and must be added (§4.4).

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| M4 does not highlight; assuming M3/M4 is open | Via Layers lacks `(M3)(V3)(M4)` or it is unchecked, blocking trace across `V3` | False open diagnosis and unnecessary edits when only display config was incomplete |
| Adding the Via Layers rule and assuming "now it is connected" | Confusing viewer rules with physical geometry | Layout still lacks physical `V3` → LVS stays open and tape-out fails (§4.4) |
| Highlight floods across the entire substrate/active area | Contact entries to diffusion/poly are enabled | False full-chip short diagnosis; turn off those CT entries per §4.5 |
| Highlight behaves differently across projects/colleagues | Via Layers seeded from different techfiles, or different LSW Info / constraint groups loaded | False alarm about corrupted data; align techlib and config first (Q-004 / Q-089) |
| Using Mark Net instead of LVS to sign off connectivity | Confusing viewing with verification | Highlight looks connected while LVS fails (or vice versa); authority must be the extracted netlist |

## 9. Troubleshooting (When a Layer Fails to Highlight)

Follow in order:

1. **Identify the target**: record which net and which layer fail to light up, plus exact reproduction steps (Q-086).
2. **Locate where highlighting stops**: stops on a lower metal → suspect missing inter-layer rule; nothing lights up at all → suspect selection/display state (check `visible`/`selectable` in [LSW Note](../01_shortcuts_mouse/lsw_layer_panel_shift_click.md)).
3. **Press `F3` → `MarkNet Options → Via Layers`**: confirm whether `(M3)(V3)(M4)` exists and has **Enable** checked.
4. **Check techfile seeding**: confirm whether the triplet exists in the technology connectivity definition or was lost across libraries/PDKs (Q-004 / Q-087).
5. **Re-test after adding rule**: click `M3` again and check if `M4` lights up.
6. **Cross-check with LVS**: run connectivity verification on the same net and compare against highlighting (Q-086 / Q-088). **Only conclude "correctly connected" when both agree.**
7. **Check physical geometry**: if highlighting works yet LVS still reports open → physical `V3` geometry is missing; place the real via now.

## 10. Verification Methods

| Method | What to Inspect | Pass Criterion |
|---|---|---|
| Mark Net highlight | Click `M3`: does `M4` highlight across the expected region? | Via Layers rule works; display-level evidence only |
| LVS / extracted netlist | `M3`/`M4` connectivity for that net | **Final criterion**: LVS clean (zero errors under current deck) |
| Geometry inspection | Does a physical `V3` exist with legal enclosure? | Separates "rule permits tracing" from "geometry exists" |
| Cross-config comparison | Behavior after switching techfile / constraint group | Confirms configuration origin (Q-089) |

> Per Discipline D1: state "LVS reports zero errors under the current deck", never "fully compliant".

## 11. PDK or Company Flow Differences

| Item | Difference | Tag |
|---|---|---|
| Layer names & stack | Naming of `(M3)(V3)(M4)` varies by PDK; some use `via1`/`via2` | 🔶 Q-004 |
| Techfile seeding | Which via triplets exist and start enabled depends on techlib connectivity definitions | 🔶 Q-004 / Q-087 |
| Menus and tabs | `Connectivity → Nets → Mark`, `F3`, and the four option tabs vary by release | 🔷 Q-001 / Q-089 |
| Team configuration method | Ad-hoc rules vs. `marknet.tf` vs. constraint groups depends on company flow | 🟣 Q-089 |
| Individual techfile edits | Typically forbidden; maintained centrally by PDK leads | 🟣 Q-089 |

## 12. Related Links

- Internal: [05-12 Electrical Connectivity / Physical Connectivity / Naming System](../../05_Routing_System/01_basic/connection_vs_naming.md) (geometry / connectivity / naming separation)
- Internal: [04-13 DIFF at Different Potentials](../../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md) (prerequisites for highlight-based connectivity checks)
- Internal: [04-12 Nwell Potential Isolation for MOS Capacitors](../../04_Layout_Optimization/03_isolation/nwell_potential_isolation.md) (using net highlight to check merged wells)
- Internal: [04-15 Substrate Isolation and LVS Soft Connect](../../04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md) ("tool display pass ≠ physically correct", Discipline D1)
- Internal: [07-11 Verification Artifacts and Eight Common Confusions](../../07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md) (LVS pass vs. layout quality)
- Internal: [LSW Layer Panel](../01_shortcuts_mouse/lsw_layer_panel_shift_click.md) (`visible`/`selectable` and display state)
- Internal: [GLOSSARY.md](../../GLOSSARY.md) (`Mark Net` / `Via Layers` / `Net Highlight` terms)
- Internal: [OPEN_QUESTIONS.md](../../OPEN_QUESTIONS.md) Q-085 ~ Q-089
- External: Cadence Technology Forums (Andrew Beckett replies on Mark Net / `F3` / Via Layers / `validVias`); public `marknet.tf` `layerRules(viaLayers(...))` setup tutorials (E4, directional reference only — not this project's config)
