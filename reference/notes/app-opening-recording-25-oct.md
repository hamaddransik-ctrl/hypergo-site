# Opening recording (25 Oct 2026, 19:07)

## Seen in the recording
- 0-1.6s: Hyperzod's own splash (HyperGo wordmark, native).
- 1.8s: Home drawn before the nearby stores loaded. A shop banner showed first; 0.1s later our campaign "Make their day" took its place. Little joys was added a moment later above Made in Bahrain, pushing it down. A "Your selected location" tooltip showed for about 0.2s; it isn't in our code or Hyperzod's web code, so it is likely the native app.
- Store open: Hyperzod's loading screen for about 2s.

## Fixed (app-new.js / app-new.css, marker 2026-10-25-1922, backups 2026-10-25_1912_*)
- Home's first drawing waits for the nearby stores (2.5s at most) while the opening veil stays on, so Home appears once and complete.
- Little joys shows placeholder cards of the same size while its products load.
- Store layouts are fetched ahead: Hyperzod keeps each store's page layout once fetched (PageBuilder.merchantPages), so the layouts of the stores on screen are requested 3s after opening (2 at a time, 30 at most). Eclerano Kunafa opened in 0.69s instead of 1.27s.
