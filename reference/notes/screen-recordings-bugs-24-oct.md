# Bugs from Nouf's screen recordings (24 Oct 2026, iPhone app)

| # | Bug | Cause | Status |
|---|---|---|---|
| 1 | Opening a store from Search: old Hyperzod results page flashes | our results came off 100 ms after the address changed; Search stayed on screen until 500 ms, Hyperzod's hidden results showed | Fixed c58f9e4: guard uses #MultiVendorSearch being on screen |
| 2 | 2–4 s grey loading screen when a store opens | Hyperzod loading the store's data | Later improved with layout prefetch (app-opening-recording-25-oct.md) |
| 3 | One store opened empty ("No products found") | Not reproduced; likely a failed Hyperzod load (rate limit the same hour) | Not changed |
| 4 | Product photos: white box with + until loaded; photo jumping to another crop | our list photos loaded lazily; Hyperzod's own photo arrived later and ours was removed | Fixed 238734a: box #F4F2FA while loading, our photo eager and kept on top |
| 5 | "– 1 +" turning into "+" and back by itself (Golden Petals) | Hyperzod's stepper shows while its quantity > 0; something empties the cart items for ~1.3 s in the app | Not reproduced; needs a diagnostic or a better recording |
| 6 | Store top bar half see-through | Hyperzod sets the bar's opacity = (scroll − 40) / 100 | Fixed aa35d3b: fully on from 40 px |
| 7 | "0 mins", "0 · Free delivery" | Hyperzod delivery time "0" | Fixed d261917: time 0 hidden; bare numbers get "mins" |
| 8 | Card layout: "30 mins · Free delivery" on the photo | Her taste | Option A, d261917: one line under the name |
