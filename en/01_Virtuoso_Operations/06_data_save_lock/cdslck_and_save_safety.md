# 01-07 / 01-08 / 01-09 · Save, Close Data All & `.cdslck` Safety

| Meta | Value |
|---|---|
| Entry ID | 01-07 ~ 01-09 |
| Evidence | `E3` (Cadence Virtuoso / OpenAccess database semantics) |
| Status | 🟢 verified |
| Updated | 2026-12-30 |

## Rules of Thumb

- **`Save` (`F2`)** saves only the active edit cellview; after hierarchical Edit-In-Place, use **`Save All`**.
- **`File → Close Data → All`** purges in-memory cellviews before switching projects or pulling updates.
- **Never run `find . -name "*.cdslck" -delete` blindly.** Always inspect the lock file first (`cat <path>.cdslck`), verify whether the owning host/PID is still alive (`ps -fp <PID>`), and coordinate with teammates before removing stale locks.
