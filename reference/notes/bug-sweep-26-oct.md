# Bug sweep, app + website (26 Oct 2026)

Commit 2b27e40 (backups 2026-10-26_0012_*).

## Fixed
- Missing product photos (Hyperzod's photo files gone, e.g. R-toys, UMAMI "Dr.7 up"): empty box -> store-logo box.
- Recommended tiles: no-photo -> logo box; Arabic "+أضف" text on the + hidden.
- Closed store product sheet: price showed nowhere -> price shown.
- Arabic product sheet button "يضيف" -> "أضف"; English cart panel "1 items" -> "1 item".
- Store info card: bogus distance (6141 km) hidden (only < 100 km shown).
- Arabic store names used where they exist; English names in Arabic no longer cut at their start.
- Store lists only use the nearby list of the current address.
- Little joys no longer disappears/reappears after an address change.
- Product lists cached per language.
- Store info card retries a failed lookup after 30s.
- Screen turning wide without reload (iPad sideways, window widened): phone header styles removed from the computer header.
- Phone store page without category tabs keeps Hyperzod's Filter.
- Section count bubble hidden: while searching, on sections with "View all" (only first 20 shown, so the count was wrong), on empty sections. "View all" restyled as a purple pill.
- Store search offers "Search all products" when sections have "View all".
- Search-bar cart badge counts all stores' carts.
- Arabic: 1px sideways page drag removed.
- Website top bar: Categories link removed (same as Stores).

## Store data for Nouf / merchants (not code)
- R-toys: several products' photos are missing on Hyperzod's server (e.g. Arby's Iron Pistol, Pilot Playset, Hulk Superhero, Dancing Spider-Man). UMAMI Restaurant: Dr.7 up. Re-upload photos.
- Health Point Pharmacy: first category "Medical device" has no products and shows "No products found": hide or fill it in Hyperzod admin.

## Not changed (noted)
- Hyperzod's "You May Also Like" row that appears in a section after adding a product is still Hyperzod's own look.
- Home hides Hyperzod's own Home always; if Home data fails to load the page would be empty (left as is to avoid the old-design flash).
