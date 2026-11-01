# Cart with several shops (26 Oct 2026)

Problem (Nouf's iPhone screenshot): with items from more than one shop, the bag opened Hyperzod's own list of shops (.multi-cart-card) with grey VIEW STORE / black CHECKOUT buttons and "1 items . BHD 9.60". Our cart sheet only styled the one-shop cart. The title also showed one shop's name, "You may also like" showed for one shop, and there was a 54px gap above the sheet handle (Hyperzod's status-bar padding rule `.v-dialog--fullscreen:not(.native-skip-safe-top) > .v-overlay__content > :first-child` beat ours).

Designs: A–E first (Nouf picked C, then didn't like it live: fonts, button and layout felt off), then F/G/H. Chosen: H.

Built (commit 6c4b96d, backup commit 8b7ff07 with backups/2026-10-26_1233_*, marker 2026-10-26-1301):
- "Your carts" (Plus Jakarta Sans 22/800) + "From N shops. Each shop is paid on its own." (Arabic too).
- Card per shop: logo, name, "N items", arrow (opens the shop), ⋮ menu (Clear) kept; item photos 56px; strip with Total + solid purple Checkout.
- Works on phones, the app and the computer cart panel; English and Arabic (Arabic uses tw-mr-3, handled).
- No "You may also like" under the list of shops; no gap above the handle.
