# Store page top buttons, filter sheet and filtered results (24 Oct 2026)

Her ask: the 3 buttons at the top of the store page (Back, Filter, Search: Hyperzod's `.merchant-floating-actions .merchant-floating-btn` circles over the banner) "look very off".

Options: Today, A frosted pill, B white bar (Filter at the start of the category chips), C search bar on the banner, D minimal white icons on a soft shade. Decision: D, with the Filter moved to the category tabs like B.

Built (commit 811f059):
- app-new.css STORE TOP BUTTONS: no circles, 44px tap areas, white 22px icons with a shadow, a top shade (::before on .merchant-floating-actions, fades when Hyperzod adds .cover-scrolled; then its cream top bar shows and the icons go dark).
- Hyperzod's Filter button (.merchant-floating-btn.tw-relative) hidden; app-new.js STORE FILTER BY THE CATEGORIES puts our button first in #ProductCategoriesNav that clicks Hyperzod's hidden one (opens "Sort And Filters").

Follow-up (commit cf860ce, marker 2026-10-24-1608):
- Filter pill 38px with icon + "Filter" / "تصفية", count after it.
- SORT AND FILTERS SHEET (Hyperzod .filter-bottom-sheet-frame): cart-sheet look, sections as pills on top, 52px rows, purple check / ticked boxes, round Clear all / Apply. Hyperzod's grey text rule `[data-color-scheme] .scheme-filter-panel :is(...)` needs the frame class 3 times. The footer buttons have inline `height:49px !important` (cannot be changed by CSS).
- FILTERED RESULTS = route /:lang/m/:slug/:id/search, #MerchantSearchPage: cream, round back, soft search field, pills, products as the store's rows.
- The back flash: router.beforeEach hides #MerchantSearchPage when leaving it (html.hgn-ms-leaving); the store loading screen is cream with lilac blocks, no spinner.
- Still: Hyperzod reloads the store when going back, so the loading screen shows for as long as the network takes.

Same day: the cart-list flash on Checkout fixed (commit f60e0c8): Hyperzod switches the sheet to its list of every store's cart before opening checkout; the sheet now slides away first (html.hgn-cs-leaving).
