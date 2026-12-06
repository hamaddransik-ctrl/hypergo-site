# HyperZod Custom Code boxes (since 6 Dec 2026)

Hamad decided (6 Dec 2026) that the theme code lives inside HyperZod's Custom Code boxes instead of loading from
GitHub Pages. This repo stays the master copy and the backup archive. Edit the files here as always (backup, marker,
commit, push), then publish them into the boxes with the steps below. A push alone does not change the live site.

## What each box holds
| Box (setting key) | Content |
|---|---|
| Global Custom HTML Head (custom_html_head) | empty |
| Global Custom HTML Footer (custom_html_footer) | `<style data-hg="global-footer.css">` + hidden copies of global-footer-1.js, global-footer-2.js + runner |
| Web Custom HTML Head (custom_html_head_web) | IBM Plex Sans Arabic font links (the stylesheet line loads without blocking the page: `media="print" onload="this.media='all'"`, since 6 Dec 2026) + `<style>` web-head.css + `<style>` web-custom.css |
| Web Custom HTML Footer (custom_html_footer_web) | hidden copy of web-footer.js + #hg-src-app-new-css + #hg-src-app-new-js + runner |
| App Custom HTML Footer (custom_html_footer_app) | hidden copy of app-footer.js + #hg-src-app-new-css + #hg-src-app-new-js + runner |
| Global/Web/App Custom CSS, App Head | empty |

- Hidden copy = `<script type="text/hg-js" data-name="file.js">…</script>`: the browser does not run it. The runner
  (a small inline script at the end of each footer box) runs every hidden copy in page order once the page is parsed
  (DOMContentLoaded), as a normal global script. That is the same order and timing as the old `<script defer>` lines.
- app-new.css / app-new.js are hidden copies with ids, started by web-footer.js / app-footer.js (style at once, the
  script right after the other files), the same order as when they loaded from GitHub. If the copies are missing,
  both files still load from GitHub Pages.
- Code inside a box must never contain `</script` or `<!--` (the publish step checks this).
- Box code is built into every page's HTML (no separate caching). Since 6 Dec 2026 (Hamad asked for a lighter site) the
  boxes hold the MINIFIED copies from the min/ folder (comments and spaces removed, nothing else changed; marker kept
  on line 1): about 620 KB instead of 890 KB per page on the website, ~135 KB instead of ~222 KB compressed.
- min/ is generated, never edited by hand. After changing a file, regenerate its copy before publishing:
  `npm i terser csso` in a scratch folder, then for CSS `csso.minify(text,{restructure:false,comments:false}).css` and
  for JS `terser.minify(text,{compress:false,mangle:false,format:{comments:false}})`, put the hg-version line back on
  line 1, refuse output containing `</script` or `<!--`, and commit it with the source change.
- Images (cat-icons/, occasion-cutouts/, occasion-photos/, campaigns/): uploaded to HyperZod's image storage
  (cdn-upload.hyperzod.app) on 6 Dec 2026; the links are in window.__hgImg at the top of global-footer-1.js. app-new.js
  (HG_IMG) and web-footer.js (IMG) look pictures up there and fall back to GitHub Pages. A new picture: upload it
  (Theme Builder > Add Assets, or the upload call https://upload.hyperzod.app/upload) and add its link to the map.

## Publish steps
1. Push the change to main as usual and note the commit id (sha).
2. In the Claude browser pane, open https://dhb.hyperzod.app/page-builder?sidebar=themeSettings&themeSetting=customCode
   (Hamad is signed in), then open the page builder frame itself as the top page
   (`location.href=document.querySelector('iframe[src*="cdn-pagebuilder"]').src`).
3. Run the publish script there (it is kept in project memory, "hyperzod-publish"), with the sha. It fetches the
   files from min/ on raw.githubusercontent.com at that sha, builds the five boxes and saves them through
   POST https://api.hyperzod.app/admin/v1/settings/tenant/theme (the same call as the builder's Save button).
4. Check the live site (marker comments are inside the page source).

## Undo (back to loading from GitHub)
Put these loader lines back and empty the other boxes:
- custom_html_head: (empty)
- custom_html_footer: `<link rel="stylesheet" href="https://hamaddransik-ctrl.github.io/hypergo-site/global-footer.css">` + `<script src="https://hamaddransik-ctrl.github.io/hypergo-site/global-footer-1.js" defer></script>` + `<script src="https://hamaddransik-ctrl.github.io/hypergo-site/global-footer-2.js" defer></script>`
- custom_html_head_web: the 3 Google Fonts lines + `<link rel="stylesheet" href="https://hamaddransik-ctrl.github.io/hypergo-site/web-head.css">` + `<link rel="stylesheet" href="https://hamaddransik-ctrl.github.io/hypergo-site/web-custom.css">`
- custom_html_footer_web: `<script src="https://hamaddransik-ctrl.github.io/hypergo-site/web-footer.js" defer></script>`
- custom_html_footer_app: `<script src="https://hamaddransik-ctrl.github.io/hypergo-site/app-footer.js" defer></script>`
