# Electrical Connectivity / Physical Connection / Naming System (Net / Pin / Label / Terminal / Layer / Hierarchy)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Version | ⚠️ To be confirmed → Q-001 (Connectivity display depends on Layout XL/GXL; pure Layout L environments do not display flight lines / net highlighting, though the terminology still applies) |
| Applicable PDK | Concepts are PDK-independent; **specific layer/purpose names, pin layers, via definitions, and min width/spacing/enclosure values** 🔶 strongly depend on the PDK → Q-004 |
| Evidence Source | General concepts of connectivity and layout data models (E3); diagrams are abstract geometric illustrations, not screenshots from this project; project-specific layer/purpose tables and pin naming conventions have not been obtained |
| Evidence Level | E3 (concepts and geometric criteria) / E5 (project-specific naming, unverified) |
| Verification Date | Unverified (conceptual layer reviewed; layer names and label conventions in this environment not checked) |
| Related Cases | [CASE-001](../../cases/CASE-001_mos_instance_grid.md) (abutment broken apart causing connectivity changes) · [CASE-003](../../cases/CASE-003_substrate_floating_and_shared.md) (substrate label displays VSS yet connects to another net, field observation unlocated) · Field observation "M4 fails to highlight" see [01-13](../../01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md) |
| Revision History | 2026-11-18 · Linked 01-13: "highlight net to check connectivity" in §9 depends on the Mark Net Via Layers configuration; missing rules cause collective failure; highlighting is indirect evidence and the extracted netlist remains the final criterion<br>2026-11-17 · Linked CASE-003 (field observation of mismatch between label and displayed net on substrate/tap); added a common error to §8<br>2026-11-17 · Initial draft · Established the three-layer separation of "Connection / Layer / Naming" and added geometric diagrams |

## 1. Name

Electrical Connectivity, Physical Connection, and Naming System

## 2. English Name and Abbreviations

Electrical Connectivity / Physical Connection / Net Name / Pin / Label / Terminal / Layer-Purpose / Hierarchy

## 3. Definition

In routing, the question "is it connected?" must be broken down into three independent statements:

- **Physical Connection**: Actual geometric contact (shapes on the same layer touching/overlapping, or upper/lower layers connected through vias).
- **Electrical Connectivity**: Belonging to the same net in the **connectivity database**.
- **Naming**: The **name** assigned to the connection by a net / pin / label / terminal; a name by itself does not create a connection.

> ⚠️ These three can fail in any combination: geometric contact with different nets → **Short**; same net with broken geometry → **Open**; wrong name → **Port / Net Mismatch** (see [07 Verification Check Categories](../../07_Physical_Verification/01_drc/verification_check_categories.md) §4.2 for error classifications).

## 4. How It Works

### 4.1 Seven Concepts, Three Layers

| Layer | Concept | What It Is | Determined By | Does Changing It Create a Connection? |
|---|---|---|---|---|
| **Geometry Layer** | **Physical Connection** | Same-layer shapes touching/overlapping; cross-layer connection via cut/via | Drawn geometry | **Yes** (this is the physical fact of being connected) |
| Geometry Layer | **Layer / Purpose** | Which layer and purpose a shape belongs to; plus cell hierarchy | Active drawing layer + hierarchy | No. Same layer does not imply same net; different layers can connect through vias |
| Geometry Layer | **Hierarchy** | Whether editing the top-level cell or inside a lower-level instance | Hierarchical design | No, but determines at which level a pin is visible |
| **Connectivity Layer** | **Electrical Connectivity / Net Connectivity** | Logically belonging to the same net | Schematic / connectivity update | Does not draw metal automatically; it only declares what *should* connect |
| Connectivity Layer | **Net Name** | Text identifier assigned to a net | Label / netlist / naming convention | **No**. Identical names do not guarantee connection, and connected shapes may temporarily lack a name |
| **Port Layer** | **Terminal** | Port object in schematic / connectivity belonging to a net | Schematic pin / symbol | Declares a port; does not create geometry |
| Port Layer | **Pin** | **Port figure** in layout: shape on a layer/purpose + associated net/terminal | Create Pin / Pin Placement | Combination of geometry + connectivity |
| Port Layer | **Label** | **Text** attached to a shape for naming/annotation | Manual or tool-generated | **Does not create a connection**; in some flows it participates in LVS port recognition, which is a "recognition clue", not a "connection" |

**In one sentence**:
> **Geometry determines whether shapes touch, connectivity determines whether they belong to the same net, and names only determine what they are called.**

### 4.2 Adjacent Shapes ≠ Electrical Connection (Simplest and Most Common Mistake)

```
Top view (same layer M1):

   ┌──────────┐        ┌──────────┐
   │  net A   │  gap   │  net B   │   ← Spacing left between two metal shapes
   └──────────┘  <->   └──────────┘      Physically open ⇒ Electrically open (OK)

   ┌──────────┬──────────┐
   │  net A   │  net B   │             ← Two metal shapes directly touch/overlap
   └──────────┴──────────┘              Physically connected ⇒ Short if nets differ

   ┌────────────────────────┐
   │   net A (one shape)    │             ← Two separate shapes on the same layer
   └──────────┘  ┌──────────┘              can belong to different nets:
   (left: net A) (right: net C)            "Same layer ≠ same net"
```

**Criterion**: Two separate shapes on the same layer/purpose are **unrelated by default** unless joined geometrically or connected through metal/vias. When the tool highlights a net, they will not light up together—that is the evidence.

### 4.3 Cross-Layer Crossing ≠ Short (Geometric Basis of Cross Routing)

```
Side view / stackup illustration:

        M2  ───────────────────   ← net B, horizontal
                (dielectric)
        M1  │                      ← net A, vertical
            │
   Overlap in top view, but dielectric separates them with no via ⇒ No short

        M2  ────────┬────────     ← Via added
        M1          │  ▣ via          ⇒ M1 and M2 physically connected
                    │                 If nets should be independent ⇒ Short
```

> **Cross Routing** (adjacent layers routed orthogonally, e.g., M1 vertical and M2 horizontal) works precisely because adjacent layers are insulated by dielectric. **Only a via (cut) establishes a cross-layer connection.** This is also the fundamental premise of handling Routing Congestion: a crossing is not a conflict; lacking a routing channel is.

### 4.4 Via Enclosure: Physical Connection Needs Full "Wrap-Around"

```
Top view (a via from M1 to M2):

   ┌─────────────────────┐
   │   M1 metal          │
   │      ┌─────┐        │   ← Via cut opening
   │      │ ▣   │        │
   │      └─────┘        │
   │   ↑ e ↑   e ↓       │   ← e = enclosure margin on all sides
   └─────────────────────┘

   If e is insufficient on any side: metal does not fully enclose the via
   → Reliability issue / DRC violation
```

**Enclosure** and **Extension** are not the same thing: the former requires wrapping around on all sides, while the latter specifies how far metal must extend in a particular direction. Both are **geometric quantities** defined by PDK rules; this knowledge base does not record numeric values (→ Q-004).

### 4.5 Relationship Between Pin / Label / Terminal

```
Schematic side                      Layout side
──────────────                      ───────────
terminal "IN"  ── net "IN"  ──┐     ┌─ pin figure (shape on M1 drawing)
                              ├─────┤   + label text "IN"
                              │     └─ associated with net "IN"
                              │
                              └── flight line (visible in XL/GXL):
                                  hint for logically same net, physically open
```

- **Terminal** is the port on the schematic/connectivity side; **Pin** is the figure on the layout side; **Label** is text naming a figure or net.
- **Placing a pin ≠ connecting it**: The core takeaway of [Fly Pin Placement](../06_pin_access/fly_pin_placement.md)—flight lines are driven by connectivity and disappear only when real metal is drawn.
- **Label text and terminal name must match character-for-character** (case, bus bits `<n>`, global suffix `!`); otherwise LVS reports a Port / Net Mismatch.

### 4.6 Mapping Routing Checklist Terms onto the Three Layers

| Routing Term | Layer | Summary |
|---|---|---|
| Net Connectivity | Connectivity | Logical relationship of what *should* connect |
| Pin Management / Fly Pin | Port + Connectivity | Positions existing pins; creates no new connections |
| Wire Width / Wire Spacing | Geometry | Line width and spacing, constrained by both DRC and current capability |
| Via Placement / Via Enclosure | Geometry | The only way to create a cross-layer physical connection |
| Multi-Layer Routing | Geometry + Layer | Uses inter-layer dielectric to enable crossings |
| Power / Signal Routing | Connectivity + Geometry | Classified by signal nature, not by metal layer |
| Cross Routing | Geometry | Orthogonal routing on adjacent layers; crossings do not short |
| Routing Congestion | Geometry + Planning | Insufficient channel space, not "wires touching" |
| Top-Level Routing | Hierarchy + Geometry | Inter-block interfaces; pin locations are inputs (→ Module 13) |

## 5. Why It Is Needed

- Thinking "it looks close, so it must be connected" is one of the costliest rookie mistakes: DRC does not verify net ownership, so only LVS catches it.
- Same name on different nets, different names on the same net, cross-layer crossings, and label typos—these four cases map to Open / Short / Port / Net Mismatch in reports, each requiring a completely different fix.
- Provides a unified conceptual foundation for subsequent entries in Module 05 (05-01 ~ 05-10) so each note does not invent its own terminology.

## 6. Applicable Scenarios

- Reading LVS Open / Short reports to decide whether to inspect geometry or names
- Cross-layer routing, placing vias, and checking enclosure
- Placing pins, matching labels, and aligning TOP-level interfaces
- Explaining why two crossing lines in top view do not short

**Not applicable for**: Evaluating wire current capacity (→ Module 06), evaluating matching quality (→ Module 04), or determining rule values (→ Module 09 / PDK documentation).

## 7. Practical Virtuoso / Calibre Workflow

> ⚠️ Only the inspection order is given here; menu paths vary by version → Q-001. Unreproduced paths are not recorded in this repository.

**Step 1 · Check connectivity before the canvas**: Highlight the target net (XL/GXL net highlighting / Net Tracer) to confirm what *should* be connected.

**Step 2 · Check physical geometry**: Display only the two relevant layers; verify same-layer contact, cross-layer vias, and sufficient enclosure around each via.

**Step 3 · Verify names**: Compare pin label text character-by-character against schematic terminal names (including bus bits and global suffixes).

**Step 4 · Check flight lines**: Still present = placed only, metal not yet drawn; gone = physically connected ([Fly Pin](../06_pin_access/fly_pin_placement.md)).

**Step 5 · Let LVS be the judge**: Map Open / Short / Port / Net Mismatch back to whichever step above failed.

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| Two metal shapes look close; assumed connected | Confusing "adjacent" with "touching" | Open; only exposed on bring-up |
| Two wires cross in top view; assumed shorted | Ignoring inter-layer dielectric | Wasted layout edits and unnecessary detours |
| Two separate shapes on the same layer; assumed same net | Treating "same layer" as "same net" | Missing wire, Open |
| Same name assumed connected | Treating Net Name as electrical connectivity | Especially error-prone across hierarchy / global nets |
| Pin placed; assumed connected | Confusing pin figure with real metal | Flight line remains, LVS reports unconnected port |
| Case mismatch between label and terminal name | Naming conventions not aligned | Port Mismatch |
| Cross-layer overlap without via; assumed connected | Forgetting the only cross-layer connection mechanism | Open |
| Via placed with insufficient enclosure on one side | Checking only whether a via exists | Unreliable connection / DRC violation |
| Hiding/filtering a layer and thinking a wire vanished | Mistaking display state for database content (see [LSW note](../../01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md)) | False Open diagnosis |
| Substrate/tap text reads `VSS` while highlight points to another net | Treating Label text as electrical connection, or unconfirmed display source (label? flight line? extracted netlist?) | Misdiagnosing as a wrong connection and editing blindly; must verify against extracted netlist (→ [CASE-003](../../cases/CASE-003_substrate_floating_and_shared.md), Q-069 / Q-070) |

## 9. Troubleshooting Method

1. **Classify first**: Is it "not touching" (geometry), "not on the same net" (connectivity), or "wrong name" (naming)?
2. **Geometry**: Isolate relevant layers → same-layer contact? via across layers? sufficient enclosure?
3. **Connectivity**: Highlight the net and verify everything expected lights up and nothing unexpected joins.
4. **Naming**: Compare label vs. terminal character-by-character.
5. **Hierarchy**: Confirm which cellview level is being edited; do not confuse top-level pins with lower-level instance terminals.
6. **Regression**: After edits, rerun DRC → LVS in order; do not rerun only the failing check.

## 10. Verification Method

| Check | Procedure | Pass Criterion |
|---|---|---|
| Physical connectivity | Isolate relevant layers; inspect contact / via / enclosure | Continuous geometry wherever a connection is intended |
| Electrical connectivity | Net highlight + flight line | Highlighted extent matches expectation; flight lines gone |
| No shorts | LVS | No Short / merged net errors |
| No opens | LVS | No Open errors |
| Correct ports | LVS + label comparison | Zero Port / Net Mismatch; exact character match |
| Geometric compliance | DRC (width / spacing / enclosure) | Clean under current deck (**≠ full sign-off compliance**, Discipline D1) |

## 11. PDK or Tool Version Differences

| Item | Difference | Tag |
|---|---|---|
| Layer / purpose naming | `M1 drawing` / `MET1` / pin layer names differ per PDK | 🔶 Q-004 |
| Min width, spacing, via enclosure values | Vary by process; **not recorded here** | 🔶 README §10 |
| Flight line / net highlight availability | Available in XL / GXL; absent in pure L | 🔷 Q-001 |
| Whether labels participate in LVS port recognition | Determined by LVS rule file / flow | 🔶 Q-063 |
| Global net naming (`!`, etc.) | Determined by netlist format and tool convention | 🔶 |
| Hierarchical port propagation | Differs across flows | 🟣 |

> **Boundary Statement**: This note describes **conceptual boundaries that hold across tools and PDKs**. All specific layer names, rule values, and port recognition behaviors vary by tool/PDK/company flow; **never extrapolate one process's layer names or one tool's display behavior to another environment**.

## 12. Related Links

- Internal: [Fly Pin Auto Placement (05-11)](../06_pin_access/fly_pin_placement.md) | [Module 05 Overview](../README.md)
- Internal: [Verification Check Categories and Error Types](../../07_Physical_Verification/01_drc/verification_check_categories.md) (Open/Short/Port/Net classification)
- Internal: [Verification Artifacts and Common Confusions](../../07_Physical_Verification/06_calibre_runset/verification_artifacts_and_confusions.md)
- Internal: [LSW Layer Panel and Display / Mapping / Definition Separation](../../01_Virtuoso_Operations/01_shortcuts_mouse/lsw_layer_panel_shift_click.md)
- Internal: [DIFF at Different Potentials](../../04_Layout_Optimization/03_isolation/diffusion_potential_isolation.md) (device-layer counterpart of "adjacent shapes ≠ electrical connection")
- Internal: [GLOSSARY §G Operational Terms / §I Commonly Confused Pairs](../../GLOSSARY.md) | [CASE-001](../../cases/CASE-001_mos_instance_grid.md)
- Internal: [CASE-003 Floating and Shared Substrate](../../cases/CASE-003_substrate_floating_and_shared.md) (field observation of label text ≠ net ownership)
- Internal: [04-15 Substrate Isolation and LVS Soft Connect](../../04_Layout_Optimization/03_isolation/substrate_isolation_soft_connect.md) (modeling connectivity on resistive well/substrate layers: soft connect)
- External: Project PDK layer-purpose table and routing rules chapter (⚠️ To be added → Q-004)
