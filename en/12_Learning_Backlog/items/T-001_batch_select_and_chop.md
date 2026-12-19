# T-001 · Selecting and Chopping Multiple Objects Together

- **Status**: 🟡 Testing (solution identified; awaiting local tool version verification)
- **Priority**: High
- **Module**: 01-02 Selection and Editing
- **Date Raised**: 2026-11-16

---

## 1. Pain Point (Specific Impact)

Scenario: a bus contains 8–12 parallel metal wires that all need to be cut at the exact same location (e.g., to make room for a device or shift a routing bundle).

Current workflow: press `Shift+C` to launch Chop → draw a rectangle to cut one wire → repeat for the next wire. Or Shift-click each wire one by one before operating.

Cost: cutting 10 wires requires repeating "select + box-chop" 10 times, making missed or misaligned cuts easy; if a cut goes wrong, Undo also backs out only one wire at a time.

> In one sentence: **The problem is not "how to multi-select," it is "how to make a single operation cover multiple objects."**

---

## 2. Key Finding: Chop Has a Line Mode

The official Cadence community blog post *Usability Enhancements in the Chop Command* states:

> "You can now enable **line mode** in the Chop command and chop multiple wires in two simple steps. This implies that you can **cut and chop multiple wires together by drawing a line**."

In other words: **draw one line straight across every target wire to cut them all at once.** This is distinct from single-wire clicking:

| Mode | Action | How Many Wires Per Action |
|---|---|---|
| **Wire mode** | Click a selected wire | One at a time (official quote: "only chop one wire at a time") |
| **Line mode** | Draw an orthogonal or diagonal line | **Multiple wires at once** |

The same post notes:

- Chop works not only on wires, but also on shapes, mosaics, and vias
- Cut-gap spacing is configurable: minimum spacing / user-specified value / no spacing
- This directly determines whether the result is DRC-clean—**the default may not be what you want**

> Evidence Level: **E3** (official Cadence blog). ⚠️ Exact menu labels and F3 options layout **vary by version**; verify support on the local build → Q-040.

---

## 3. Candidate Solutions (In Recommended Order)

### Option A · Chop + Line Mode (Preferred)

Concept: draw a single line to cut everything crossed.

Workflow (⚠️ exact menu path TBD on local machine):

1. Select objects or press `Shift+C` to enter Chop
2. Press `F3` to open the options form and switch mode to **line** (instead of wire / rectangle)
3. Set cut spacing: match DRC minimum spacing or desired gap
4. Draw an orthogonal or diagonal line crossing all target wires
5. Inspect results → test `Undo` to confirm whether all cuts revert in one step

**Risk**: line mode cuts **every object crossed by the line**, including layers you did not intend to touch. Step 0 is always to **hide or lock irrelevant layers** in the LSW/Palette.

### Option B · Box Select + Partial Select Mode (Selecting Accurately First)

When the bottleneck is "missing targets or selecting too much" rather than slow chopping:

- Toggle `F4` for **partial select**: a box touching only part of a long shape selects it
- Leave only target layers selectable (V/S toggles in LSW) to avoid grabbing adjacent layers
- For overlapping objects: **Right-click → (De)Select Under Cursor** to pick from the stack under the cursor

> Evidence: E4 (consistent across multiple community guides). Exact `F4` behavior and context-menu labels may vary by version.

### Option C · Select By Layer (Batch Select by Layer)

`Edit → Select → By Layer` (⚠️ menu name TBD): selects all shapes on a chosen layer for group operations.

Good for "moving every wire on this layer together," not suited for "cutting just one segment."

### Option D · Right-Click While Dragging for a Zoomable Selection Box (Lesser-Known Trick)

Hold left mouse button and drag → click right mouse button → release left button to get a **scroll-zoomable** selection box before finalizing the area.

Handy during Move / Copy / Align / Stretch commands when you need to refine a box selection precisely.

> Evidence: E4 (community tip, unofficial). Useful, though tactile feel should be tested locally.

---

## 4. Verification Criteria (How to Prove Mastery)

| # | Check | Pass Standard |
|---|---|---|
| 1 | Line mode available | F3 options form displays line mode |
| 2 | Multi-wire cut | One line crossing 8 parallel wires cuts all 8 with zero misses |
| 3 | Correct cut spacing | Gap equals configured value; zero DRC spacing errors |
| 4 | Controlled scope | After hiding unrelated layers, no unintended objects are cut |
| 5 | Undo granularity | One Undo reverts all cuts together (if per-wire, document it) |
| 6 | Clear boundaries | Can state "when NOT to use line mode" |

**Boundary (must know)**: line mode slices through all visible/selectable objects—exercise caution in dense regions or over vias/contacts; diagonal cuts across orthogonal wires can leave non-45° edges that trigger DRC violations.

---

## 5. Open Questions

| Question | ID |
|---|---|
| Does the local Virtuoso version support Chop line mode? | Q-040 |
| Does a single Undo revert an entire line-mode chop? | Q-042 |
| Exact labels for `F4` partial select and context menu | TBD (local test) |

---

## 6. Post-Completion Actions

1. Record findings in [Module 01 README (`02_selection_edit` pending)](../../01_Virtuoso_Operations/README.md)
2. Update this item's status to 🟢 and leave a one-line link
3. If any edge case causes broken cuts, add it to the common-mistakes table in `07_Physical_Verification/01_drc/`
