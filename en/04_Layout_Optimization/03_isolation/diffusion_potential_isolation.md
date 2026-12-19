# DIFF at Different Potentials (Conceptual Boundaries Between DIFF / OD / Active / Implant / Well / STI)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Versions | ⚠️ TBD → Q-001 (conclusions are at the device/process level; tools only reflect them through layer definitions and LVS checks) |
| Applicable PDK | 🔶 Strongly dependent: minimum DIFF spacing, STI width, N-well/P-well spacing, and DNW availability → Q-004 |
| Evidence Source | Terminology mapping and structural meaning: general device physics + this library's synthesis of layout layer definitions (E3); "a continuous active area forms a single node" is inferred from the layout data model without silicon/implant measurements (E5); PDK numerical values not yet obtained |
| Evidence Level | E3 (concepts and structural criteria) / E5 (process-specific values and failure thresholds) |
| Verification Date | Unverified (physics/concept level reviewed; project PDK rules not yet checked) |
| Related Cases | [CASE-003](../../cases/CASE-003_substrate_floating_and_shared.md) (field observation of floating/shared substrate and inconsistent label display, 🔴 unresolved) |
| Revision History | 2026-11-18 · Net highlighting in §4.2 depends on Mark Net `Via Layers` configuration; missing inter-layer rules cause missed connections → [01-13](../../01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md)<br>2026-11-17 · Linked CASE-003 (field observation of "graphics/labels ≠ electrical connectivity" in a substrate context)<br>2026-11-17 · Added N+/P+ diffusion, relationship between N-well/P-well and DIFF, and four criteria for graphics ≠ electrical connectivity in §4.5<br>2026-11-17 · Initial draft · Clarified that "well isolation" and "active-area isolation" use two distinct sets of criteria |

## 1. Name

DIFF Isolation for Different Potentials (Active-Area Potential Isolation)

## 2. English Name and Abbreviations

Diffusion / Active / OD (Oxide-Defined) Potential Isolation

## 3. Definition

**DIFF (= OD = Active) is the silicon region where devices are formed.**

One continuous piece of silicon = one electrical node, whose potential is determined by the **contacts and metal connected to it**.

Therefore: **two DIFF regions that require different potentials must not be merged into a single continuous shape in layout.**

> ⚠️ Key difference from N-well (the entire reason this document exists):
> **DIFF is geometrically cut by STI (Shallow Trench Isolation); N-well is not cut by STI—STI cannot sever a well.**
> Applying "active regions can be isolated this way" to "wells can also be isolated this way" is the most frequent conceptual error in this module.

## 4. Operating Principle

### 4.1 Clarifying the Six Terms First (Core of This Section)

| Term | Alias / Common Name | What It Actually Is | Geometry or Potential | Effect of Changing It |
|---|---|---|---|---|
| **DIFF / OD / Active** | Active area | The **remaining silicon** after STI trenches are etched; device source/drain/channel all live here | **Geometry** (a piece of silicon) | Determines where the device is and how large it is |
| **N+ Implant** | N-type implant | Converts the silicon to n-type (NMOS S/D, N-well tap, NPN emitter/collector) | **Type** (not potential) | Changes device/region type; does not determine which net it connects to |
| **P+ Implant** | P-type implant | Converts the silicon to p-type (PMOS S/D, P-sub tap, PNP) | **Type** | Same as above |
| **Nwell / Pwell** | N-well / P-well | The **well** carrying the body potential; deeper than DIFF | **Potential domain** | Determines what the body connects to; merged wells = shorted bodies |
| **STI** | Shallow Trench Isolation | Oxide-filled isolation trenches formed by etching away silicon | **Geometric cut** | Slices active area into mutually insulated islands |
| **Contact** | Contact hole | Connection from silicon → metal | **Potential assignment** | Determines which net this silicon belongs to |

In one sentence:

> **Implant decides "what it is," DIFF decides "where it is and how big," Contact decides "what it connects to," STI decides "who it is separated from," and Well decides "what potential the body sits at."**

**Terminology note**: **N+ diffusion / P+ diffusion** are not two separate layout layers; they are the result of **the same geometry layer (DIFF) + different implant masks**:

| Term | Actual Composition | Typical Usage |
|---|---|---|
| **N+ diffusion** | DIFF + `N+ implant` | NMOS source/drain, **N-well tap** (n+ contact) |
| **P+ diffusion** | DIFF + `P+ implant` | PMOS source/drain, **P-sub / P-well tap** (p+ contact) |

**Role of Contact**: A contact opens a hole on active area (or poly) and fills it with metal, connecting "that piece of silicon" to a metal layer, which then routes out according to its net. Therefore, **DIFF only provides "places where a connection can be made"; contact + metal determine which net it belongs to.** That is also why placing two contacts tied to different nets on the same continuous DIFF creates an immediate short (§4.2).

**Relationship between N-well / P-well and DIFF**: A well is a deeper doped region carrying the body potential; DIFF consists of silicon islands at the surface of the well (or substrate) bounded by STI. **A single N-well can contain multiple DIFF islands at different potentials** (such as a PMOS source and drain), whereas the well itself can have only one potential. This layering is the foundation of [N-well Potential Isolation](nwell_potential_isolation.md) §4.0 / §4.6.

### 4.2 Continuous Active Area vs. Separate Active Areas (Electrical Connectivity)

| Geometric State | Electrical Fact | When It Is Right | When It Is Wrong |
|---|---|---|---|
| **One continuous DIFF** | One piece of silicon = **one node** (even with a gate between them; the gate only controls the channel and does not cut the silicon) | Shared source/drain (same net), between source and drain of the same device, between fingers | Two different nets drawn as a single continuous shape → **short** |
| **Two DIFF shapes separated by STI, spacing ≥ rule** | **Two independent nodes**, insulated from each other (unless connected externally by metal) | Most cases | Intended to be connected together but split into two → extra metal routing and higher parasitics |
| **Two DIFF shapes with insufficient spacing** | DRC violation; may merge or form parasitic paths in silicon | Not allowed | DRC error; electrical behavior is unreliable |

**Key point: DIFF potential is determined by contacts, not by DIFF itself.** On a single continuous silicon piece, putting a contact to net A on the left and a contact to net B on the right shorts A and B; removing one side makes them simply two taps to the same net.

### 4.3 Why the Criteria for "Different Potentials" Are Completely Different for DIFF and N-well

| Question | DIFF (Active Area) | N-well (Well) |
|---|---|---|
| What separates them | **STI** (geometric etch/cut) + spacing rules | **Well spacing** or **Deep N-well / triple-well**; **STI has no effect** |
| What merging means | Short (same piece of silicon) | Body short (same well) |
| What sets the potential | Net connected by **contact** | Net connected by **tap** |
| Can different potentials be placed close together | **Yes**, as long as each is an independent silicon island meeting spacing rules | **Yes**, as long as well-to-well spacing is met |
| Typical misconception | Assuming different implants automatically isolate | Assuming STI isolates wells, or that a guard ring cuts a well |

One counterintuitive but crucial fact:

> **A PMOS source and drain naturally sit inside the same N-well and at different potentials (source at VDD, drain at output).**
> This violates no rule—because they are **two DIFF islands separated by STI**.
> Therefore, the statement "DIFF regions at different potentials cannot be close together" applies **only when they merge into one continuous piece of silicon**. The criterion is always **geometric continuity**, not "whether the potentials match."

### 4.4 Mixed Cases: Same Well / Different Potentials (Normal), Different Wells / Same Potential (Also Normal)

| Scenario | Allowed? | Reason |
|---|---|---|
| Same N-well, two DIFF islands at different potentials | ✅ Normal (PMOS source/drain) | DIFF islands are separated by STI and form independent nodes |
| Different N-wells, DIFF islands at the same potential | ✅ Normal | Wells are separate, and metal can simply connect the DIFF islands together |
| One continuous DIFF with two different potentials at its ends | ❌ Short | One piece of silicon can have only one potential |
| One N-well with two different bias potentials (e.g., VDD and 0.6 V) | ❌ Impossible | One well can have only one potential; split the well to separate them |

### 4.5 Physical Geometry ≠ Electrical Connectivity: Four Counterintuitive Criteria

The focus of this document is not memorizing layer names, but **avoiding treating geometric relationships as electrical relationships**:

| How It Looks Graphically | Electrical Fact | Correct Criterion |
|---|---|---|
| Two DIFF shapes **very close / graphically adjacent** | **Not connected** | STI between them is an insulator; "adjacent" is not "connected" |
| Two DIFF shapes on the **same layer** (both `DIFF drawing`) | **Not necessarily the same net** | Same layer only means same material/process; contacts/metal determine the net |
| Two DIFF shapes covered by the **same N-well** | **Not necessarily the same net** | A well is a body-potential domain, not a wire shorting sources and drains |
| Two metal layers **overlapping** in top-down view | **Not connected by default** | Only a via establishes an inter-layer connection (see [Connection vs. Naming System](../../05_Routing_System/01_basic/connection_vs_naming.md) §4.3) |

> **In one sentence**: Adjacent geometry ≠ electrical connection; same layer ≠ same net; same well ≠ same node; cross-layer overlap ≠ short.
> The converse is also true: **two separated shapes can still be connected to the same net through upper-layer metal.** So determining "whether two items are the same node" must always come back to **contacts / metal / net highlighting / LVS**, never visual inspection alone.

> ⚠️ Scope split with the N-well document: This document covers **active area** (separated by STI + spacing); [N-well Potential Isolation](nwell_potential_isolation.md) covers **wells** (separated by well spacing / DNW; STI has no effect). **DIFF regions at different potentials do not require different N-wells**—whether to split the well depends on four prerequisites: device structure, well structure, PDK rules, and design requirements. See §4.6 of that document.

## 5. Why It Is Needed

- **Merging DIFF regions at different potentials = short**, a fatal functional error; DRC cannot catch it (the geometry is legal), and only LVS reports merged nets.
- Active area is the **body of the device itself**; modifying it by mistake alters the device (W/L, S/D area, and parasitics all change), which is far more severe than moving a wire.
- In capacitor, switch, and sampling circuits, "whether two pieces of silicon should be connected" directly determines the circuit topology.

## 6. Applicable Scenarios

**Potential check is mandatory**

- Switched-capacitor / sample-and-hold / charge-pump circuits (node potentials swing across phases)
- Matched pairs with shared source/drain (abutment): **sharing is allowed only when on the same net**
- Devices from different power domains placed adjacent to each other
- Substrate/well taps placed next to device DIFF (the tap potential differs from the isolated device terminals)

**Usually no need to over-worry**

- Between source and drain of the same device (naturally two terminals of one device linked by the channel)
- Multi-finger devices on the same net (naturally intended to connect)

## 7. Practical Virtuoso / Calibre Workflow

### Step 1 · Confirm "Which Net Owns This Silicon"

1. Select the target DIFF shape → inspect its properties (`layer/purpose = DIFF/OD drawing`).
2. Highlight that net (`Connectivity` highlight or click the net) → check whether **the entire continuous silicon region** highlights.
3. If the highlight extends farther than expected → two pieces of silicon that should be separate have merged into one.

### Step 2 · Decide Whether It Must Be Split

| Criterion | Conclusion |
|---|---|
| All contacts on the continuous silicon point to the same net | ✅ Legal |
| Two contacts on the continuous silicon point to different nets | ❌ Short; must split using STI |
| Intended to share S/D, but the two sides are on different nets | ❌ Cannot share; use separate DIFF regions |
| Intended to be the same net, but drawn as two pieces | ⚠️ Not illegal, but requires extra metal routing → worse parasitics/area |

### Step 3 · Methods to Split and Reconnect

| Goal | Method | Caution |
|---|---|---|
| Split continuous silicon | Pull apart → ensure STI width ≥ rule | Using `Stretch` breaks PCell parameters (lessons from CASE-001/002) |
| Tie two silicon pieces to the same potential | Place contacts + route metal between them | Do not expect "close together means connected"—STI always breaks the silicon |
| Separate wells at different potentials | Adjust N-well spacing / use DNW | **Do not use STI or a guard ring to solve a well problem**; see [N-well Potential Isolation](nwell_potential_isolation.md) |

### Step 4 · Self-Check After Drawing

1. Display only the DIFF layer → count connected components and compare against the expected number of independent nodes.
2. Display only the contact layer → verify no two silicon regions accidentally share a contact that should be separated.
3. Highlight every power/reference net → confirm no unintended silicon is pulled in.

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| LVS reports two nets merged | DIFF at different potentials drawn as continuous | Functional short; may not be caught until post-sim or silicon test |
| Assuming "different implants automatically isolate" | Implant is a **type** mask, not an isolation layer | Silicon remains continuous; still a short |
| Assuming STI isolates wells | STI cuts only active area | Wells remain merged; body short (see N-well doc for correct criteria) |
| Not verifying nets before sharing S/D | Sharing is valid only for the same net | Short, and extremely hard to spot visually because it looks symmetric |
| Two devices meant to connect use separate DIFFs | Missed a sharing check | Extra metal routing, higher parasitic C/R, degraded matching |
| Force-splitting DIFF with `Stretch` | Breaks internal PCell parameters and relative geometry | Invalid parameters and corrupted geometry (CASE-001/002) |
| Assuming clean DRC means everything is fine | DRC does not check "whether it is the same net" | See discipline D1: DRC pass ≠ correct design |

## 9. Debugging Procedure

1. **LVS first**: check the net report for "nets that should be separate got merged" or "one net got split into two (open)."
2. **Geometric connectivity**: display only the DIFF layer, visually inspect and select to count connected islands; investigate anomalies first.
3. **Contact ownership**: inspect contacts in the suspect area one by one to see which silicon island they sit on and which net they connect to.
4. **Cross-check schematic**: confirm whether the two terminals are actually supposed to be on the same net—layout bugs often originate from schematic mistakes.
5. **Re-run DRC**: verify spacing/STI width meets the current deck (but never as a substitute for the first four steps).

## 10. Verification Methods

| Check | Method | Pass Criteria |
|---|---|---|
| Correct node count | LVS extracted netlist | Device count and net connectivity match schematic |
| No shorts | LVS | No merged-net errors |
| No floating nodes | LVS / ERC | No floating-node / unconnected errors |
| Geometric compliance | DRC | No DIFF-spacing / STI errors under the current deck (≠ full sign-off compliance) |
| Correct potential | Post-sim / net highlight | Each net covers only the silicon it is supposed to cover |

## 11. PDK or Tool Version Differences

| Item | Variation | Marker |
|---|---|---|
| DIFF/OD layer name and purpose | `DIFF drawing` / `OD drawing` / `AA`, etc., vary across PDKs | 🔶 Q-004 |
| Minimum DIFF spacing, minimum STI width | Vary by process node (large gap between 180 nm and advanced nodes) | 🔶 |
| Whether direct DIFF abutment is allowed | Some processes allow shared S/D abutment; others require STI separation | 🔶 |
| Well spacing and DNW availability | Determines whether wells can truly be separated | 🔶 |
| Whether ERC/DRC checks net ownership | Deck-dependent; **most DRC decks do not check it** | 🔶 Q-013 |

## 12. Related Knowledge Links

- This library: [N-well Potential Isolation for MOS Capacitors](nwell_potential_isolation.md) (**well** criteria, complementary to this document)
- This library: [Guard Ring / Well Tap / Deep N-well Isolation (04-08, ⬜ TBD)](../README.md)
- This library: [MOS Layout: Shared S/D, AABB, Interdigitation (04-01, ⬜ TBD)](../README.md)
- This library: [Coordinate and Grid System (01-10)](../../01_Virtuoso_Operations/07_grid_and_coordinates/grid_fundamentals.md)
- External: Active / STI / Well design-rule chapters of this project's PDK (⚠️ section TBD → Q-004)
