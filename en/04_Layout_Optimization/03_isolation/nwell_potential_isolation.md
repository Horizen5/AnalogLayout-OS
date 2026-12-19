# N-well Potential Isolation for MOS Capacitors (Do Not Arbitrarily Merge N-wells at Different Potentials)

> Status: 🟡 draft

| Item | Details |
|---|---|
| Applicable Tool Versions | ⚠️ TBD → Q-001 (conclusions are tool-independent and at the device/process level; Virtuoso only reflects them via geometry and LVS/ERC checks) |
| Applicable PDK | 🔶 Strongly dependent: minimum N-well spacing, Deep N-well (DNW) availability, triple-well, N-well sheet resistance, and tap rules all vary by PDK → Q-004 |
| Evidence Source | Semiconductor device physics (PN junction isolation, well resistance): general principles E3; "continuous N-well = single node" is inferred from the layout data model without implant/latch-up measurements on this PDK (E5); PDK numerical values not yet obtained |
| Evidence Level | E3 (physics and structural criteria) / E5 (process-specific values and failure thresholds) |
| Verification Date | Unverified (physics/concept level reviewed; spacing, DNW availability, and substrate coupling on this PDK not yet measured) |
| Related Cases | [CASE-003](../../cases/CASE-003_substrate_floating_and_shared.md) (field observation of floating/shared substrate or well and inconsistent label display, 🔴 unresolved) |
| Revision History | 2026-11-18 · Net-highlighting criterion in §7 depends on Mark Net `Via Layers` configuration; missing inter-layer rules cause missed connections → [01-13](../../01_Virtuoso_Operations/08_connectivity_display/mark_net_via_layers.md)<br>2026-11-17 · Linked CASE-003 (field observation of floating/shared substrate/body; this document covers local wells, while the global p-sub node belongs to a different hierarchy)<br>2026-11-17 · Added §4.0 six-component layering, §4.5 substrate/well bias and C–V, and §4.6 four-criterion well-splitting check · Clarified "different-potential DIFF ≠ different-potential N-well"<br>2026-11-17 · Initial draft |

## 1. Name

N-well Potential Isolation (Independent Well Biasing)

## 2. English Name and Abbreviations

N-well Potential Isolation / Independent Well Biasing

## 3. Definition

**An N-well is an n-type well formed in a p-type substrate. One geometrically continuous N-well is one electrical node**—its potential is set by the N-well tap connected to that well.

Therefore: **two N-wells that require different potentials must not be merged into one continuous shape in layout.**

> ⚠️ **The sentence most easily over-extrapolated in this document**: do not equate "DIFF at different potentials" directly with "N-well at different potentials."
> Active areas (DIFF / OD / Active) at different potentials do **not necessarily** require separate N-wells—a PMOS source (VDD) and drain (output) sit at different potentials inside the same N-well, separated simply by STI between the two DIFF islands.
> Whether separate wells are required depends on four categories of prerequisites—**device structure, well structure, PDK rules, and design requirements**—not merely on "different potentials." See §4.6.

## 4. Operating Principle

### 4.0 Responsibilities of the Six Fundamental Components (Layer First, Then Discuss Isolation)

| Component | Role | What It Determines | What It Does Not Determine |
|---|---|---|---|
| **Nwell** (n-type well) | Forms an n-type region in the p-substrate, acting as PMOS body / MOS cap bottom plate / well resistor body | **Potential domain of the body / bottom plate** | Does not determine individual S/D terminal potentials |
| **Nwell Tap** (n+ implant + contact) | Connects the well to a fixed net, pins its potential, and keeps the Nwell–psub junction reverse-biased | Well potential and prevention of floating | Does not cut the well or provide isolation |
| **DIFF / OD / Active** (active area) | Silicon left after STI etching; houses source/drain/channel | Where the device is and how large it is | Does not determine body potential |
| **N+ / P+ Implant** | Dopes silicon n-type / p-type: N+ for NMOS S/D and **N-well tap**, P+ for PMOS S/D and **P-sub tap** | **Type** of device or contact | **Not a potential**, and not an isolation layer |
| **STI** | Oxide-filled trenches that slice active area into mutually insulated islands | Separation between **active areas** | **Cannot cut a well**; the well stays continuous underneath STI |
| **Contact** | Connection from silicon/poly → metal | Which net that piece of silicon belongs to | Does not alter well connectivity |

> In one sentence: **Implant decides "what it is," DIFF decides "where it is," Contact decides "what it connects to," STI decides "who it is separated from," and Well decides "what potential the body sits at."** This uses the exact same layering as [DIFF at Different Potentials](diffusion_potential_isolation.md) §4.1; read the two documents as a pair.

### 4.1 What Actually Isolates a Well

Between an N-well and the p-sub sits a **PN junction**. When the N-well potential ≥ substrate potential, the junction is reverse-biased, forming a depletion region that electrically separates the well from the substrate—this is the physical basis of well isolation.

Reverse bias requires one precondition: **the well must have a well-defined potential.** Where does that potential come from? From the **N-well tap** (n+ implant + contact). A well without a tap is **floating**; coupling or substrate bounce can push its junction into forward bias, injecting carriers into the substrate—a classic trigger for latch-up and substrate noise.

### 4.2 Electrical Connectivity of Continuous N-wells (Core of This Section)

| Geometric State | Electrical Fact | Consequence |
|---|---|---|
| Two N-wells **touch / overlap** | Merge into **one n-type region** → **one node** | The two biases are shorted; well resistance, well capacitance, and substrate coupling area all merge |
| Two N-wells **separated with spacing ≥ rule** | Independent wells, each forming its own reverse-biased junction with p-sub | Can be biased independently (**the only geometric condition under which isolation holds**) |
| Two N-wells **separated but spacing < rule** | Spacing violation; may connect or form parasitic paths in silicon | DRC error; electrically unreliable |

Pay attention to the wording of row 2: **"separated" does not mean "looks like they do not touch," it means "spacing meets the PDK's Nwell-to-Nwell rule."**

### 4.3 Why MOS Capacitors Fall Into This Trap So Easily

In a MOS capacitor using N-well as its bottom plate (poly/metal on top, N-well underneath), the **bottom-plate potential equals the bias potential of that N-well**.

Consequently:

- One capacitor connected between VDD and some node → bottom plate must tie to VDD.
- Another capacitor connected between VSS and some node → bottom plate must tie to VSS.
- If the two N-wells are merged to save area → **VDD and VSS are shorted directly through the well.**

This is not a "worse matching" issue—it is a **power-supply short**. LVS flags the two nets as merged, and simulation shows a low-resistance path between power and ground.

### 4.4 Merging Is Not Always Wrong—It Has Clear Benefits

N-wells at the same potential **should usually be merged**, because:

- Smaller area and less well-perimeter parasitic overhead.
- Multiple capacitors share the same well potential, giving a **consistent environment → better matching**.
- Fewer taps and fewer contacts required.

The trade-off is that shared well resistance couples different capacitors through the well (shared noise and substrate-injection path). **So the right criterion for merging is "same potential + acceptable shared well impedance," not "they happen to sit close together."**

### 4.5 Substrate and Well Biasing for MOS Capacitors

When a MOS structure is used as a capacitor, **the bottom plate is not metal—it is a semiconductor** (a well or substrate), so its bias directly governs device state:

| Structure | Bottom Plate / Body | Common Bias | Key Constraint |
|---|---|---|---|
| **N-well capacitor** (poly/metal top plate, N-well bottom plate) | N-well | Tied via N-well tap to a fixed net (commonly a supply rail) | Well must have a tap; well potential shift = bottom-plate potential shift |
| **NMOS capacitor** (built in p-sub / P-well) | p-type substrate / P-well | Tied via P-sub tap to the lowest potential (commonly ground) | Wrong substrate tie forward-biases the junction |
| **Accumulation-mode / inversion-mode variants** | Depends on PDK device offerings | Per device definition | 🔶 Availability and modeling: check PDK → Q-004 |

Three electrical consequences you must know:

1. **Capacitance varies with bias (C–V nonlinearity)**: As gate voltage changes, the semiconductor surface transitions between **accumulation / depletion / inversion**, changing depletion-region width so the effective capacitance is not constant. When using MOS caps for precision ratios or sample-and-hold, this matters even more than exact area calculation.
2. **Body effect / well-potential drift**: Any deviation of well (or substrate) potential from its target shifts threshold voltage and depletion width, altering capacitance and leakage; well resistance combined with injected current can create local potential gradients inside a large capacitor array, so large wells need distributed multi-point taps.
3. **The bottom plate is not an ideal node**: It connects to the tap through well resistance, presenting finite series impedance at high frequency and creating a substrate-coupling path. This is the exact physical reason behind the merging trade-off in §4.4.

> ⚠️ The points above are **general device-physics principles** (E3). Which capacitor structures are available, how models treat C–V, and what the well sheet resistance is all depend on the PDK (🔶 → Q-004 / Q-061); **this library does not record specific numerical values.**

### 4.6 Do Devices at Different Potentials Always Require Separate N-wells?

**Answer: Not necessarily.** It depends on the combination of four prerequisites, not a blanket rule of "different potential → split the well":

| Prerequisite | Question to Ask | Consequence If Unmet |
|---|---|---|
| **Device structure** | Is this device's body / bottom plate literally this well? Or are the S/D terminals simply separate DIFF islands inside the well? | If the body is the well (e.g., N-well cap), different biases require separate wells; if they are only different DIFF islands (e.g., PMOS S/D), **no well split is needed** |
| **Well structure** | Does the process offer DNW / triple-well / isolated p-well islands? Can an independent body be formed inside an N-well? | Without DNW, you can isolate only by well spacing (§4.2) |
| **PDK rules** | Minimum Nwell-to-Nwell spacing, whether same- vs. different-potential rules differ, tap rules, well resistance | Insufficient spacing → DRC error; check rule values in PDK → Q-061 |
| **Design requirements** | Noise isolation, substrate-coupling budget, matching environment, tolerance for shared well impedance | Even when electrically allowed, noise-sensitive blocks may still require isolated islands |

Two contrasting conclusions:

- **DIFF at different potentials ≠ N-well at different potentials**: The former is solved by cutting active area with STI (see [DIFF doc](diffusion_potential_isolation.md) §4.3 / §4.4); the latter requires splitting wells or increasing well spacing.
- **Devices at different potentials ≠ mandatory separate N-wells**: Separation is mandatory only when the potential difference sits across the **well/body**, not when it sits across S/D terminals isolated by STI.

> This boundary is the entire reason both this document and the DIFF document exist: **applying active-area isolation criteria to wells is the number-one source of isolation errors.**

## 5. Why It Is Needed

- Mis-biased wells are **fatal functional errors** and often "look completely fine" prior to LVS.
- Well-potential errors do not show up in DRC (which checks only geometry); they surface only as LVS shorts, ERC floating-well flags, or abnormal post-layout simulation results.
- Capacitor arrays (decoupling, filtering, sample-and-hold) are the most N-well-dense regions in analog layout—and the most error-prone spot for this bug.

## 6. Applicable Scenarios

**Potential isolation check is mandatory**

- MOS capacitor arrays (each capacitor's bottom plate may carry a different bias)
- Charge pumps / sample-and-hold / switched-capacitor circuits (node potentials swing across phases)
- Decoupling arrays where some capacitors reference VDD and others reference VSS
- N-well resistors (when the well itself is the resistor body, its potential is a signal potential)
- Isolation islands needing an independent substrate potential (e.g., noise-sensitive blocks)

**Safe to merge**

- Capacitor groups sharing the same potential, same function, and low sensitivity to well impedance
- Pure decoupling arrays (all connected to the same supply rail pair)

## 7. Practical Virtuoso / Calibre Workflow

### Step 1 · Assign Potential to Each N-well (Plan Before Drawing)

Answer three questions for every N-well:

1. Which devices sit in this well? Which net must their body/bottom plate connect to?
2. Is that net **fixed** (VDD/VSS/reference) or **signal-varying**?
3. If two wells merge, would those two nets become the same node?

**If the answer to question 3 is "yes," the wells must be kept separate.**

### Step 2 · Choose Isolation Method (by Priority)

| Method | Applicable Condition | Cost | Dependency |
|---|---|---|---|
| **Increase spacing** (≥ Nwell-to-Nwell rule) | Default and most universal method | Area | 🔶 Check PDK rule value |
| **Deep N-well (DNW) isolated island** | PDK offers DNW; needed to create an isolated p-well inside p-sub | Process steps, area, cost | 🔶 Availability and N-well stacking rules |
| **Triple-well / isolated-well process** | Process supported | Same as above | 🔶 |
| **Physical floorplan partitioning + dedicated supplies** | System-level measure combined with the above | Routing / top-level complexity | 🟣 Design spec |

⚠ **A `guard ring` is not a well-isolation tool.** A guard ring **collects** minority carriers in the substrate and provides a low-impedance return path; it **does not cut a well**. Placing a guard ring between two N-wells at different potentials provides no isolation between them.

### Step 3 · Place Taps in Every Independent Well

| Requirement | Action | Check |
|---|---|---|
| Every independent N-well must have a tap | n+ implant + contact tied to target net | Body connection exists in LVS netlist; no floating-well ERC errors |
| Tap count and placement | Per PDK rules; use multiple points for large wells to avoid IR drop across well resistance | Check PDK rules; pay special attention to high-current/large-cap blocks |
| Correct tap ownership | Tap must lie inside **the exact well it biases** | Geometrically, the tap implant lies completely within that N-well |

### Step 4 · Self-Check After Drawing (Do Not Wait for LVS)

1. Display only the N-well layer → count **connected islands** and compare with the number of independently biased groups.
2. Display only N-well taps → verify each well has at least one tap.
3. Highlight each bias net → check whether any well that **does not belong** to that net highlights along with it (indicating an accidental merge).

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|
| LVS reports two supply nets shorted | N-wells with different biases merged together | Fatal functional error; low power-to-ground impedance in post-sim / silicon |
| ERC reports floating well / unconnected body | Missing tap, or tap placed in the wrong well | Floating potential → junction may forward-bias → injection / latch-up risk |
| Assuming adding a guard ring isolates the wells | Confusing "collecting carriers" with "cutting a well" | Potentials remain shorted |
| Assuming STI isolates wells | STI cuts only **active area**; wells stay continuous underneath STI | Wells remain connected; bug stays deeply hidden |
| Capacitance value / matching deviates sharply from expectation | Shared well resistance after merging, or bottom plate tied to wrong net | Sim-to-silicon mismatch; misleading debug direction |
| Merging differently biased cap wells for "better matching" | Confusing "same environment" with "same geometry" | Matching looks good, functionality is broken |
| Using DNW without biasing it | Deep well also needs a defined bias | Creates a floating island with unpredictable behavior |

## 9. Debugging Procedure

1. **Check the LVS net report first**: see whether two nets that should be independent were extracted as one—the fastest check.
2. **Check ERC next**: look for floating-well / missing body-connection errors.
3. **Geometric connectivity check**: display only N-well and count connected components by selection/highlight (or script bbox-intersection checks; see module 08 batch-check approach).
4. **Inspect taps**: verify tap count per well and confirm tap implants stay completely inside their intended wells.
5. **Cross-check schematic biasing**: confirm which net each capacitor bottom plate **should** connect to—layout errors often start in the schematic.

## 10. Verification Methods

| Check | Method | Pass Criteria |
|---|---|---|
| Correct potential | LVS | No merged-net errors; port/net counts match schematic |
| No floating wells | ERC (Calibre or built-in Virtuoso) | No floating-well errors |
| Geometric independence | Connected-component count on N-well layer | Island count = number of independently biased groups |
| Spacing compliance | DRC | No N-well spacing errors under current deck (**not equal to "full compliance"**; see discipline D1) |
| Electrical behavior | Post-sim / small-signal | Capacitance and bottom-plate impedance match expectations; no abnormal low-impedance path |

## 11. PDK or Tool Version Differences

| Item | Variation | Marker |
|---|---|---|
| Minimum Nwell-to-Nwell spacing | Varies by PDK; may distinguish same-potential vs. different-potential spacing | 🔶 Q-004 |
| Deep N-well / triple-well availability | Some processes lack DNW, leaving spacing as the only option | 🔶 |
| N-well sheet resistance | Determines well impedance and coupling strength, affecting whether merging is acceptable | 🔶 |
| Tap rules (count, distance to edge, sharing rules) | Vary across PDKs and standard-cell libraries | 🔶 |
| ERC rule set | Whether floating wells are flagged depends on the deck | 🔶 Q-013 |

## 12. Related Knowledge Links

- This library: [DIFF Isolation for Different Potentials](diffusion_potential_isolation.md) (**do not conflate with this document**: well separation criteria differ from active-area separation criteria)
- This library: [Guard Ring / Well Tap / Deep N-well Isolation (04-08, ⬜ TBD)](../README.md)
- This library: [Device Isolation and Noise Partitioning (04-09, ⬜ TBD)](../README.md)
- This library: [Layout Essentials for BJT / Resistors / Capacitors (04-02, ⬜ TBD)](../README.md)
- External: Well / Tap design-rule chapters of this project's PDK (⚠️ filename and section TBD → Q-004)
