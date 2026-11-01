# Store search, Filter, language menu, Arabic check (25 Oct 2026)

## Done (commits 7643db2, a53461b, 5213f1d; markers app-new.* 2026-10-25-1818, web-footer.js 2026-10-25-1757)
- Computers, store page: the top bar's Filter is hidden while our Filter shows in the tabs. Our Filter sits first in the row, 10px before the first tab, so it can't cover a tab.
- Phones and the app: Filter stays at the start when every tab fits. In Arabic, Filter rides with the tabs correctly (Swiper keeps the position with the opposite sign there).
- Store search page on computers ("Search <store>" pill): our look in the page column: 48px soft search field with a purple ring while typing, pill buttons, products two per line as white rows.
- New tag on category tiles: a small pill inside the tile's corner.
- Website computers: the globe opens an English / العربية dropdown right under it (uses Hyperzod's own language switch).
- Arabic wording fixed where shown: "مكان الامر" → "تأكيد الطلب" (checkout button), "يضيف" → "أضف", "يعدل أو يكيف" → "قابل للتخصيص", "يبحث في" → "ابحث في".

## Checked in Arabic, no problems found
- Home on phones, Home on computers, store pages phone and computer, checkout on phones.

## Investigated, not changed
- Store opening time: about 1.1s on a fast connection. Hyperzod makes three calls one after another (page, then menu, then products by id). Our code adds no wait.
- "+" flashing: not reproduced. Needs a screen recording of when it happens.
