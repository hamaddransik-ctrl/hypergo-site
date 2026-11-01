# Cafeteria Azooz store page on the website: squeezed product grid (24 Oct 2026)

## Cause
Our code: the STORE SECTIONS block in web-footer.js (`productOf` and pass 2, "hg-sp-row").
1. Some Azooz categories are on a schedule ("Next available on Sat, 05:00 PM"), so Hyperzod shows them with no "+" button.
2. web-footer.js found "a product" as the closest box around a product name that also holds a "+". For these there was none, so the walk climbed to the box holding all categories and marked it as one product, then laid the whole menu in the first 208px grid column.

## Fix (commit c1ca743)
`productOf` stops at the first box that holds two or more product names (`if (countProducts(el) > 1) return null;`), so a card without a "+" is left alone. Not a Hyperzod issue.

Separate: Azooz shows "0 mins" delivery time (probably empty in the store's admin settings).
