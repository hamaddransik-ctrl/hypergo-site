# Empty Reorder and empty cart, premium P2 (26 Oct 2026)

From Nouf's screen recording: the old Reorder screen flashed (Hyperzod's purple "My Orders" bar + grey loading bars, then its cardboard box, then ours), the empty cart wasn't centred, the buttons looked bad, and "Start shopping" opened Home instead of Search. Her verdict on the first redesign: "it just doesnt look.. premium. like our homepage".

Canvas "HyperGo Home Sections and Empty Screens": P1 (banner card) and P2 (purple top). Chosen: P2 for both screens; Reorder shows Shop by occasion under it, the cart shows Shop by category.

Built (commit cfafaad, backup commit 100dde9 with backups/2026-10-26_1353_*, marker 2026-10-26-1402):
- Phones/app: our own full screen (#hgn-pz) above the bottom bar: purple top like the Home banners with the flag edge, 3D gift / bouquet / balloons (repo occasion-cutouts), "Nothing to reorder" + italic Appetite "yet." / "Your cart is" + "empty.", "Start shopping" pill (opens Search), cart also "Browse stores near you" (opens Stores near you). Status bar strip transparent over the purple.
- Reorder flash fixed: html.hgn-reo-pre hides Hyperzod's orders page from the router's first moment; the words appear only once Hyperzod shows its own empty block; with orders, ours goes and Hyperzod's list shows.
- Computer cart panel, computer orders page and My Orders from Account: the same as a card (radius 24).
- Home's category tiles and occasion cards come from shared helpers (catTilesHtml, occCardsHtml, homeCats) used by Home and these screens.
- Not tested: a customer who has orders (no test account with orders); the logic removes our screen as soon as Hyperzod has orders.
