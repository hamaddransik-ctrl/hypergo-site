# Website header redesign, Option A (24 Oct 2026)

Options canvas "HyperGo Website Header" (Now, A, B, C). She picked A, "bar first" (breadcrumb later), and asked for the exact mockup.

Commit d0deb6f (marker 2026-10-24-1231):
- Page width "up to 1600px" with 48px sides: `--hg-page:1600px; --hg-gut:48px` in app-new.css desktop block; Home, Search results, category page, Stores near you, store page and the header bar all use it. Big screens (>=1400): store lists 3 per row, category pages 4 per row.
- Header: white bar 72px tall, 28px between items (16px under 1100px), one-line location chip, Account = person icon + "Account", cart count inside the purple Cart pill (hidden when empty), links Home / Stores (Categories link later removed).
- Kept by her decision: Filter (icon), the globe (Language) and the moving search words.

## Next (not built)
- Breadcrumb row on store pages: Home › Category › Store.
