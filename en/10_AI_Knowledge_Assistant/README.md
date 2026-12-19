# 10 · AI Knowledge Assistant

> **Problem Solved**: A knowledge base creates zero value on its own—it must be findable and queryable.
> This module turns the previous 9 modules into searchable, Q&A-ready, reusable assets.

---

## Module Goals

- Establish stable document sources and naming conventions (know which source is authoritative)
- Build a retrieval strategy: keyword search and semantic Q&A
- Maintain three reusable libraries: glossary, cases, and scripts
- Define clear AI boundaries: accelerates retrieval, never replaces verification

## Skill Checklist

| Skill | Proficiency Standard |
|---|---|
| Doc management | Manuals / training / internal specs separated with clear versions |
| Retrieval | Find which doc and section covers a rule in under 1 minute |
| Terminology | Consistent bilingual terminology so AI does not conflate concepts |
| Cases | Check case library first and reuse troubleshooting paths |
| Scripts | Reusable scripts tagged with risk level and verification logs |
| Q&A | Use AI grounded on this repo to diagnose errors |

## Layered Retrieval Strategy

| Layer | Mechanism | Best For |
|---|---|---|
| L1 Exact | Filename + full-text grep | Known keywords (e.g., "mfg grid") |
| L2 Structured | INDEX navigation | Knowing which module owns the topic |
| L3 Semantic | Vector search / AI Q&A | Remembering symptoms without exact terms |
| L4 Experiential | Case library + glossary | Learning how prior issues were solved |

> Practical tip: Build L1/L2 first (low cost, high ROI), then add L3.

## Effective vs. Ineffective AI Q&A

| ✅ Effective Use | ❌ Ineffective Use |
|---|---|
| Paste a PDK rule section and ask for a plain-language explanation | Ask AI "what is the mfg grid for 180nm?" |
| Ask AI to diff two document versions | Ask AI "can I waive this DRC error?" |
| Translate an error message into a list of likely causes | Ask AI for exact coordinates / GDS layer numbers |
| Generate a read-only check script skeleton | Run AI-generated write scripts directly |

**Core principle**: AI **narrows the search space**; humans **make the final judgment**.

## Subdirectory Guide

| Directory | Contents |
|---|---|
| `01_doc_management` | Source list, naming conventions, authority tiers |
| `02_retrieval` | Search setup, indexing strategy, prompt templates |
| `03_termbase` | Glossary (exportable for AI use) |
| `04_case_library` | Structured case data (searchable) |
| `05_skill_library` | SKILL code library |
| `06_drc_lvs_cases` | DRC/LVS error code → cause → fix |

## Document Authority Tiers (Important)

| Tier | Source | Reliability |
|---|---|---|
| A | Foundry design rule / PDK documentation | Highest; takes precedence on conflicts |
| B | Official Cadence manuals | High (may lag version) |
| C | Internal company specs / checklists | High (may become outdated) |
| D | Training materials, personal notes | Medium |
| E | Forums, blogs, AI answers | Low; clues only |

> This knowledge base itself is **Tier D**: personal practice notes that never override Tier A documents.

## Open Questions

| Question | ID |
|---|---|
| Available PDK docs and where they are stored | Q-004 / Q-005 |
| Whether internal specs can be included | Q-030 / Q-033 |

## Common Pitfalls in This Module

1. Treating an AI response as a verified lookup—it may be hallucinated
2. Having directories with no content, producing empty search hits
3. Inconsistent terminology (three names for one concept), tanking search recall
4. Recording only conclusions in cases without the troubleshooting path, making them unreusable
