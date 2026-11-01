# Store category tabs cut under Filter (25 Oct 2026)

Her screenshot (Fia Flowers, app): the active tab cut at the Filter pill's edge. Cause: our Filter pill sat beside Hyperzod's tab Swiper (flex), and Hyperzod scrolls the row so the active tab lands at the row's start, partly out of view next to the pill.

Options canvas "HyperGo Store Category Tabs" (Today, A full view, B Filter scrolls, C fade, D top bar). She chose **B · Filter scrolls with the tabs**. Commit 31939ab (backups 2026-10-25_1653_app-new.*, marker 2026-10-25-1700):
- CSS: #ProductCategoriesNav position relative + clipped; .hgn-sfilter absolute at inset-inline-start 16px.
- JS sfRide(): Swiper slidesOffsetBefore = 16 + Filter width + 8, then setTranslate shifted by the same amount; Filter's transform follows Swiper's setTranslate/setTransition: dx = (rtl ? -1 : 1) * (translate − minTranslate()).
- Later (26 Oct) also on computers, see stores-list-rtoys-photos-tabs-26-oct.md.
