# HyperGo appetite accents (22 Oct 2026, commit 21376c8)

Spec lives in reference/design-system.md section 10c.

Decisions from Nouf:
- Banners: design A (mixed carousel, ours then a shop banner). 4 campaigns: Golden Petals (Make their day), Rocky & Eva (Made in Bahrain), Supplmentoz (Gym day, sorted), Arham Gift (Bring the party home). Matched by store id, shown only when the store is nearby + taking orders.
- "This weekend only free delivery" banner NOT published (not true).
- Order card: only while an order is in progress (Hyperzod status 1-4), tracks live; Hyperzod's own strip hidden on Home while it shows.
- Little joys: auto, gifts/flowers stores nearby. Made in Bahrain: shops joined in the last 14 days (from store id).
- Never reuse category pictures outside category tiles.
- Photos must have the main subject centred in the frame.
- New tag: max 2 category tiles.

Open: white top strip bug after back from a category (needs a phone recording; TEMP-DIAGNOSTIC still in app-footer.js).
