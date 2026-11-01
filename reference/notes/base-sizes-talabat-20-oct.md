# HyperGo base sizes (from Talabat, 20-22 Oct 2026)

Measured from Nouf's Talabat screenshots on the same iPhone (393pt wide). The sizes live as shared CSS variables at the top of app-new.css, under `html.hg-new-app`. Every screen should use them.

## Font (chosen by Nouf on 2026-10-20)
The phone's own font: iPhone SF Pro / SF Arabic, Android Roboto, Windows Segoe UI. Inter and IBM Plex are no longer loaded (the Arabic website still has an IBM Plex rule in web-head.css: open question).
Sizes are written as `calc(var(--hg-fs) * N)`, where N is Talabat's point size and `--hg-fs` is 1px. Letter spacing `--hg-ls` is 0. Arabic letters are never spaced.

## Shared settings
| Setting | Value |
|---|---|
| Page colour | #FFFCF9 |
| Dark text / active nav label | #262626 |
| Grey text and icons | #767676 |
| Lines and borders | #E5E5E5 |
| Search box fill | #F5F5F5 |
| Side margin | 16 |
| Section title | 20 bold, 24 line |
| Space between sections | 31 visible |
| Tabs | 46 + 2pt line, each at least 80 wide, text 16 |
| Chips and filters | 34 tall, 8 apart, text 14 weight 500 |
| Body text | 14 (large 16), label 13, small 12 |
| Round buttons | 40, white, 1pt #E5E5E5 line |
| Card corners | 16 (checkout cards 12) |
| Bar buttons | 52 tall, text 16 semibold |
| Prices | 14; "BHD" regular, amount bold (Arabic: amount, then د.ب.) |

## Home
- Top bar 172 tall with the clock; "Deliver to" 14, place name 14 semibold, address 12.
- Search field 36 tall, 1pt #E5E5E5 border; placeholder 16; 61 under the clock, 16 from each side.
- Cart button 40, white, 7 under the clock.
- Section titles 20 bold; store rows logo 72 square, name 14 semibold, details 14 grey; bottom nav 53 tall, icons 20, labels 12.

## Search page top
Same spot as Home's bar so it doesn't jump: row 1 40 back (left) and 40 bag (right), 7 under the clock; row 2 the search box, full width, 61 under the clock, 36 tall.

## Other screens
| Screen | Sizes |
|---|---|
| Category page | header 56 (40 buttons), title 16 semibold + 12 grey; cards corners 16 |
| Search results / store rows | logo 74 (corners 14); products 139 square; name 14 semibold |
| Store page | logo 64; name 18 bold; section titles 20 bold; menu photos 112; + buttons 40 |
| Item sheet | name 20 bold; price 16 semibold; stepper 128×52; Add 52 tall purple |
| Checkout | card titles 16 semibold; cards 1pt #E5E5E5, corners 12; Place order 52 purple |
| Account | name 18 bold; rows 52; icons 20; labels 14 semibold |

## Still to do
- Order cards, order details and tracking: need a real order.
- White top strip after going back to Home: waiting for Nouf's hgstrip screenshots (diagnostic in app-footer.js, TEMP-DIAGNOSTIC).
