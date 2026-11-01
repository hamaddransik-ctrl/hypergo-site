# Debloat (26 Oct)

Request: "debloat our website and refrain from keeping any old designs in any of our codes once we change them". The site lags and pages flash other layouts.

## Commits

- Backups: 7d6a1b3 (backups/2026-10-26_1731_* for global-footer-1.js, global-footer-2.js, global-footer.css, web-footer.js, web-head.css, app-new.js, app-new.css) and 48bda89 (backups/2026-10-26_1825_design-system.md).
- Change: e622b28. Marker: 2026-10-26-1834.

## Causes that were proven

- **Website start-up race.** global-footer-1.js and global-footer-2.js load before web-footer.js, which is the file that sets `html.hg-new-app`. Their first pass therefore ran the old design: the old phone header styles (hg-wm-style, hg-cart-style) and the old search discovery box. This was seen in the pane and in the cloud browser.
- **Store-page flash.** A store page showed Hyperzod's own look for 2 frames (rafah) to 14 frames (rosella) before html.hgn-store was set. The frame recorder showed 0 such frames after the fix, in both the app and the website.
- **The website loading veil lifted before app-new.js had drawn anything.** It now waits for app-new.js's first pass, using window.__hgnTicks. The 8-second cap still applies.

## What was removed

- **global-footer-1.js (287 → 183 KB):**
  - the old phone header and watermark;
  - address language;
  - nearby logos;
  - the old Home category grid, rows and brands, plus hg-home-v88 (its page colour rule moved to app-new.css);
  - pull-to-refresh;
  - the old View cart bar;
  - the search heading and the mousedown guard;
  - 127 old-design rules in hg-extra-style.
- **global-footer-2.js:**
  - The search discovery box is removed.
  - The cart badge now reads the live Vuex cart instead of parsing the roughly 360 KB vuex copy every second.
  - The 1-second check rests while the tab is hidden.
- **web-footer.js (58 → 35 KB):**
  - removed: category arrows, the brands grid, category photos, the replaced store search, and the 1-second globe timer (aria-haspopup is now set in global-footer-1.js);
  - simplified: the veil.
- **app-new.js:**
  - Store pages now get an immediate pre-paint pass (STORE_PATH / bareStore).
  - The phone header is guarded: it only does a full restyle when its parts or text changed.
  - The 1-second cart-badge timer is gone (the badge is updated on each pass).
  - The rotating-placeholder categories are saved only when they change.
  - The 1.5-second schedule rests while the tab is hidden.
  - bareHeader is phone-only.
  - isStorePath and CICON.clock are removed.
- **CSS:**
  - global-footer.css: 92 rules (discovery, recent-searches, #hg-cat-rows, superseded store-page rules), 132 → 115 KB.
  - web-head.css: the old Home placeholders, 10 → 4 KB.
  - app-new.css: classes that are no longer used (hgn-cc-time, hgn-cc-tags, hgn-joy-s, hgn-tk-tag) and a duplicated cart icon rule.
- **Totals:** about 959 KB → 803 KB.

## Method (for next time)

- **Cloud Playwright harness** (it did not touch her browser and avoided her rate limit; it lived in a Cowork cloud session and is not in this repo):
  - It routed the pexy613 files to a local folder served as same-origin /__hg/, so cssRules could be read.
  - It used a sample Manama location and set the team-unlock flag in localStorage.
- **CSS coverage test:**
  - Each of our rules is blanked in turn, and the computed styles of the rendered elements it matches are compared with the originals; custom properties are included.
  - The blanking is greedy, so a rule that is only redundant because another rule does the same job is still caught.
  - "Dead" means it matched on screen but changed nothing.
  - Pages covered: Home, Stores, New, Search, typed search, 2 categories, 2 stores, product sheet, cart, profile, orders, checkout.
  - Configurations: web phone and computer, app phone, English and Arabic.
- **Rules kept, because they cover screens the test did not visit:**
  - Hyperzod's fallback search results (`.tab-item-merchant`, `#MultiVendorSearch` results);
  - the native category page fallback (hgn-cat-native);
  - the store search page, addresses, checkout, language, forms and the account page.
- **Verification:** screenshots before/after on 10 screens × 5 configurations were pixel-identical, apart from the timing of the rotating placeholder word and the banner slider.

## Owner decisions still open

- Arabic add-button wording (global-footer-1.js "أضف للسلة" vs app-new "أضف").
- IBM Plex vs the system font on the Arabic website.
- The per-minute `?v=` cache-buster, which re-downloads about 800 KB every minute.
- Whether to keep styling for Hyperzod's fallback search results.
