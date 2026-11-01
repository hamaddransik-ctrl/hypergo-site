# Store page: search in place, no-photo rows, banner (25 Oct 2026)

## Done (commit 7f0d913, backup 2026-10-25_2005, marker 2026-10-25-2010)
- **Search in place (computers):** "Search <store>" at the end of the category tabs is a real field. Typing hides products whose name doesn't match, categories with none left, and Recommended / Our favourites. Clear x, Escape clears, tapping a category tab clears. No match: "No products match "…"". Stores whose categories load more later (Hyperzod is_paginated) also get a "Search all products" button to Hyperzod's full search, so the page never claims there is nothing when there might be.
- Hyperzod's scroll bar no longer shows its own store search; ours stays visible in the stuck tabs row.
- **No-photo products (phones and computers):** Hyperzod leaves the photo box out, so the row kept the old tile look. Now the same row as the others: 112px logo box on the end side, name on top, price at the bottom, + in the corner.

## Banner on computers (commit fc555ec, backup 2026-10-25_2017, marker 2026-10-25-2017)
- Nouf picked option C: full width at 3:1 (about 1329x443 at 1440 wide), instead of the 240px strip that showed only the middle third of the 1200x600 banners. Logo and name move down with it.
