# App speed, opening flash, New tag (25 Oct 2026)

## Changes (markers 2026-10-25-1859; backups backups/2026-10-25_1842_app-new.js, _app-new.css, _app-footer.js)
- New tag: back in the tile's bottom-start corner, flush with the edge; the word starts 12px in (16px on computers).
- Opening flash: app-footer.js covers the app with the off-white veil and purple spinner until the new design is drawn (app-new.css applied, app-new.js run, Home drawn). It lifts by itself after 6s. Optional paste for the App Custom HTML Head box, so the veil shows from the very first paint.
- Speed (app-new.js):
  - stopped rewriting <html>'s class 3 times every 1.5s on every page; each rewrite woke every watcher and restyled the page;
  - no window-width reads (they force a full layout) in the change watcher and the checkout parts;
  - the store page is found once per run, using checkVisibility (no layout);
  - Filter's measuring only runs again when the tabs, Filter, the screen or the language change.

## Measured
- One page-wide restyle (any class change on <html>) took about 185ms on the computer, so about 1s on a phone. Most of that cost comes from Hyperzod's own CSS (Vuetify and their main CSS), not ours.
- Per page, our code adds about 0.2-0.3s of work on the computer during a store open. Hyperzod's server calls are about 0.3-0.5s each, made one after another.

## Still open
- The real phone time needs a measurement on the phone.
- Hyperzod: three back-to-back calls per store open, heavy CSS.
