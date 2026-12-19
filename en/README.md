# AnalogLayout OS

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](LICENSE)

> A personal Analog IC Layout engineering knowledge system — distilling operations, rules, pitfalls, and verification into searchable, reusable, continuously evolving engineering assets.

---

## 1. What This Is

AnalogLayout OS is not a collection of tutorial notes; it is a knowledge base **built for real delivery workflows**:

- **Audience**: A junior Analog IC Layout Engineer (currently focused on 180nm / two-layer aluminum processes)
- **Goal**: Progress from Virtuoso fundamentals → block-level layout → routing → TOP integration → physical verification → cross-PDK porting, building independent delivery capability
- **Format**: Markdown file tree + unified entry template + case library + open-questions ledger, version-controlled with Git

By design, three categories of knowledge are deliberately separated to avoid conflation:

| Category | Examples | Stability |
|---|---|---|
| **Universal Principles** (hold across PDKs / tools) | Why common centroid cancels linear gradients, physical origins of IR drop | High — safe to reuse |
| **Tool Operations** (depend on Cadence version) | A Layout XL menu path, a SKILL function signature | Medium — must tag tool version |
| **Process / Company Rules** (depend on PDK / flow) | Manufacturing grid value, DRC rule ID, delivery checklist | Low — **must cite source** |

> ⚠️ **Core Discipline**: This repository never treats parameters, menus, or rules from any single project as universal standards. Any specific numerical value or path must be tagged `PDK-dependent` / `tool-version-dependent` / `company-flow-dependent`, and anything unconfirmed is logged in `OPEN_QUESTIONS.md`.

### 1.1 Three Non-Negotiable Criteria Disciplines

Established after the second review pass, these three rules are **repository-wide baselines** that every entry and case must obey:

| # | Discipline | Why It Matters | Correct Phrasing |
|---|---|---|---|
| **D1** | **DRC / LVS pass ≠ compliant data** | A rule deck only checks what it encodes. Manufacturing Grid, density, and some enclosures may be absent from the deck | "This version reports no errors under the current deck" — NOT "this version meets all process requirements" |
| **D2** | **Identical W/L ≠ electrically equivalent** | W/L is simply the easiest quantity for LVS to compare. Matching, parasitic capacitance, gate resistance, STI stress / well proximity (WPE/LOD), and surrounding environment all alter device behavior | "LVS-extracted W/L matches" is only a necessary condition, not a sufficient condition for electrical equivalence |
| **D3** | **Matching order of magnitude ≠ proven causality** | A 1 DBU difference "looks like rounding," but that is an order-of-magnitude clue, not mechanistic evidence | Without PCell source code / PDK documentation, "rounding error" or "process compensation" may only be written as an unverified hypothesis (E5), never in conclusions or fix recommendations |

---

## 2. Technical Environment (Current Baseline)

| Item | Value | Notes |
|---|---|---|
| Layout Tool | Cadence Virtuoso Layout XL | Exact version pending → Q-001 |
| Physical Verification | Calibre DRC / LVS / RVE | Exact version pending → Q-001 |
| Operating System | Linux | Distribution pending |
| Primary Process | 180nm | Manufacturing grid and DBU to be confirmed from PDK docs |
| Secondary Process | Two-layer aluminum (2P2M-class) | Rule differences vs. 180nm tracked separately; **foundry names excluded from repo** (§10) |
| Design Type | Analog / Mixed-Signal | — |
| Typical Blocks | PLL, PFD, Charge Pump, Bandgap, VCO, Current Mirror, Divider, DFF, XOR | See `04_Layout_Optimization` |

> Environment-difference notice: the same operation can produce different geometries across PDKs; **never extrapolate "it passes in my environment."**

---

## 3. Directory Structure

```
AnalogLayout-OS/
├── README.md                 # This file: positioning, conventions, usage
├── INDEX.md                  # Knowledge index (module × entry × status)
├── ROADMAP.md                # Competency growth roadmap L0→L5
├── GLOSSARY.md               # Chinese–English terminology glossary
├── CASES.md                  # Engineering case index
├── OPEN_QUESTIONS.md         # Master list of open questions (the "open-items ledger")
├── CONTRIBUTING.md           # Writing guidelines + Git workflow
├── NIGHTLY_REPORT.md         # Nightly autonomous maintenance log (not a knowledge entry)
├── docs/
│   └── KNOWLEDGE_TEMPLATE.md # 12-field unified entry template
├── 01_Virtuoso_Operations/       # Operations system
├── 02_Project_And_Version_Management/
├── 03_Linux_Workflow/
├── 04_Layout_Optimization/       # Devices, matching, isolation, parasitics, floorplanning
├── 05_Routing_System/
├── 06_Power_And_High_Current/
├── 07_Physical_Verification/
├── 08_SKILL_And_AI_Automation/
├── 09_PDK_And_Technology/
├── 10_AI_Knowledge_Assistant/
├── 11_Project_Logs/          # Project field logs (PROJ-xxx: card / log / retrospective)
├── 12_Learning_Backlog/      # Learning backlog (T-xxx: pain point + candidates + verification)
├── 13_TOP_Integration/       # Chip-level integration: die boundary / PAD / ESD / seal ring / package / TOP power domains
├── cases/                    # Real engineering issues (CASE-xxx)
└── assets/                   # Screenshots, waveforms, DRC captures (organized by case ID)
```

Each top-level module's `README.md` contains: **Module Goals / Capability Checklist / Existing Entries / Planned Entries / Boundaries with Other Modules / Open Items**. Most subdirectories currently contain placeholders (`.gitkeep`); entries are added as needed rather than **padded upfront**.

---

## 4. Three Record Streams — Do Not Mix Them

This repository maintains parallel record streams with **distinct responsibilities; writing in the wrong place breaks the system**:

| Section | What It Records | When to Write | Format |
|---|---|---|---|
| `01`–`10`, `13` Knowledge Modules | Things **already understood** | After solving a problem | 12-field entry + 7 metadata items |
| `11_Project_Logs` | **Project timeline**: blockers, decisions, context | Daily / per event | Project card + log + retrospective |
| `12_Learning_Backlog` | Things **not yet understood**: efficiency pain points, operations to learn | As soon as noticed | Pain point + candidate solutions + verification method |
| `cases/` | **Complete debug chain for a single issue** | Once root cause is traced | Symptom → hypothesis → verification → root cause |

Flow relationship:

```
Blocked in a project → Record an entry in Module 11 LOG
            ├─ Concrete technical issue → Escalate to cases/CASE-xxx
            └─ Capability gap           → Move to Module 12 T-xxx
                        ↓ Once mastered
                 Document in 01–10 module, leave a link line in Backlog
```

## 5. How to Use

**Daily lookup**: Find the topic in `INDEX.md` → open module README → open specific entry.

**When hitting an issue**: Check `CASES.md` for similar cases first; if none exist, log one using the "Troubleshooting Card" format in `docs/KNOWLEDGE_TEMPLATE.md` and simultaneously add an open item in `OPEN_QUESTIONS.md`.

**Learning new skills**: Progress through the stages in `ROADMAP.md`; each stage defines concrete acceptance criteria for what you can deliver independently.

**Writing entries**: Follow the 12-field template strictly. Tag anything uncertain—never guess or fabricate.

---

## 6. Status Marker System

| Marker | Meaning |
|---|---|
| ✅ `verified` | Tested and passed in the current environment, with tool version and PDK recorded |
| 🟡 `draft` | Has content, not yet fully verified |
| ⬜ `todo` | Planned, not yet written |
| ⚠️ `Pending confirmation` | Key facts missing; conclusion must not be used directly |
| 🔶 `PDK-dependent` | Conclusion varies with process technology |
| 🔷 `Tool-version-dependent` | Conclusion varies with Cadence/Calibre version |
| 🟣 `Company-flow-dependent` | Conclusion varies with team standards |

---

## 7. Version Control

- Repository: GitHub `Horizen5/AnalogLayout-OS` (Private)
- Branches: `main` is the stable line; structural refactors use `restructure/xxx` branches
- Commit convention: `<type>(<scope>): <subject>`, where `type` ∈ `feat|fix|docs|refactor|case|chore`
- Keep each commit focused on one thing for precise `git diff` / `git revert`
- See `CONTRIBUTING.md` for full guidelines

---

## 8. Scope of Use and License

This repository is a **private** personal engineering knowledge base intended solely for the author's own reference and maintenance. It is currently **not published externally and does not accept external contributions or issues**.

- Repository visibility follows GitHub settings: Private. Any statement in documentation referring to "public" or "open for corrections" is obsolete.
- The `LICENSE` file is a **contingency license plan if the repo ever becomes public** (intended as [CC BY 4.0](LICENSE)); **it does not currently grant redistribution or reposting rights**.
- If the repository is ever made public in the future, the full sanitization check in §10 must be completed *before* changing visibility—never in reverse order.

> Historically this document had an inconsistency between "private" and "public" (§7 stated private, §8 stated public); both have been unified to private, and the repository visibility has been set to Private accordingly.

## 9. Disclaimer

This repository records **personal engineering practice and analysis** and does not represent the official position of Cadence, any foundry, or any company. Process rules are governed solely by official PDK documentation and foundry rule decks; company workflows are governed by internal standards. All "recommendations" herein must be verified against PDK documentation and actual DRC/LVS runs before being applied to a real tape-out.

---

## 10. Sanitization Red Lines

Although the repository is currently private, because of the risk of accidental exposure, sharing, or syncing to other platforms, **it must be sanitized to "public-safe" standards from day one**. This section is a hard constraint, not a suggestion.

### 10.1 Strictly Prohibited Content

| Category | Examples | Handling |
|---|---|---|
| **Raw PDK Files** | techfile, rule deck, DRC/LVS runset, layermap, PCell source code, `display.drf` | **Never commit.** `.gitignore` excludes common extensions, but **do not rely on it alone**—verify manually before committing |
| **Raw Process Parameter Values** | Exact DRC rule values, EM current-density limits, official mfg grid values, metal thickness / sheet resistance / dielectric constants | Write only "refer to the corresponding PDK document"; **do not copy numbers**. Cite "see PDK doc section X" without duplicating tables |
| **Foundry & Customer Info** | Specific foundry names, project codenames, customer names, tape-out lot IDs | Use neutral phrasing such as "a two-layer aluminum process" or "a 180nm process." Technical traits (layer count, aluminum thickness tier) may remain; **vendor names must not** |
| **Project Screenshots** | Captures containing layouts, schematics, simulation waveforms, or DRC/LVS reports | Do not commit unless necessary. Necessary images go under `assets/CASE-xxx/`; inspect every corner (status-bar paths, usernames, and project names frequently leak info) |
| **Internal Documents** | Company standards, review sheets, training decks, internal wiki excerpts | Record only that "such a standard exists"; do not quote verbatim; internal authorization is required for citation |
| **Third-Party Info** | Colleague names, employee IDs, internal system URLs, server hostnames | Remove entirely; replace with "original author" or "receiving team" |

### 10.2 Pre-Commit Self-Check

Perform **at least one** of the following before every commit:

1. **Keyword scan**: `grep -rniE "fab|foundry|customer|internal|confidential|proprietary" . --include="*.md"`, and manually review all hits
2. **Public test**: Ask yourself, "If this file appeared in a public web search tomorrow, would it cause trouble for my company, customers, or colleagues?"
3. **When in doubt, omit**: Rewrite neutrally, or log as "standard requiring internal confirmation" in `OPEN_QUESTIONS.md`

### 10.3 Completed Sanitization Log

| Date | Action | Scope |
|---|---|---|
| 2026-11-16 | Replaced foundry name uniformly with the neutral description "two-layer aluminum process"; retained technical attribute (2P2M) | README, Module 09, PROJ-001, OPEN_QUESTIONS, INDEX, grid_fundamentals |
