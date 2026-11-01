# Hyperzod's reply (27 Oct 2026)

What Hyperzod said (not verified by us):
- **Publishing the app:** make the build in Hyperzod. App Store: pick that build in App Store Connect and submit for review. Google Play: Test and release > Production > Create new release, upload the .aab from Hyperzod, submit for review.
- **Building the app interface from scratch:** not possible. Use their components and customize them with HTML/CSS through Custom Code (what we do).
- **Loyalty wallet:** already exists as an app. https://help.hyperzod.com/loyalty-wallet#navigate-to-the-loyalty-wallet-app
- **Gift wrapping:** product variants or options, with the wrap styles as choices. https://help.hyperzod.com/add-a-product#product-options-multi-level-addons

Our notes:
- Our code changes need no store release: the app loads app-footer.js, app-new.* and the global files from GitHub Pages every time it opens. A store release is only for the app itself (name, icon, splash, permissions, a new Hyperzod build).
- Gift wrap is set up per product by each merchant.
- Their "not from scratch" warning applies to us: our Home, Search, category and store screens are drawn by our own code on top of their pages. It works, but a Hyperzod update can break it.
