# STATUS

## What was built

Free Name Change Kit — a free, printable, fillable Markdown + HTML kit for updating your name after marriage, divorce, or court order, credited to Asdale Dynamics, LLC.

Contents:
- `name-change-kit.html` — printable, fillable HTML kit: court-form checklist, ID-update list (SSA, DMV, passport, voter registration, banks, credit cards, lenders, insurance, employer/payroll, email, utilities, subscriptions, post office), name-used tracker, and notification log
- `NAME_CHANGE_KIT.md` — Markdown source of the kit
- `README.md` — project overview with Usage section
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — npm project with `test` script
- `test/name-change-kit.test.js` — offline test verifying required sections and fillable fields

## How to run it

Open `name-change-kit.html` in any web browser, then print (Ctrl+P / Cmd+P) to paper or PDF and fill in by hand:

```bash
open name-change-kit.html        # macOS
xdg-open name-change-kit.html    # Linux
start name-change-kit.html       # Windows
```

No account, no installation, no purchase required. Work the sections in order; update Social Security first and log every contact in Section 6.

## Verification results

- `npm test` / `node --test`: 2 tests pass, 0 fail (kit HTML contains all required sections; checkbox/fill-in/date fields present)
- HTML is valid and opens in a browser (static file, no build step)
- No stubs, TODOs, placeholder content, secrets, API keys, or personal data
- No `.github/workflows` files created
- LICENSE copyright line is exactly: Copyright (c) 2026 Asdale Dynamics, LLC
- README credits Asdale Dynamics, LLC

## Known gaps

- US-focused only; name-change requirements vary by state and institution
- Static HTML only (no JavaScript, no data storage — everything is filled in by hand after printing)
- General information only, not legal advice; confirm each organization's current process before acting
- Print layout relies on browser print-to-PDF/paper
