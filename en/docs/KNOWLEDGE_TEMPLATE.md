# KNOWLEDGE TEMPLATE · Unified Entry Template

> Write every knowledge entry using this template. **Leaving fields blank is allowed; fabricating facts is forbidden.**
> Revision 2 (2026-11-16) added the **metadata block** for searchability, auditing, and cross-PDK reuse assessment.

---

## Structure Overview

Every entry consists of two parts:

| Part | Content | Purpose |
|---|---|---|
| **A. Metadata** (7 required items) | Tool Version / PDK / Evidence Source / Evidence Level / Verification Date / Related Cases / Revision Log | Answers "can I use this in my environment, why trust it, and when was it checked?" |
| **B. Body** (12 fields) | Definition → Principle → Operation → Troubleshooting → Verification | Answers "what is it, how to use it, and what to do when it breaks?" |

Part A **must not be left blank** (write "TBD" or "—" if unknown). Part B fields may be left blank.

---

## A. Metadata Block (7 Required Items)

```markdown
| Field | Content |
|---|---|
| Tool Version | |
| Applicable PDK | |
| Evidence Source | |
| Evidence Level | |
| Verification Date | |
| Related Cases | |
| Revision Log | |
```

### Field Guidelines

| Field | Requirement | Valid Example | Invalid Example |
|---|---|---|---|
| **Tool Version** | Specify exact version; write "Version-independent" if universal; write "⚠️ TBD → Q-001" if unknown | `IC6.1.8` / `Version-independent` / `⚠️ TBD → Q-001` | `Virtuoso`, `latest` |
| **Applicable PDK** | Process node + PDK ID; write "PDK-independent" for universal physics | `180nm / PDK name TBD → Q-004` / `PDK-independent (general principle)` | `180nm` (does not specify which PDK) |
| **Evidence Source** | Be specific about origin: exact cell tested, exact doc section, or who stated it | `Self-tested, cell E0X20_08_lay, 2026-11` / `PDK Design Rule doc §x.x` / `Colleague verbal report (unverified)` | `experience`, `online`, `common sense` |
| **Evidence Level** | E1–E5; definitions in `CASES.md` | `E1` | `high`, `reliable` |
| **Verification Date** | Date of the last **actual verification** (YYYY-MM-DD); write "Unverified" if never verified | `2026-11-16` / `Unverified` | `recently`, `always valid` |
| **Related Cases** | CASE IDs separated by commas, or `—` if none | `CASE-001, CASE-002` | `see cases` (missing IDs) |
| **Revision Log** | Reverse chronological; each line: `Date · What changed · Why` | `2026-11-16 · Fixed extension sign reference · Previous formula was not symmetric across left/right` | `updated` |

### Revision Log Format

Record only **substantive edits** (changes to conclusions, formulas, evidence levels, or scope), not typos or formatting:

```markdown
| Revision Log | 2026-11-16 · Downgraded "rounding error" from conclusion to hypothesis · Missing PCell source; E5 cannot stand as a conclusion<br>2026-11-10 · Initial draft |
```

---

## B. Body (12 Fields)

```markdown
## 1. Title
Standard name used across this knowledge base.

## 2. Standard Name & Abbreviation
English Name (ABBR)

## 3. Definition
Explain what it is in one sentence (maximum three lines).

## 4. Working Principle
Why it works. Explain the mechanism, not the button clicks.

## 5. Why It Is Needed
What problem it solves; what happens without it.

## 6. Applicability & Boundaries
When to use it; when NOT to use it (boundaries matter just as much).

## 7. Virtuoso / Calibre Practical Workflow
Step by step; each step lists "Goal + Action + What to Observe".
Tag tool version for menu paths; write `⚠️ Path TBD` if not confirmed in this environment.

## 8. Common Mistakes
| Symptom | Cause | Consequence |

## 9. Troubleshooting Method
Executable inspection steps; state "where to look and what value to check" whenever possible.

## 10. Verification Method
How to prove it is right: DRC / LVS / post-layout simulation / coordinate readout / comparison screenshot.

## 11. PDK or Company Flow Differences
Which conclusions in this entry vary by PDK / tool version / team flow.

## 12. Related Knowledge Links
- Internal: `0X_Module/subdir/entry.md` (relative path)
- External: manual title + section (omit section number if uncertain)
```

---

## Complete Copy-Paste Template

```markdown
# Title

> Status: 🟡 draft

| Field | Content |
|---|---|
| Tool Version | ⚠️ TBD → Q-001 |
| Applicable PDK | ⚠️ TBD → Q-004 |
| Evidence Source | |
| Evidence Level | |
| Verification Date | Unverified |
| Related Cases | — |
| Revision Log | YYYY-MM-DD · Initial draft |

## 1. Title

## 2. Standard Name & Abbreviation

## 3. Definition

## 4. Working Principle

## 5. Why It Is Needed

## 6. Applicability & Boundaries

## 7. Virtuoso / Calibre Practical Workflow

## 8. Common Mistakes

| Symptom | Cause | Consequence |
|---|---|---|

## 9. Troubleshooting Method

## 10. Verification Method

## 11. PDK or Company Flow Differences

| Item | Difference | Tag |
|---|---|---|

## 12. Related Knowledge Links

- Internal:
- External:
```

---

## Migrating Legacy Format

Entries created prior to Revision 2 used blockquote lines, e.g.:

```markdown
> Status: 🟡 draft | Last Verified: 2026-11-16 | Environment: Virtuoso Layout XL (version TBD) / 180nm (PDK TBD)
> Related: CASE-001, CASE-002 (example IDs for illustration only, not real links)
```

Map them to the new fields:

| Legacy Location | New Field |
|---|---|
| `Status` | Keep as `> Status:` line (still used for indexing) |
| `Last Verified` | **Verification Date** |
| `Environment: Virtuoso X` | **Tool Version** |
| `Environment: PDK Y` | **Applicable PDK** |
| `Related` | **Related Cases** + Section 12 |

Mark missing fields as `⚠️ TBD` rather than omitting the whole block — **leaving a field blank and explicitly marking it TBD behave completely differently during search and audit**.

---

## Tagging Conventions

| Tag | When to Use |
|---|---|
| `⚠️ TBD` | Critical fact missing; conclusion must not be used directly for signoff/delivery |
| `🔶 PDK-Dependent` | Value or rule varies by process technology |
| `🔷 Tool-Version-Dependent` | Menu path / API / behavior varies by tool version |
| `🟣 Flow-Dependent` | Governed by team/company convention rather than physical necessity |
| `E1–E5` | Evidence level; see `CASES.md` |

## Writing Red Lines

1. **Never fabricate unverified menu paths.** If unsure, write "Open XX feature in the Layout Editor (path TBD)".
2. **Never fabricate unverified SKILL function signatures.** If uncertain about the exact function name, describe the intent and mark `TBD`.
3. **Never state single-project numbers as universal values.** Always cite the source for numbers like 0.005 μm or 0.001 μm.
4. **Distinguish "I tested it" from "I heard it".** The latter must be tagged E4.
5. **One entry, one topic.** Split the file if it covers more than three topics.
6. **E5 never becomes a conclusion.** Matching magnitude, intuition, or analogy cannot be promoted to a conclusion (see README Discipline D3).
7. **DRC/LVS clean is not "compliant".** Write "zero errors under the current deck" (see README Discipline D1).

## File Naming

- All lowercase + underscores: `common_centroid.md`
- Cases: `CASE-001_xxx.md`
- Images live under `assets/CASE-001/` with sequential numbering: `01_bbox_readout.png`
