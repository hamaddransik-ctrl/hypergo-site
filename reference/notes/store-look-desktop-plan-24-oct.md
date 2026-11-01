# Store page look on the website on computers (24 Oct 2026, commit b31c143)

Hyperzod sets .merchant-mobile-view = Vuetify smAndDown (width under 960px) or the phone app. Every store page always has `scheme-merchant-page merchant-page` at every width. So 68 store rules that needed .merchant-mobile-view missed 960px and wider.

Change: the look rules (46) moved from `.scheme-merchant-page.merchant-mobile-view` to `.scheme-merchant-page.merchant-page` (same strength, every width); the phone-layout rules (cover 200px, sheet over cover, logo on sheet edge, one-product rows with 112px photo, floating View cart pill) stay on .merchant-mobile-view. On 960px and up the Open now badge is only as wide as its text.
