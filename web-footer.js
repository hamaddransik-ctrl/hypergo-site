/* hg-version 2026-12-23-1748 */
/* NEW DESIGN ON THE WEBSITE (2026-10-20): loads app-new.css and app-new.js, the same new design as the app (Home, Search,
   category pages, store pages, Stores near you), on phones and desktop. The app loads the same two files from app-footer.js.
   html.hg-new-app is set right away, so global-footer-1.js stops drawing the old phone header and Home and the loading
   veil below waits for the new Home. A fresh "v" each minute asks GitHub Pages for the newest copy, so pushes show within
   a minute (same as the app). */
(function () {
  try {
    if (window.__hgWebNewDesign) return;
    window.__hgWebNewDesign = 1;
    document.documentElement.classList.add("hg-new-app");
    /* (2026-12-06) the code now lives inside HyperZod's Custom Code boxes: app-new.css / app-new.js sit in the Web footer
       box as hidden copies (#hg-src-app-new-css / -js). The style goes in now; the script runs right after the other box
       files (setTimeout), the same order as when it came from GitHub. Without the copies it still loads from GitHub. */
    var hc = document.getElementById("hg-src-app-new-css"), hj = document.getElementById("hg-src-app-new-js");
    if (hc && hj) {
      var st = document.createElement("style");
      st.setAttribute("data-hg", "app-new.css");
      st.textContent = hc.textContent;
      document.head.appendChild(st);
      setTimeout(function () {
        var sj = document.createElement("script");
        sj.setAttribute("data-hg", "app-new.js");
        sj.textContent = hj.textContent;
        document.head.appendChild(sj);
      }, 0);
      return;
    }
    var BASE = "https://hamaddransik-ctrl.github.io/hypergo-site/";
    var V = "?v=" + Math.floor(Date.now() / 60000);
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = BASE + "app-new.css" + V;
    document.head.appendChild(l);
    var s = document.createElement("script");
    s.src = BASE + "app-new.js" + V;
    s.async = false;
    document.head.appendChild(s);
  } catch (e) {}
})();

(() => {
  "use strict";
  /* (2026-10-20): run-once guard, like the other blocks in this file */
  if (window.__hgWebTranslate) return;
  window.__hgWebTranslate = true;

  const AR = new Map([
    ["Everything Bahrain Loves, All in One Place", "كل اللي تحبه في البحرين، في مكان واحد."],
    ["Everything Bahrain Loves, All in One Place.", "كل اللي تحبه في البحرين، في مكان واحد."],
    [
      "Discover great products from local stores, enjoy more choice, and get your order delivered anywhere in Bahrain.",
      "اكتشف منتجات من محلات في كل أنحاء البحرين، واستمتع بخيارات أكثر وتوصيل لطلبك في جميع أنحاء البحرين."
    ],
    ["Become a Vendor", "ابدأ البيع معنا"],
    ["Browse Categories", "تصفح الأقسام"],

    ["Food", "مطاعم"],
    ["Retail", "تسوق"],
    ["Retail Trade", "تسوق"],
    ["Flowers", "ورد"],
    ["Beauty", "تجميل"],
    ["Electronics", "إلكترونيات"],
    ["Perfumes", "عطور"],
    ["Fashion", "أزياء"],
    ["Pharmacy", "صيدليات"],
    ["Pharmacies", "صيدليات"],
    ["Nutrition", "تغذية"],
    ["Pets", "حيوانات أليفة"],
    ["Grocery", "سوبرماركت"],
    ["Groceries", "سوبرماركت"],
    ["Supermarket", "سوبرماركت"],
    ["Supermarkets", "سوبرماركت"],
    ["Home Goods", "مستلزمات المنزل"],
    ["Home", "مستلزمات المنزل"],
    ["Sports", "رياضة"],
    ["Toys", "ألعاب"],
    ["Gift Shop", "هدايا"],
    ["Gifts", "هدايا"],
    ["Baby Care", "مستلزمات الأطفال"],
    ["Party Stores", "حفلات وبالونات"],
    ["Balloons/Party Stores", "حفلات وبالونات"],
    ["Party", "حفلات وبالونات"]
  ]);

  /* (2026-10-20): "Home" is also an ordinary link label, so it is translated only inside the home category row and the
     home sections; elsewhere it was turning into "مستلزمات المنزل". The other words are translated everywhere, as before. */
  const SCOPED = new Set(["Home"]);
  const SCOPE_SEL = "#ProductCategories,#hg-cat-rows";

  /* (2026-10-20): the category-image marking (CATEGORY_ALIASES, findCategorySection, closestCategoryCard,
     markCategoryImages) is removed. It ran on every page change, scanning every element's text on pages without
     #ProductCategories, and its data-hg-category-* marks were read by no CSS or JS. The category photos block at the end
     of this file matches the tiles by their alt text. */

  const originals = new Map();

  function normalize(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }
  /* (2026-10-20): shared with the category photos block below, which writes its Arabic label directly */
  window.__hgWebAr = (text) => AR.get(normalize(text)) || null;

  function isArabic() {
    return (document.documentElement.lang || "").toLowerCase().startsWith("ar");
  }

  function blocked(node) {
    const el = node?.parentElement;
    if (!el) return true;

    return Boolean(
      el.closest(
        "script,style,noscript,svg,canvas,iframe,input,textarea,select,option,code,pre,[contenteditable='true']"
      )
    );
  }

  /* =========================================================
     TEXT TRANSLATION
     ========================================================= */

  function translateNode(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE || blocked(node)) return;

    const current=node.nodeValue||"", saved=originals.get(node);
    // Vue can reuse a text node for a different label. Never restore a stale translation over new content.
    if(saved!=null&&normalize(current)!==normalize(saved)&&normalize(current)!==AR.get(normalize(saved)))originals.delete(node);
    const originalRaw = originals.get(node) ?? current;
    const originalText = normalize(originalRaw);
    if (!originalText) return;

    const translation = AR.get(originalText);
    if (!translation) return;
    if (SCOPED.has(originalText) && !(node.parentElement && node.parentElement.closest(SCOPE_SEL))) return;

    if (!originals.has(node)) originals.set(node, node.nodeValue);

    const leading = originalRaw.match(/^\s*/)?.[0] || "";
    const trailing = originalRaw.match(/\s*$/)?.[0] || "";

    const next=leading + translation + trailing;
    if(node.nodeValue!==next)node.nodeValue=next;
  }

  function translateTree(root) {
    if (!root || !isArabic()) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateNode(walker.currentNode);
  }

  function restoreEnglish() {
    for (const [node, value] of originals.entries()) {
      if (!node.isConnected) {
        originals.delete(node);
        continue;
      }
      if(normalize(node.nodeValue)===AR.get(normalize(value))&&node.nodeValue!==value)node.nodeValue=value;
      originals.delete(node);
    }
  }

  /* =========================================================
     SYNC
     ========================================================= */

  function cleanup() {
    for (const node of originals.keys()) if (!node.isConnected) originals.delete(node);
  }

  function fullSync() {
    cleanup();
    if (isArabic()) translateTree(document.body);
    else restoreEnglish();
  }

  /* (2026-10-20): a page change no longer walks the whole page. Only the nodes the change added, or the text it changed,
     are translated; the whole page is walked at start and when the language (lang/dir) changes. */
  const pending = new Set();
  let fullPending = false;
  let scheduled = false;

  function flush() {
    scheduled = false;
    const all = fullPending, nodes = Array.from(pending);
    fullPending = false;
    pending.clear();
    if (all) { fullSync(); return; }
    cleanup();
    if (!isArabic()) { restoreEnglish(); return; }
    for (const n of nodes) {
      if (!n.isConnected) continue;
      if (n.nodeType === Node.TEXT_NODE) translateNode(n);
      else if (n.nodeType === Node.ELEMENT_NODE) translateTree(n);
    }
  }

  function scheduleSync() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(flush);
  }

  function start() {
    fullSync();

    new MutationObserver(() => { fullPending = true; scheduleSync(); }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", "dir"]
    });

    new MutationObserver((recs) => {
      for (const r of recs) {
        if (r.type === "characterData") pending.add(r.target);
        else for (const n of r.addedNodes) pending.add(n);
      }
      scheduleSync();
    }).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();

/* PAGE-LOAD VEIL: release (website only). The veil itself lives in web-head.css so it is on screen from the first paint.
   It lifts once the page is really showing our design: Hyperzod has rendered the page and its content has stopped
   arriving for a moment, global-footer.css and global-footer-1.js are in, app-new.js has drawn the page at least once
   (2026-10-26: the veil used to lift before app-new.js had loaded, so Hyperzod's own layout showed for a moment), and on
   Home our new Home (#hgn-home) is drawn. Hard cap: the veil is always lifted after 8s, so a slow or failed request never
   leaves visitors stuck. */
(() => {
  "use strict";
  if (window.__hgWebVeil) return;
  window.__hgWebVeil = true;

  const root = document.documentElement;
  const CAP_MS = 8000;
  const QUIET_MS = 250;
  const started = Date.now();
  let lastChange = Date.now();
  let done = false;
  let mo = null;

  function isHomeRoute() {
    /* (2026-10-20): /en/home and /ar/home are the home page too (same test as app-new.js isHomePath) */
    return /^\/(en|ar)?(\/home)?\/?$/.test(location.pathname) || !!document.getElementById("MultiVendorHome");
  }

  function globalCssReady() {
    const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).filter((l) => /global-footer\.css/.test(l.href || ""));
    if (!links.length) return !!document.getElementById("hg-extra-style");
    return links.every((l) => { try { return !!l.sheet; } catch (e) { return true; } });
  }

  function pageRendered() {
    return !!document.querySelector('#app [id^="MultiVendor"], #app [class*="scheme-"], #MainFooter');
  }

  function homeReady() {
    return !isHomeRoute() || !!document.getElementById("hgn-home");
  }

  function ready() {
    return pageRendered() && globalCssReady() && !!document.getElementById("hg-extra-style") && window.__hgnTicks > 0 &&
      homeReady() && Date.now() - lastChange >= QUIET_MS;
  }

  function release() {
    if (done) return;
    done = true;
    /* let the global restyle pass (60ms debounce) finish before fading */
    setTimeout(() => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        root.classList.add("hg-web-ready");
        setTimeout(() => root.classList.add("hg-web-done"), 300);
      }));
    }, 120);
  }

  let queued = false;
  function check() {
    if (done || queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      try {
        if (ready() || Date.now() - started > CAP_MS) release();
      } catch (e) { release(); }
    });
  }

  function start() {
    mo = new MutationObserver((recs) => {
      for (const r of recs) { if (r.type === "childList" && r.target.closest && r.target.closest("#app")) { lastChange = Date.now(); break; } }
      check();
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener("load", check);
    setTimeout(release, CAP_MS);
    /* stylesheets finishing and quiet periods don't mutate the DOM - keep re-checking */
    const iv = setInterval(() => {
      if (done) { clearInterval(iv); if (mo) mo.disconnect(); return; }
      check();
    }, 100);
    check();
  }

  start();
})();

/* STORE SECTIONS — one look for every product section on every store page (website).
   Our grid rules only reached the three Hyperzod product layouts named in the code (Recommended Products,
   .scheme-merchant-product-grid-card and .product-horizontal-cards). Some stores also get a fourth layout - bordered
   cards in one sideways row, sometimes with arrows - which none of those rules reach, so it kept Hyperzod's own look.
   This finds product rows by what they hold instead of by class name: a product is the box around a product name
   (.product-name) that also holds its "+" button (.add-btn / .add-product-btn); a row is the element that holds two
   or more product names. The
   rows our rules already lay out as the grid (.product-horizontal-cards, the category grid .special-listing-inner>.tw-grid
   and Recommended Products) are left alone. Every other row is marked and laid out like the
   styled grid (5 per row on desktop, same gaps, no borders, no arrows, no sideways scrolling). Nothing is removed,
   moved or re-created, so the "+" button and opening a product work as before.
   Text (2026-10-05): our name/price rules are also tied to class names (Recommended, .cat-section, the card classes),
   so sections Hyperzod renders another way kept Hyperzod's own text (lighter grey, or bolder). Every product found on
   the store page - in every section, Recommended included - is now marked .hg-sp-txt and gets the one text style we
   use: name 16px / 400 / #1B2023 / 1.3, price 16px / 500 / #1B2023 (design-system 10a #7, #8).
   Fix (2026-10-05): a section with only one product made the "walk up until two products" step climb past its own
   section to the box holding ALL sections, which was then laid out as the 5-column grid (sections side by side, tiny
   products). A row may now never hold a section title: a heading that is not inside a product. If the walk reaches
   a title before it finds two products, that product is left alone. */
(() => {
  "use strict";
  /* (2026-10-20): run-once guard, like the other blocks in this file */
  if (window.__hgStoreSections) return;
  window.__hgStoreSections = true;
  function styledRow(row) {
    return row.matches(".product-horizontal-cards,.special-listing-inner>.tw-grid") || !!row.closest(".scheme-product-recommendation-section,.product-horizontal-cards");
  }
  const CSS =
    /* the row: wrapping grid, same columns and gaps as the styled sections */
    ".scheme-merchant-page .hg-sp-row{display:grid !important;grid-template-columns:repeat(2,minmax(0,1fr)) !important;gap:28px 12px !important;align-items:start !important;" +
      "width:100% !important;max-width:none !important;margin:0 !important;padding:0 !important;overflow:visible !important;transform:none !important;flex-wrap:wrap !important;}" +
    "@media (min-width:600px){.scheme-merchant-page .hg-sp-row{grid-template-columns:repeat(3,minmax(0,1fr)) !important;gap:32px 20px !important;}}" +
    "@media (min-width:960px){.scheme-merchant-page .hg-sp-row{grid-template-columns:repeat(5,minmax(0,1fr)) !important;gap:40px 28px !important;}}" +
    /* wrappers between the section and the row that clipped it into one sideways line */
    ".scheme-merchant-page .hg-sp-clip{overflow:visible !important;transform:none !important;width:100% !important;max-width:none !important;}" +
    /* each product: no card, no border, no fixed slider width */
    ".scheme-merchant-page .hg-sp-cell{width:auto !important;min-width:0 !important;max-width:none !important;flex:none !important;margin:0 !important;padding:0 !important;" +
      "transform:none !important;height:auto !important;border:0 !important;border-radius:0 !important;background:transparent !important;box-shadow:none !important;}" +
    ".scheme-merchant-page .hg-sp-cell :is(.v-card,.v-card-text,div,a):not(.add-btn):not(.add-product-btn){border-color:transparent !important;box-shadow:none !important;}" +
    ".scheme-merchant-page .hg-sp-cell .v-card{background:transparent !important;}" +
    ".scheme-merchant-page .hg-sp-cell .v-card__underlay,.scheme-merchant-page .hg-sp-cell .v-card::before,.scheme-merchant-page .hg-sp-cell .v-card::after{display:none !important;}" +
    ".scheme-merchant-page .hg-sp-cell .v-card-text{padding:0 !important;}" +
    /* the picture: square, rounded, same grey backing as the styled sections, never stretched */
    ".scheme-merchant-page .hg-sp-img{position:relative !important;width:100% !important;height:auto !important;aspect-ratio:1/1 !important;margin:0 !important;border:0 !important;" +
      "border-radius:14px !important;background:#F5F5F5 !important;overflow:hidden !important;}" +
    ".scheme-merchant-page .hg-sp-img img{width:100% !important;height:100% !important;object-fit:cover !important;}" +
    ".scheme-merchant-page .hg-sp-img .v-responsive,.scheme-merchant-page .hg-sp-img .v-img{width:100% !important;height:100% !important;}" +
    ".scheme-merchant-page .hg-sp-img .v-responsive__sizer{padding-bottom:0 !important;}" +
    /* name and price: the values the styled sections use on desktop */
    ".scheme-merchant-page .hg-sp-cell .product-name{margin:10px 0 0 !important;color:#1B2023 !important;font-size:16px !important;font-weight:400 !important;line-height:1.3 !important;" +
      "min-height:41.6px !important;display:-webkit-box !important;-webkit-box-orient:vertical !important;-webkit-line-clamp:2 !important;overflow:hidden !important;overflow-wrap:anywhere !important;}" +
    ".scheme-merchant-page .hg-sp-cell .price{margin-top:10px !important;}" +
    ".scheme-merchant-page .hg-sp-cell .price,.scheme-merchant-page .hg-sp-cell .price *{font-size:16px !important;font-weight:500 !important;color:#1B2023 !important;}" +
    ".scheme-merchant-page .hg-sp-cell .product-description{display:none !important;}" +
    /* text for every product in every section; id + doubled classes only to beat the existing #app rules in global-footer.css (!important there too).
       2026-10-08: not for .product-card-horizontal / .scheme-merchant-product-grid-card - the STORE PRODUCT CARDS rules in global-footer.css
       style those on the website and in the app alike (this file runs on the website only). */
    "html body #app .scheme-merchant-page .hg-sp-txt.hg-sp-txt .product-name.product-name:not(:is(.product-card-horizontal,.scheme-merchant-product-grid-card) *){color:#1B2023 !important;font-size:16px !important;font-weight:400 !important;line-height:1.3 !important;}" +
    "html body #app .scheme-merchant-page .hg-sp-txt.hg-sp-txt .price.price:not(:is(.product-card-horizontal,.scheme-merchant-product-grid-card) *),html body #app .scheme-merchant-page .hg-sp-txt.hg-sp-txt .price.price:not(:is(.product-card-horizontal,.scheme-merchant-product-grid-card) *) *{color:#1B2023 !important;font-size:16px !important;font-weight:500 !important;}" +
    /* slider leftovers: copies a slider adds for endless scrolling, and the arrow buttons */
    ".scheme-merchant-page .hg-sp-row>.swiper-slide-duplicate,.scheme-merchant-page .hg-sp-arrow{display:none !important;}";

  function addStyle() {
    if (document.getElementById("hg-sp-style")) return;
    const st = document.createElement("style");
    st.id = "hg-sp-style";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* (2026-10-20): during pass 2 the product count and the section-title test of each element are remembered, so
     products that share the same ancestors no longer repeat the same searches. Pass 2 only adds hg-sp-row/-cell/-img/
     -clip/-arrow classes, which neither test reads, so the answers cannot change during the pass. */
  let countMemo = null, titleMemo = null;
  function countProducts(el) {
    if (countMemo && countMemo.has(el)) return countMemo.get(el);
    const n = el.querySelectorAll(".product-name").length;
    if (countMemo) countMemo.set(el, n);
    return n;
  }

  /* the product a name belongs to: the closest element around the name that also holds the "+" button.
     (2026-10-24): a product holds exactly one name. A name whose own card has no "+" (Hyperzod hides it while a category is
     scheduled or unavailable) used to climb to a box holding other products' "+" buttons - sometimes the whole menu, which
     was then marked as one product and squeezed into the first grid column. The climb now stops at the first box that holds
     two or more names (a row or a whole menu, never a product): that name is left alone. */
  function productOf(name, page) {
    for (let el = name.parentElement; el && el !== page; el = el.parentElement) {
      if (countProducts(el) > 1) return null;
      if (el.querySelector(".add-btn,.add-product-btn")) return el;
    }
    return null;
  }

  function markImage(cell) {
    if (cell.querySelector(".hg-sp-img")) return;
    const img = cell.querySelector("img");
    if (!img) return;
    /* the outermost box around the picture that does not also hold the name or price */
    let frame = img.parentElement, best = null;
    for (let el = frame; el && el !== cell; el = el.parentElement) {
      if (el.querySelector(".product-name,.price")) break;
      best = el;
    }
    if (best) best.classList.add("hg-sp-img");
  }

  /* a section title: a heading that is not inside a product (product names and prices are headings too) */
  function hasTitle(el) {
    if (titleMemo && titleMemo.has(el)) return titleMemo.get(el);
    const v = Array.prototype.some.call(el.querySelectorAll("h1,h2,h3,h4"), (h) => !h.closest(".hg-sp-txt"));
    if (titleMemo) titleMemo.set(el, v);
    return v;
  }

  function apply() {
    const page = document.querySelector(".scheme-merchant-page");
    if (!page) return;
    addStyle();
    /* pass 1: mark every product, so headings inside products can be told apart from section titles */
    const found = [];
    page.querySelectorAll(".product-name").forEach((name) => {
      if (name.closest(".product-popup,.scheme-cart-panel,#cartItems,#cartItems2")) return;
      const prod = productOf(name, page);
      if (!prod) return;
      if (!prod.classList.contains("hg-sp-txt")) prod.classList.add("hg-sp-txt");
      found.push([name, prod]);
    });
    /* pass 2: lay out the rows */
    countMemo = new Map(); titleMemo = new Map();
    const doneRows = new Set();
    try { found.forEach(([name, prod]) => {
      if (name.closest(".hg-sp-cell") || name.closest(".scheme-product-recommendation-section")) return;
      /* walk up from the product until an element holds two or more products: that is the row; the step below it is the cell.
         Stop if the walk reaches a section title: the product's own section ends there, so it is never a row. */
      let cell = prod, row = prod.parentElement;
      while (row && row !== page && countProducts(row) < 2) {
        if (hasTitle(row)) return;
        cell = row; row = row.parentElement;
      }
      if (!row || row === page || hasTitle(row)) return;
      if (styledRow(row)) return;
      if (!row.classList.contains("hg-sp-row")) row.classList.add("hg-sp-row");
      if (!cell.classList.contains("hg-sp-cell")) cell.classList.add("hg-sp-cell");
      markImage(cell);
      /* (2026-10-20): the section, clipping and arrow work below depends only on the row: once per row per pass */
      if (doneRows.has(row)) return;
      doneRows.add(row);
      /* section = the closest ancestor of the row that also holds a section title */
      let section = row.parentElement;
      while (section && section !== page && !hasTitle(section)) section = section.parentElement;
      if (!section || section === page) return;
      /* undo the sideways clipping between the section and the row */
      for (let el = row.parentElement; el && el !== section; el = el.parentElement) {
        const cs = getComputedStyle(el);
        if ((cs.overflowX !== "visible" || cs.transform !== "none" || cs.display === "flex") && !el.classList.contains("hg-sp-clip")) el.classList.add("hg-sp-clip");
      }
      /* arrow buttons: buttons in the section that are outside every product and have no text */
      section.querySelectorAll("button").forEach((b) => {
        if (b.closest(".hg-sp-row") || b.classList.contains("hg-sp-arrow")) return;
        if (b.closest("#ProductCategoriesNav")) return;
        if ((b.textContent || "").trim()) return;
        if (!b.querySelector("svg,i,.v-icon")) return;
        b.classList.add("hg-sp-arrow");
      });
    }); } finally { countMemo = null; titleMemo = null; }
  }

  let queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    setTimeout(() => { queued = false; try { apply(); } catch (e) {} }, 120);
  }
  try {
    new MutationObserver((recs) => {
      for (const r of recs) {
        const t = r.target;
        if (t && t.nodeType === 1 && t.closest && t.closest(".hg-sp-cell")) continue;
        queue();
        return;
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  queue();
})();

/* TOP BAR SEARCH ON A STORE PAGE (website, 2026-10-24): the purple top bar's search field (#navSearchBar) opened
   Hyperzod's own store search screen (/<lang>/m/<store>/search) whenever a store page was open (Hyperzod's header sends it
   there when it has a store loaded). On store pages and that store search screen, a click on the field now opens our Search
   page (/<lang>/search, the same page it opens from Home); the field keeps the focus, so typing carries on there with our
   results. The field's own buttons (Ask) are left alone. Elsewhere the field works as before. */
(() => {
  "use strict";
  if (window.__hgTopSearch) return;
  window.__hgTopSearch = true;
  document.addEventListener("click", (ev) => {
    const t = ev.target;
    if (!t || !t.closest || !t.closest("#navSearchBar, .web-main-search") || t.closest("button")) return;
    let R = null, r = null;
    try { R = document.querySelector("#app").__vue_app__.config.globalProperties.$router; r = R.currentRoute.value; } catch (e) {}
    if (!R || !r || !/^\/(en|ar)\/m\//.test(r.path)) return;
    ev.stopPropagation();
    const inp = document.getElementById("navSearchBar");
    if (inp && document.activeElement !== inp) { try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); } }
    const lang = (r.params && r.params.lang) || (/^\/ar\//.test(r.path) ? "ar" : "en");
    R.push("/" + lang + "/search").catch(() => {});
  }, true);
})();

/* DRAG TO SCROLL ON DESKTOP (website, 2026-10-24): every sideways row (banners, Little joys, Our favourites, category tiles,
   tabs and chips, the products in a store card, ...) is a native sideways scroller with its scrollbar hidden. A finger can
   swipe it, but with a mouse there was no way to move it. With a mouse (not touch, not a pen), press and drag any row that
   scrolls sideways to move it. A drag of 6px or more does not count as a click, so dragging over a product or store does
   not open it; a plain click still does. The row's snapping is paused while dragging and comes back on release, so it
   settles on a card like a swipe does. Nothing changes on phones or in the app. */
(() => {
  "use strict";
  if (window.__hgDragRows) return;
  window.__hgDragRows = true;
  const MIN = 6;
  function rowOf(el) {
    for (let n = el; n && n !== document.body && n.nodeType === 1; n = n.parentElement) {
      if (n.scrollWidth <= n.clientWidth + 1) continue;
      const ox = getComputedStyle(n).overflowX;
      if (ox === "auto" || ox === "scroll") return n;
    }
    return null;
  }
  let row = null, x0 = 0, left0 = 0, moved = false, snap = "", behavior = "";
  function end() {
    if (!row) return;
    const r = row;
    row = null;
    document.documentElement.classList.remove("hg-dragging");
    if (moved) {
      r.style.scrollSnapType = snap;   /* restoring the snapping settles the row on the nearest card */
      r.style.scrollBehavior = behavior;
    }
  }
  document.addEventListener("pointerdown", (ev) => {
    if (ev.pointerType !== "mouse" || ev.button !== 0) return;
    const t = ev.target;
    if (!t || !t.closest || t.closest("input,textarea,select,[contenteditable='true']")) return;
    const r = rowOf(t);
    if (!r) return;
    row = r; x0 = ev.clientX; left0 = r.scrollLeft; moved = false;
  }, true);
  document.addEventListener("pointermove", (ev) => {
    if (!row) return;
    if (!(ev.buttons & 1)) { end(); return; }
    const dx = ev.clientX - x0;
    if (!moved) {
      if (Math.abs(dx) < MIN) return;
      moved = true;
      snap = row.style.scrollSnapType; behavior = row.style.scrollBehavior;
      row.style.scrollSnapType = "none";
      row.style.scrollBehavior = "auto";
      document.documentElement.classList.add("hg-dragging");
    }
    row.scrollLeft = left0 - dx;
    ev.preventDefault();
  }, true);
  document.addEventListener("pointerup", () => {
    if (row && moved) {
      /* the click that follows this release is the end of a drag, not a tap */
      const stop = (e) => { e.preventDefault(); e.stopPropagation(); };
      document.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => document.removeEventListener("click", stop, true), 0);
    }
    end();
  }, true);
  document.addEventListener("pointercancel", end, true);
  /* no ghost image of a picture or link while dragging a row */
  document.addEventListener("dragstart", (ev) => { if (ev.target && ev.target.closest && rowOf(ev.target)) ev.preventDefault(); }, true);
  try {
    const st = document.createElement("style");
    st.textContent = "html.hg-dragging,html.hg-dragging *{cursor:grabbing !important;user-select:none !important;}";
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();

/* LANGUAGE DROPDOWN ON THE GLOBE (website computers, 960px and wider, 2026-10-25): the globe at the end of the top bar is
   Hyperzod's menu button (#NavBtn); it opened a side panel whose only item is Language, which then opened the language list.
   Now the globe opens a small list right under it: English and العربية, the current one purple with a tick. Picking one
   calls Hyperzod's own language switch (setLocale of its side-menu), the same thing its list did. If that can't be found,
   the globe opens Hyperzod's panel as before. Closes on a click outside, Escape, scrolling or resizing. */
(function () {
  "use strict";
  if (window.__hgLangDD) return;
  window.__hgLangDD = 1;
  var WIDE = window.matchMedia("(min-width: 960px)");
  var LABEL = { en: "English", ar: "العربية" };
  var TICK = "<svg aria-hidden='true' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12.5l4.5 4.5L19 7.5'/></svg>";
  var menu = null, btn = null, cmp = null;
  function store() { try { return document.querySelector("#app").__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  /* Hyperzod's side-menu component (it holds setLocale and the list of languages) */
  function sideMenu() {
    if (cmp && !cmp.isUnmounted) return cmp;
    cmp = null;
    try {
      var root = document.querySelector("#app").__vue_app__._container._vnode.component;
      var seen = new Set();
      var walk = function (v, d) {
        if (!v || cmp || d > 400) return;
        if (v.component) {
          var c = v.component;
          if (seen.has(c)) return;
          seen.add(c);
          if (c.proxy && typeof c.proxy.setLocale === "function" && Array.isArray(c.proxy.locales)) { cmp = c; return; }
          walk(c.subTree, d + 1);
          return;
        }
        if (Array.isArray(v.children)) for (var i = 0; i < v.children.length; i++) walk(v.children[i], d + 1);
        if (v.suspense) walk(v.suspense.activeBranch, d + 1);
      };
      walk(root.subTree, 0);
    } catch (e) {}
    return cmp;
  }
  function cur() {
    var l = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
    return l === "ar" ? "ar" : "en";
  }
  function style() {
    if (document.getElementById("hg-langdd-style")) return;
    var st = document.createElement("style");
    st.id = "hg-langdd-style";
    st.textContent =
      "#hg-langdd{position:fixed;z-index:20000;min-width:180px;padding:6px;box-sizing:border-box;border-radius:16px;background:#FFFFFF;" +
        "box-shadow:0 12px 24px -14px rgba(54,25,133,.45),0 0 0 1px rgba(54,25,133,.06);display:flex;flex-direction:column;gap:2px;}" +
      "#hg-langdd button{display:flex;align-items:center;justify-content:space-between;gap:12px;height:40px;padding:0 12px;border:0;border-radius:10px;" +
        "background:none;font:inherit;font-size:14px;color:#1B2023;cursor:pointer;text-align:start;}" +
      "#hg-langdd button:hover,#hg-langdd button:focus-visible{background:#F6F3FD;outline:none;}" +
      "#hg-langdd button[aria-checked='true']{color:#5A29DE;font-weight:700;}" +
      "#hg-langdd button[aria-checked='false'] svg{visibility:hidden;}" +
      "#hg-langdd button[lang='ar']{font-family:inherit;}";
    document.head.appendChild(st);
  }
  function close() {
    if (menu) { menu.remove(); menu = null; }
    if (btn) btn.setAttribute("aria-expanded", "false");
    document.removeEventListener("keydown", onKey, true);
  }
  function onKey(e) { if (e.key === "Escape") { close(); if (btn) btn.focus(); } }
  function place() {
    if (!menu || !btn) return;
    var r = btn.getBoundingClientRect();
    menu.style.top = Math.round(r.bottom + 8) + "px";
    var rtl = getComputedStyle(btn).direction === "rtl";
    menu.setAttribute("dir", rtl ? "rtl" : "ltr");
    if (rtl) { menu.style.left = Math.round(r.left) + "px"; menu.style.right = "auto"; }
    else { menu.style.right = Math.round(window.innerWidth - r.right) + "px"; menu.style.left = "auto"; }
  }
  function open(b) {
    var sm = sideMenu();
    if (!sm) return false;
    style();
    btn = b;
    var now = cur();
    var list = (sm.proxy.locales || []).filter(function (l) { return l && (l.locale === "en" || l.locale === "ar"); });
    if (!list.length) return false;
    menu = document.createElement("div");
    menu.id = "hg-langdd";
    menu.setAttribute("role", "menu");
    list.forEach(function (l) {
      var it = document.createElement("button");
      it.type = "button";
      it.setAttribute("role", "menuitemradio");
      it.setAttribute("lang", l.locale);
      it.setAttribute("aria-checked", l.locale === now ? "true" : "false");
      it.innerHTML = "<span>" + LABEL[l.locale] + "</span>" + TICK;
      it.addEventListener("click", function () {
        close();
        if (l.locale === cur()) return;
        try { sideMenu().proxy.setLocale(l); } catch (e) {}
      });
      menu.appendChild(it);
    });
    document.body.appendChild(menu);
    b.setAttribute("aria-expanded", "true");
    place();
    document.addEventListener("keydown", onKey, true);
    var first = menu.querySelector("[aria-checked='true']") || menu.firstChild;
    if (first) first.focus({ preventScroll: true });
    return true;
  }
  /* (2026-12-06) the footer's English / العربية buttons use the same language switch */
  window.__hgSetLang = function (code) {
    var sm = sideMenu();
    var l = sm && (sm.proxy.locales || []).filter(function (x) { return x && x.locale === code; })[0];
    if (!l) return false;
    try { sm.proxy.setLocale(l); return true; } catch (e) { return false; }
  };
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("#AppBar #NavBtn") : null;
    if (b && WIDE.matches) {
      if (menu) { e.preventDefault(); e.stopImmediatePropagation(); close(); return; }
      if (open(b)) { e.preventDefault(); e.stopImmediatePropagation(); try { var s = store(); if (s) s.commit("sidePanel", ["menu", false]); } catch (x) {} }
      return;
    }
    if (menu && !menu.contains(e.target)) close();
  }, true);
  window.addEventListener("scroll", function () { if (menu) close(); }, true);
  window.addEventListener("resize", function () { if (menu) close(); });
})();

/* WEBSITE FOOTER (option 5 "on-brand", chosen by Hamad 2026-12-06; styles in web-custom.css). Hyperzod's own footer
   (#MainFooter: logo, 5 links, app badges, Instagram, copyright on plain black) is kept in the page but hidden, and our
   footer #hg-foot is drawn inside it: the title "Everything Bahrain loves, all in one place." (Made in Bahrain look), the
   app badges and 3D pictures, Shop by category (8 categories, their Hyperzod ids are the ones app-new.js CAT_PHOTOS uses),
   About / Contact / Privacy / Terms, Instagram, the "Join as a Vendor" card, copyright and English / العربية.
   Every link, the logo and the badges are read from Hyperzod's hidden footer, so they stay the real ones; links inside the
   site open with Hyperzod's router (no page reload). Redrawn when the language changes or Hyperzod redraws its footer.
   Hyperzod's footer is not shown in the app and this file only runs on the website. */
(function () {
  "use strict";
  if (window.__hgWebFoot) return;
  window.__hgWebFoot = 1;
  var BASE = "https://hamaddransik-ctrl.github.io/hypergo-site/";
  /* (2026-12-06) pictures come from HyperZod's image storage (window.__hgImg, global-footer-1.js), GitHub Pages if missing */
  var IMG = function (p) { return (window.__hgImg && window.__hgImg[p]) || BASE + p; };
  var CATS = [
    ["food", "6a9beeebdda6795f8c065933", "Food", "مطاعم"],
    ["flowers", "6a9bee55dda6795f8c065932", "Flowers", "ورد"],
    ["perfumes", "6a9bf0ae288fb9d9e903a7e8", "Perfumes", "عطور"],
    ["fashion", "6a9bef4fdda6795f8c065935", "Fashion", "أزياء"],
    ["electronics", "6a9bee60288fb9d9e903a7e2", "Electronics", "إلكترونيات"],
    ["groceries", "6a9beef4dda6795f8c065934", "Groceries", "سوبرماركت"],
    ["gifts", "6a9bf0d4288fb9d9e903a7e9", "Gifts", "هدايا"],
    ["toys", "6a9bf205dda6795f8c065937", "Toys", "ألعاب"]
  ];
  var TXT = {
    en: { a: "Everything Bahrain loves,", b: "all in one place.", sub: "Discover shops from all over Bahrain.", cats: "Shop by category",
      hg: "HyperGo", about: "About Us", contact: "Contact Us", faq: "FAQ", deliv: "Delivery &amp; Returns", legal: "Legal", priv: "Privacy Policy", terms: "Terms And Conditions",
      follow: "Follow us", sellT: "Grow your business with HyperGo.", sellP: "Open your shop online and reach more customers.",
      join: "Join as a Vendor", copy: "© " + new Date().getFullYear() + " HyperGo. All rights reserved." },
    ar: { a: "كل اللي تحبه في البحرين،", b: "في مكان واحد.", sub: "اكتشف محلات من كل أنحاء البحرين.", cats: "تسوّق حسب الفئة",
      hg: "HyperGo", about: "من نحن", contact: "تواصل معنا", faq: "الأسئلة الشائعة", deliv: "التوصيل والإرجاع", legal: "قانوني", priv: "سياسة الخصوصية", terms: "الشروط والأحكام",
      follow: "تابعنا", sellT: "طوّر نشاطك التجاري مع HyperGo.", sellP: "افتح محلك أونلاين ووصل لعملاء أكثر.",
      join: "انضم كبائع", copy: "© " + new Date().getFullYear() + " HyperGo. جميع الحقوق محفوظة." }
  };
  var SERR = '<svg viewBox="0 0 84 300" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M84 0H30L0 30L30 60L0 90L30 120L0 150L30 180L0 210L30 240L0 270L30 300H84Z"/></svg>';
  var IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg>';
  var GO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var drawnKey = "";

  function lang() { return (document.documentElement.getAttribute("lang") || "en").slice(0, 2) === "ar" ? "ar" : "en"; }
  function esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }
  function router() { try { return document.querySelector("#app").__vue_app__.config.globalProperties.$router; } catch (e) { return null; } }
  /* the display fonts of the title: the same Google Fonts link app-new.js adds (same id, so it is added only once) */
  function fonts() {
    if (document.getElementById("hgn-accent-fonts")) return;
    var l = document.createElement("link");
    l.id = "hgn-accent-fonts";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Plus+Jakarta+Sans:wght@700;800&display=swap";
    document.head.appendChild(l);
  }
  /* a link from Hyperzod's hidden footer: its address and whether it opens in a new tab */
  function nat(mf, sel, fallback) {
    var a = mf.querySelector(":scope > :not(#hg-foot) " + sel);
    if (!a) return { href: fallback, blank: /^https?:/.test(fallback) && fallback.indexOf("hypergo.bh") < 0 };
    return { href: a.getAttribute("href") || fallback, blank: a.getAttribute("target") === "_blank" };
  }
  function link(l, label, cls) {
    var internal = l.href.charAt(0) === "/";
    return '<a href="' + esc(l.href) + '"' + (cls ? ' class="' + cls + '"' : "") + (l.blank ? ' target="_blank" rel="noopener"' : "") +
      (internal ? " data-hgf-int" : "") + ">" + label + "</a>";
  }

  function html(mf) {
    var L = lang(), T = TXT[L];
    var logo = mf.querySelector(":scope > :not(#hg-foot) img.logo");
    var gp = mf.querySelector(":scope > :not(#hg-foot) a.android"), as = mf.querySelector(":scope > :not(#hg-foot) a.ios");
    var badge = function (a) {
      var img = a && a.querySelector("img");
      return img ? '<a href="' + esc(a.getAttribute("href")) + '" target="_blank" rel="noopener"><img src="' + esc(img.getAttribute("src")) +
        '" alt="' + esc(img.getAttribute("alt") || "") + '"></a>' : "";
    };
    var ig = nat(mf, ".social-links a", "https://www.instagram.com/hypergobh");
    var cats = CATS.map(function (c) {
      var href = "/" + L + "/m-category/" + c[0] + "/" + c[1] + "?categoryCollection=true";
      return '<a class="hgf-cat" href="' + href + '" data-hgf-int><img src="' + IMG("cat-icons/" + c[0] + ".webp") + '" alt="" loading="lazy"><span>' +
        (L === "ar" ? c[3] : c[2]) + "</span></a>";
    }).join("");
    return '<span class="hgf-serr">' + SERR + '</span><div class="hgf-wrap">' +
      '<div class="hgf-hero"><div>' +
        (logo ? '<img class="hgf-logo" src="' + esc(logo.getAttribute("src")) + '" alt="HyperGo" data-hgf-home>' : "") +
        '<h2 class="hgf-h"><span class="hgn-jak">' + T.a + '</span><span class="hgn-serif">' + T.b + "</span></h2>" +
        '<p class="hgf-sub">' + T.sub + '</p><div class="hgf-badges">' + badge(gp) + badge(as) + "</div></div>" +
        '<div class="hgf-art" aria-hidden="true"><img class="hgf-a2" src="' + IMG("occasion-cutouts/flowers.webp") + '" alt="" loading="lazy">' +
          '<img class="hgf-a1" src="' + IMG("occasion-cutouts/gifts.webp") + '" alt="" loading="lazy">' +
          '<img class="hgf-a3" src="' + IMG("occasion-cutouts/party-stores.webp") + '" alt="" loading="lazy">' +
          '<i class="hgf-pearl" style="width:22px;height:22px;top:20px;inset-inline-start:12%"></i>' +
          '<i class="hgf-pearl is-o" style="width:16px;height:16px;bottom:30px;inset-inline-end:20%"></i></div></div>' +
      '<p class="hgf-label">' + T.cats + '</p><div class="hgf-cats">' + cats + "</div>" +
      '<div class="hgf-cols">' +
        '<div><p class="hgf-label">' + T.hg + "</p><ul><li>" + link(nat(mf, 'a[href*="about-us"]', "/" + L + "/page/about-us"), T.about) + "</li><li>" +
          link(nat(mf, 'a[href*="contact-us"]', "/" + L + "/page/contact-us"), T.contact) + "</li><li>" +
          link({ href: "/" + L + "/page/faq" }, T.faq) + "</li><li>" + link({ href: "/" + L + "/page/delivery" }, T.deliv) + "</li></ul></div>" +
        '<div><p class="hgf-label">' + T.legal + "</p><ul><li>" + link(nat(mf, 'a[href*="privacy-policy"]', "/" + L + "/page/privacy-policy"), T.priv) +
          "</li><li>" + link(nat(mf, 'a[href*="terms-and-conditions"]', "/" + L + "/page/terms-and-conditions"), T.terms) + "</li></ul></div>" +
        '<div><p class="hgf-label">' + T.follow + "</p>" + link(ig, "<i>" + IG + '</i><span dir="ltr">@hypergobh</span>', "hgf-ig") + "</div>" +
        '<div class="hgf-sellc"><div class="hgf-sell"><b class="hgn-jak">' + T.sellT + "</b><p>" + T.sellP + "</p>" +
          link(nat(mf, 'a[href*="tally.so"]', "https://tally.so/r/0Q0pz9"), T.join + GO, "hgf-pill") + "</div></div>" +
      "</div>" +
      '<div class="hgf-bottom"><span>' + T.copy + '</span><div class="hgf-lang">' +
        '<button type="button" data-hgf-lang="en" aria-pressed="' + (L === "en") + '">English</button>' +
        '<button type="button" data-hgf-lang="ar" lang="ar" aria-pressed="' + (L === "ar") + '">العربية</button></div></div>' +
    "</div>";
  }

  function draw() {
    var mf = document.getElementById("MainFooter");
    if (!mf) return;
    var f = mf.querySelector(":scope > #hg-foot"), L = lang();
    /* draw once Hyperzod's own footer content is there (its links are read), again after a language change */
    if (f && drawnKey === L) return;
    if (!mf.querySelector(":scope > :not(#hg-foot) .footer-links a")) return;
    fonts();
    if (!f) { f = document.createElement("div"); f.id = "hg-foot"; mf.insertBefore(f, mf.firstChild); }
    f.setAttribute("dir", L === "ar" ? "rtl" : "ltr");
    f.setAttribute("lang", L);
    f.innerHTML = html(mf);
    drawnKey = L;
  }

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t || !t.closest("#hg-foot")) return;
    var lb = t.closest("[data-hgf-lang]");
    if (lb) {
      var code = lb.getAttribute("data-hgf-lang");
      if (code === lang()) return;
      if (!(window.__hgSetLang && window.__hgSetLang(code))) {
        location.href = location.pathname.replace(/^\/(en|ar)(?=\/|$)/, "/" + code) + location.search;
      }
      return;
    }
    var a = t.closest("a[data-hgf-int],[data-hgf-home]"), R = router();
    if (!a || !R || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (a.classList.contains("hgf-cat")) { openCategory(R, a.getAttribute("href")); return; }
    R.push(a.hasAttribute("data-hgf-home") ? "/" + lang() : a.getAttribute("href"));
  });

  /* (2026-12-06) a category needs a delivery location: without one, Hyperzod's router sends the visitor back to Home and
     nothing seems to happen. So when it refuses, the visitor goes to Home with Hyperzod's own "Search for your location"
     panel open (what the landing page's "Shop With HyperGo" button does), and once that panel closes the category is
     opened, only if a location was chosen; if not, the visitor simply stays on Home. */
  var pending = "", watching = false;
  function store() { try { return document.querySelector("#app").__vue_app__.config.globalProperties.$store; } catch (e) { return null; } }
  /* a location was chosen in the panel (Hyperzod keeps it in Address: currentAddress, selectedAddress or deliveryAddress) */
  function hasLocation(S) {
    var A = (S.state && S.state.Address) || {};
    return !!((A.currentAddress && A.currentAddress.address) || A.selectedAddress || (A.deliveryAddress && A.deliveryAddress.address));
  }
  function openCategory(R, href) {
    Promise.resolve(R.push(href)).then(function (fail) {
      var now = R.currentRoute && R.currentRoute.value ? R.currentRoute.value.fullPath : location.pathname;
      if (!fail && now.indexOf("/m-category/") >= 0) return;
      var S = store();
      if (!S) return;
      pending = href;
      if (!watching && typeof S.watch === "function") {
        watching = true;
        S.watch(function (st) { return !!(st.NotPersist && st.NotPersist.sidePanel && st.NotPersist.sidePanel.location); }, function (open, was) {
          if (open || !was || !pending) return;
          var go = pending;
          pending = "";
          if (hasLocation(S)) setTimeout(function () { try { R.push(go); } catch (x) {} }, 300);
        });
      }
      Promise.resolve(R.push("/" + lang() + "/home")).then(function () {
        setTimeout(function () { try { S.commit("sidePanel", ["location", true]); } catch (x) {} }, 300);
      });
    }).catch(function () {});
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; try { draw(); } catch (e) {} });
  }
  try {
    new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
    new MutationObserver(queue).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  } catch (e) {}
  queue();
})();
