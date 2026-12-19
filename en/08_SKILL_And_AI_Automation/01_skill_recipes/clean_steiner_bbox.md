# Cleaning Residual Steiner Objects to Fix Inflated Instance Bounding Boxes

> **Status**: 🟡 draft (compiled from public EDA1024 discussion; save or back up the cellview before executing)
> **Source**: `eda1024.com` layout forum `thread-6` (author: bilayout, 2026-05-03)

## Symptom

No stray shapes appear in the layout, yet selecting an instance shows a bounding box (`bBox`) noticeably larger than the actual metal/device footprint, disrupting abutment alignment and top-level floorplanning.

## Common Cause

Invisible residual **Steiner** objects (leftover routing / flight-line planning nodes) remain in the cellview and are included in its overall bounding box.

## Solution Command (Virtuoso CIW)

With the target cellview open as the current edit view, run in the CIW window:

```skill
foreach(st geGetEditCellView()~>steiners dbDeleteObject(st))
```

## Notes

- Confirm no active routing guidance objects are still in use, and `Save` / back up the cellview before running.
- If the bounding box remains abnormal afterward, inspect outside the expected area for hidden layers, empty `text` / `label` objects, or distant stray shapes.
