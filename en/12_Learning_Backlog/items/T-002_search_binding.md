# T-002 · What Is `Shift+S` Bound To / How to Search?

- **Status**: 🔴 Not started (need to frame the exact question first)
- **Priority**: High
- **Module**: 01-01 Shortcuts / Bindkeys
- **Date Raised**: 2026-11-16

---

## 1. Frame the Exact Question First

"How do I search with `Shift+S`?" has two completely different meanings. **Identify which one applies before digging in** to avoid wasted effort:

| Case | What You Are Asking | Where to Look |
|---|---|---|
| **A** | I press `Shift+S` expecting a search dialog, but nothing happens / I do not know what pops up | Check what this key is **currently bound to** |
| **B** | I know Search exists, but I do not know **what criteria it supports or how to use it** | Check the Search command entry point and capabilities |

> Takeaway: **Step 1 is not learning Search—it is checking the bindkey.** See §2.

---

## 2. Checking What a Key Is Bound To (3 Methods, Easiest First)

### Method 1 · Check the Shortcut Hint Next to the Menu Item (Fastest)

Open the Layout editor menu, find the expected action (e.g., `Edit → Search`), and inspect the shortcut printed on the right.

- Shows `Shift+S` → it is bound; focus on how to use it
- Blank → not bound; pressing it does nothing (the likeliest reason for no response)

⚠️ Menu names vary by version (`Search` / `Find`); verify on the local installation.

### Method 2 · Inspect Bindings in `.cdsinit` (Most Definitive)

Virtuoso bindkeys are typically defined with `hiSetBindKey` inside `.cdsinit` or project startup files.

Files to inspect:

- User home `~/.cdsinit`
- Project launch directory `.cdsinit` / `.cdsenv`
- Company / PDK environment startup scripts

Search for: `hiSetBindKey`, `"Layout"`, `S`. If you find a line such as `hiSetBindKey("Layout" "<Key>S" ...)`, the function name at the end reveals the exact command executed—**that function name is the real answer**.

> 🔷 Tool-version dependent: `hiSetBindKey` argument syntax varies slightly in older versions; confirm locally.

### Method 3 · Bindkey Editor (GUI)

Virtuoso includes a graphical bindkey viewer/editor (⚠️ menu name and location vary by version, typically under CIW options/tools menus). Searching by command name inside the GUI is faster and clearer than grepping files.

---

## 3. What Search Commands Can Do (To Be Verified Locally)

Virtuoso Search commands typically locate objects by the following criteria (⚠️ exact fields depend on version and editor type):

| Criterion | Purpose | Typical Scenario |
|---|---|---|
| **Name / Instance name** | Find an instance by name | "Where is transistor M12 inside the VCO?" |
| **Net name** | Find routing/shapes by net | List every wire on a specific net |
| **Layer / Purpose** | Find shapes by layer | "Highlight all M1 shapes" |
| **Property** | Filter by property value | Find devices matching specific W/L or parameters |
| **Text / Label** | Find text objects | Locate labels or pin names |

Two companion features (often more useful than Search):

- **Net Tracer**: highlights every connected shape on a net (traces where a wire actually goes)
- **XL Probe**: cross-probes between Layout and Schematic (maps a schematic node directly to layout)

> Evidence: E4 (widely referenced in community guides). ⚠️ Menu paths and available fields are **unverified locally**—known to exist, exact clicks pending test.

---

## 4. Verification Criteria

| # | Check | Pass Standard |
|---|---|---|
| 1 | Confirm `Shift+S` binding | Clearly state "bound / unbound" with evidence (menu hint or `.cdsinit` line) |
| 2 | If bound | Name the exact command it invokes |
| 3 | If unbound | Know how to bind it personally (and record which file was edited to avoid conflicts) |
| 4 | Search works | Locate one known instance by Name and all shapes on one layer by Layer |
| 5 | Distinguish from Net Tracer | Explain clearly when to use Search vs. Net Tracer |

---

## 5. Risks and Notes

- **Editing a shared `.cdsinit` affects the entire team.** Put personal bindings inside your own `~/.cdsinit` with a date and purpose comment.
- **Your company may enforce standard bindkeys**—ask before customizing → Q-030.
- Online tutorials **often do not match your Virtuoso version or company `.cdsinit`** (many teams override defaults). Always verify "press X to..." locally before trusting it.

---

## 6. Open Questions

| Question | ID |
|---|---|
| Actual binding of `Shift+S` on the local machine | Q-041 |
| Exact entry point and fields of the Search command | TBD (local test) |
| Whether the company enforces bindkey conventions | Q-030 |

---

## 7. IC618 Sample Default Verification (2026-12-19)

Verified directly from the local IC618 VM sample bindkey files (`E1`):
- **Layout** (`/opt/eda/cadence/IC618/tools/dfII/samples/local/leBindKeys.il`): `Shift+S` → **`leHiSearch()`** (Layout Search)
- **Schematics / Symbol** (`/opt/eda/cadence/IC618/tools/dfII/samples/local/schBindKeys.il`): `Shift+S` → **`_schHiSave()`** (Save)

See full verified table: [IC618 Official Default Bindkeys](../../01_Virtuoso_Operations/01_shortcuts_mouse/ic618_verified_bindkeys.md).
