# Notes: start here (handover from Cowork, 1 Nov 2026)

The app and website work moved from Claude Cowork to Claude Code on 1 Nov 2026. These notes are the history of what was built, what Nouf decided and what is still open. CLAUDE.md (repo root) and reference/design-system.md stay the rules; these notes explain the why.

## How the code fits together
- Hyperzod loads our files from GitHub Pages (https://hamaddransik-ctrl.github.io/hypergo-site/). Global footer: global-footer.css, global-footer-1.js, global-footer-2.js (all `defer`, they run BEFORE web-footer.js). Web head: web-head.css, web-custom.css. Web footer: web-footer.js, which sets html.hg-new-app and loads app-new.css + app-new.js. App footer: app-footer.js, which loads app-new.css + app-new.js in the app.
- app-new.js / app-new.css = the current design for app and website (phone header, Home, Search, categories, stores, cart, checkout, empty screens). global-footer-1.js = computer top bar, Account, bottom nav, forms, shared fixes. Old designs were removed on 26 Oct (debloat-26-oct.md); Nouf's standing rule: when a design changes, delete the old one from the code, don't keep it.
- Pushes reach the app and website within about a minute (a `?v=` per-minute cache-buster in web-footer.js and app-footer.js). No App Store release is needed for our code (hyperzod-response-27-oct.md).
- Hyperzod internals we use: Vuex store `document.querySelector('#app').__vue_app__.config.globalProperties.$store`, router `.$router`. Useful state: Cart.cart, Cart.selectedCart, Orders.myOrders, Merchant.categoryProducts, Address.deliveryAddress, Utils.bootSettings. More in quick-checkout-24-oct.md.

## Testing: things that bit us
- Hyperzod's API rate-limits Nouf's internet after many page reloads (HTTP 429, "Boot failed"); her own phone on the same Wi-Fi can fail too. Reload as little as possible; test with in-page navigation (router.push) instead of reloads.
- The site is behind a "Coming soon" screen (global-footer-1.js, team unlock kept 24h in localStorage `hg-team-ok-v2`). For testing, hide #hg-cs and remove the html class hg-team-locked; never type the password.
- Never place orders or purchases; remove any test cart items afterwards; keep personal data (names, phones, addresses) out of code, screenshots and notes.
- Nouf expects to SEE options (mockups/screenshots) before choosing, not only a text question.
- Flash checks that worked: record each animation frame (requestAnimationFrame) and log when Hyperzod's own layout is visible before ours (e.g. .scheme-merchant-page without html.hgn-store).
- Before/after screenshots of the same screens are the best proof that a clean-up changed nothing.

## Open items (as of 1 Nov)
- Shop by occasion on phones: "Get well soon" and "Treat yourself" are cut off ("Get well so…"). Nouf hasn't chosen: wider phone cards or shorter titles.
- Owner decisions: Arabic add-button wording (global-footer-1.js "أضف للسلة" vs app-new "أضف"); IBM Plex vs the phone font on the Arabic website (web-head.css); the per-minute `?v=` cache-buster (about 800 KB downloaded again each minute); whether to keep styling Hyperzod's fallback search results.
- White top strip after going back to Home: fixed on 22 Oct (app-footer.js, catOnScreen). Its hgstrip diagnostic panel was removed on 6 Dec 2026 (backup: backups/2026-12-06_0106_app-footer.js). If the strip turns white again, restore the panel from that backup.
- Owed to Hyperzod: point 21 (a product whose list photo is empty but the pop-up shows it) and point 5 (a recording with our tap fix switched off). Check our #hg-orders-back and Delivery Type CSS don't double up with Hyperzod's own fixes (hyperzod-response-22-oct.md).
- Not verified yet: sharp product photos (stores-list-rtoys-photos-tabs-26-oct.md), the last computer tab tweaks, empty Reorder for a customer who has orders, "+" stepper flashing (needs a recording), store-open time on a real phone.
- Not built: breadcrumb on store pages, tip amounts, picture preload, removing Hyperzod's 2.5 s success animation.

## Files in this folder
- debloat-26-oct.md: the clean-up, proven causes of lag and flashes, method.
- stores-list-rtoys-photos-tabs-26-oct.md, empty-screens-premium-26-oct.md, cart-several-shops-26-oct.md, home-sections-empty-screens-26-oct.md, bug-sweep-26-oct.md
- store-search-in-place-25-oct.md, store-search-filter-language-25-oct.md, store-category-tabs-25-oct.md, website-store-page-25-oct.md, app-opening-recording-25-oct.md, app-speed-and-opening-25-oct.md, home-photo-sizes-25-oct.md
- screen-recordings-bugs-24-oct.md, delivery-fees-and-orders-24-oct.md, store-top-buttons-24-oct.md, quick-checkout-24-oct.md, website-header-option-a-24-oct.md, store-look-desktop-plan-24-oct.md, azooz-store-page-grid-24-oct.md
- appetite-accents-22-oct.md, base-sizes-talabat-20-oct.md, hypergo-brand-palette.md
- hyperzod-response-22-oct.md, hyperzod-response-27-oct.md
