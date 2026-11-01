# Website store page on computers (25 Oct 2026)

Canvas "HyperGo Website Store Page" (Today, A app look wider, B cart beside menu, C categories at the side). She chose **A**.

Done in commit f213e8e (backups 2026-10-25_1711_app-new.*, marker 2026-10-25-1720), app-new.css block "STORE PAGE ON COMPUTERS" (@media min-width 960, scoped .merchant-page:not(.merchant-mobile-view)):
- Name 28/800 + Open now + tags in a row, address line hidden. (Banner later changed to full width 3:1, see store-search-in-place-25-oct.md.)
- Info card 4 stats (time, distance, fee, minimum) on white; on computers the minimum always shows; phones keep 3.
- storeInfoFetch(md, id): stores not in our lists (opened from a link) fetch their entry once from store/v1/search by name and match id, so delivery time + fee show.
- Tabs: renderStoreFilter works on computers (Filter = #AppBar .filter-btn, Hyperzod's store Sort And Filters); "Search <store>" pill (.hgn-ssearch). sfRide: Filter's start = the page column edge on computers, 16px on phones; first tab 10px after Filter.
- Product rows: computers 2 columns, white cards r20, padding 14px 16px, description shown (one line).
- Sticky bar (#MerchantStickyHeader): hairline, search box in our pill look.
