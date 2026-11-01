# Hyperzod's response to the HyperGo issue report (22 Oct 2026, follow-up 24 Oct)

Hyperzod (contact: Khusroo, calls our side "Adam") answered all 22 points of our PDF report. Everything below is what Hyperzod said, not verified by us.

## Status of our reply (24 Oct)
- SENT to Khusroo on 24 Oct: answers for 19 and 20, and a promise that 21 and 5 follow.
- Points 2 (keyboard closing) and 11 (translation reusing text) are DROPPED: not answered, not mentioned to Hyperzod.
- Still owed as a FOLLOW-UP:
  - 21: one store + product name from the app where the list photo is empty but the pop-up shows it.
  - 5: a screen recording with our own tap fix switched off (needs a switch added first).
- Also promised: check that the stores in 19 have a map location and delivery time set in admin.

## Follow-up (24 Oct)
- 6 (Arabic "Delivery Type" spacing): RESOLVED by Hyperzod. 14 (My Orders back button): ADDRESSED.
- Possible collision: we have our own code for 6 (CSS on the Delivery Type title) and 14 (our own My Orders back button, #hg-orders-back in global-footer-1.js). If their fixes are live, check there are not two back buttons and the spacing is not doubled, then drop our version.
- 17 (/en/ address with Arabic language): only happens when the language is changed by editing the address bar.

## Fixed or will fix (Hyperzod)
- 1 Search header jumping: "resolved by our team". Not re-checked.

## By design / admin settings (Hyperzod)
- 3 Stores open as a full-screen modal from Discovery: intended. 4 Stores can have different layouts.
- 8 No way to add code inside the app itself; use Theme Builder components plus CSS.
- 9 Global = website + app, Web = website only, App = app only. Category names: add translations in Admin Panel > Merchants > Categories; product categories in Merchant Panel > Catalog > Categories (Arabic not added yet).
- 10 Custom HTML/JS in the Custom HTML Footer (loads after initial content).
- 12 No debug build of the app; reproduce on the website with dev tools.
- 13 Previous screens stay loaded on purpose. 15 Language change re-renders everything (slow on low-end phones).
- 16 Labels and typos ("Adress", "Addreses") can be edited in Admin Panel > Settings > Language.
- 18 Search is keyword matching: product name first, then description.
- 22 Native swipe-back is not available in the app.

## Admin-side things that could replace our code (not done)
- Arabic translations for categories in the admin (point 9).
- Fix typos and odd Arabic labels in Admin > Settings > Language (point 16).
