/* Daisy Organic — D02 concept prototype behaviour
   Vanilla JavaScript only. No analytics, no external requests, no real checkout. */

(function () {
  "use strict";

  const D = window.DAISY;
  if (!D) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const CART_KEY = "daisy-d02-demo-bag-v1";
  let memoryCart = null;
  let lastFocused = null;

  /* ---------------------------------------------------------------------
     Utilities
     --------------------------------------------------------------------- */

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function rosetteSVG() {
    const petals = [];
    const fills = new Set([0, 4, 8, 12]);
    for (let i = 0; i < 16; i += 1) {
      const transform = `rotate(${i * 22.5} 200 200)`;
      petals.push(`<path class="petal-outline" d="M200 203C176 160 176 93 200 58C224 93 224 160 200 203Z" transform="${transform}"/>`);
      if (fills.has(i)) {
        petals.push(`<path class="petal-fill" d="M200 203C190 165 190 98 200 58C210 98 210 165 200 203Z" transform="${transform}"/>`);
      }
    }
    return `<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <circle class="orbit" cx="200" cy="200" r="186"/>
      <circle class="orbit" cx="200" cy="200" r="142"/>
      <circle class="orbit" cx="200" cy="200" r="96"/>
      ${petals.join("")}
      <circle class="core" cx="200" cy="200" r="24"/>
      <circle cx="200" cy="200" r="4.5" fill="currentColor"/>
    </svg>`;
  }

  function hydrateRosettes(root = document) {
    $$("[data-rosette]", root).forEach((el) => {
      if (!el.querySelector("svg")) el.innerHTML = rosetteSVG();
      if (el instanceof SVGElement) return;
      el.classList.add("rosette");
      el.setAttribute("aria-hidden", "true");
    });
  }

  function formatPrice() { return "Price pending"; }

  function productCardMarkup(p) {
    return `<article class="shop-card" data-product-card data-id="${p.id}" data-filter="${p.filter.join(" ")}">
      <div class="shop-card__visual">
        <div class="product-plate" data-accent="${p.id}">
          <div class="product-plate__top">
            <span class="product-plate__index">${p.id.slice(2)}</span>
            <span class="product-plate__meta">${escapeHTML(p.category)} study<br>${escapeHTML(p.pack)}</span>
          </div>
          <div class="product-plate__art" data-rosette></div>
          <div class="product-plate__frame">
            <span class="frame-id">${p.id}</span>
            <span class="frame-rule"></span>
            <span class="frame-copy">Authorized packshot<br>reserved</span>
          </div>
          <div class="product-plate__foot">
            <span class="product-plate__name">${escapeHTML(p.name)}</span>
            <span class="product-plate__pack">${escapeHTML(p.pack)}</span>
          </div>
        </div>
        <button class="button button--small shop-card__quick" type="button" data-quick-view="${p.id}">Quick view</button>
      </div>
      <div class="shop-card__info">
        <a class="shop-card__name" href="product.html?id=${p.id}">${escapeHTML(p.name)}</a>
        <span class="shop-card__pack">${escapeHTML(p.pack)}</span>
        <div class="shop-card__meta">
          <span class="tag tag--research">${escapeHTML(p.status)}</span>
          ${p.conflict ? `<span class="tag tag--conflict">${escapeHTML(p.conflictLabel)}</span>` : ""}
        </div>
        <div class="shop-card__price">${formatPrice()} · not MRP</div>
      </div>
    </article>`;
  }

  /* ---------------------------------------------------------------------
     Cart state (session-only demonstration data, never customer data)
     --------------------------------------------------------------------- */

  function readCart() {
    try {
      const raw = sessionStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((line) => D.byId[line.id] && Number.isInteger(line.qty) && line.qty > 0);
    } catch (error) {
      return memoryCart || [];
    }
  }

  function writeCart(cart) {
    memoryCart = cart;
    try { sessionStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (error) { /* session storage can be unavailable */ }
    renderCartCount();
    renderCartDrawer();
    renderCartPage();
    renderCheckoutSummary();
  }

  function addToBag(id, qty = 1) {
    const cart = readCart();
    const existing = cart.find((line) => line.id === id);
    if (existing) existing.qty = Math.min(existing.qty + qty, 20);
    else cart.push({ id, qty: Math.min(qty, 20) });
    writeCart(cart);
    bumpBagCount();
    openDrawer();
  }

  function changeQty(id, delta) {
    const cart = readCart();
    const line = cart.find((item) => item.id === id);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) {
      const index = cart.indexOf(line);
      cart.splice(index, 1);
    }
    writeCart(cart);
  }

  function removeLine(id) {
    writeCart(readCart().filter((line) => line.id !== id));
  }

  function seedDemoBag(force = false) {
    const cart = readCart();
    if (cart.length && !force) return;
    writeCart(D.demoBag.map((line) => ({ ...line })));
  }

  function cartCount() {
    return readCart().reduce((total, line) => total + line.qty, 0);
  }

  function updateBagLabels() {
    const count = cartCount();
    $$("[data-cart-count]").forEach((el) => {
      el.textContent = String(count);
    });
    $$("[data-bag-trigger]").forEach((el) => {
      el.setAttribute("aria-label", `Open demonstration bag, ${count} item${count === 1 ? "" : "s"}`);
    });
  }

  function bumpBagCount() {
    updateBagLabels();
    const bag = $("[data-bag-trigger]");
    if (bag && !reducedMotion.matches) {
      bag.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }],
        { duration: 320, easing: "cubic-bezier(.22,1,.36,1)" }
      );
    }
  }

  function renderCartCount() {
    updateBagLabels();
  }

  function lineItemMarkup(line, context = "drawer") {
    const p = D.byId[line.id];
    return `<div class="line-item" data-line="${p.id}" style="--item-soft:${p.soft};--item-accent:${p.accent};">
      <div class="line-item__thumb" aria-hidden="true">${p.id}</div>
      <div class="line-item__body">
        <a class="line-item__name" href="product.html?id=${p.id}">${escapeHTML(p.name)}</a>
        <span class="line-item__meta">${escapeHTML(p.pack)} · ${escapeHTML(p.format)}</span>
        <span class="line-item__price">${formatPrice()} · not MRP</span>
        <span class="qty" aria-label="Quantity for ${escapeHTML(p.name)}">
          <button type="button" data-qty="-1" data-id="${p.id}" aria-label="Decrease quantity">−</button>
          <output>${line.qty}</output>
          <button type="button" data-qty="1" data-id="${p.id}" aria-label="Increase quantity">+</button>
        </span>
      </div>
      <div class="line-item__actions">
        <button type="button" class="line-item__remove" data-remove="${p.id}">Remove</button>
      </div>
    </div>`;
  }

  function renderCartDrawer() {
    const body = $("[data-cart-drawer-body]");
    if (!body) return;
    const cart = readCart();
    if (!cart.length) {
      body.innerHTML = `<div class="cart-drawer__empty">
        <h3>Your bag is quiet.</h3>
        <p>This is a demonstration bag. No real order, payment or customer information is collected.</p>
        <a class="button button--outline button--small" href="shop.html">Explore the studies</a>
      </div>`;
    } else {
      body.innerHTML = cart.map((line) => lineItemMarkup(line)).join("");
    }
  }

  /* ---------------------------------------------------------------------
     Overlays: drawer, menu, search, dialogs
     --------------------------------------------------------------------- */

  function focusableIn(root) {
    return $$("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex='-1'])", root)
      .filter((el) => el.offsetParent !== null || el === document.activeElement);
  }

  function trapTab(event, root) {
    if (event.key !== "Tab") return;
    const items = focusableIn(root);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  function lockPage(lock) {
    document.body.classList.toggle("is-locked", lock);
  }

  let drawerOpen = false;
  function openDrawer(opener) {
    const drawer = $("[data-cart-drawer]");
    const overlay = $("[data-drawer-overlay]");
    if (!drawer) return;
    lastFocused = opener || document.activeElement;
    renderCartDrawer();
    drawer.hidden = false;
    overlay.hidden = false;
    drawer.classList.add("is-open");
    overlay.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    drawerOpen = true;
    lockPage(true);
    const close = $("[data-drawer-close]", drawer);
    window.setTimeout(() => close && close.focus(), 40);
  }

  function closeDrawer() {
    const drawer = $("[data-cart-drawer]");
    const overlay = $("[data-drawer-overlay]");
    if (!drawer || !drawerOpen) return;
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawerOpen = false;
    lockPage(false);
    window.setTimeout(() => { drawer.hidden = true; overlay.hidden = true; }, 430);
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  let menuOpen = false;
  function openMenu(opener) {
    const menu = $("[data-menu]");
    if (!menu) return;
    lastFocused = opener || document.activeElement;
    menu.hidden = false;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    const trigger = $("[data-menu-open]");
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    menuOpen = true;
    lockPage(true);
    const close = $("[data-menu-close]", menu);
    window.setTimeout(() => close && close.focus(), 40);
  }

  function closeMenu() {
    const menu = $("[data-menu]");
    if (!menu || !menuOpen) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    const trigger = $("[data-menu-open]");
    if (trigger) { trigger.setAttribute("aria-expanded", "false"); }
    menuOpen = false;
    lockPage(false);
    window.setTimeout(() => { menu.hidden = true; }, 450);
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  let searchOpen = false;
  function openSearch(opener) {
    const overlay = $("[data-search]");
    if (!overlay) return;
    lastFocused = opener || document.activeElement;
    overlay.hidden = false;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    searchOpen = true;
    lockPage(true);
    const input = $("input[type='search']", overlay);
    if (input) window.setTimeout(() => input.focus(), 60);
    renderSearchResults(input ? input.value : "");
  }

  function closeSearch() {
    const overlay = $("[data-search]");
    if (!overlay || !searchOpen) return;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    searchOpen = false;
    lockPage(false);
    window.setTimeout(() => { overlay.hidden = true; }, 430);
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function renderSearchResults(query) {
    const root = $("[data-search-results]");
    if (!root) return;
    const q = query.trim().toLowerCase();
    const matches = D.products.filter((p) => {
      const haystack = [p.name, p.fullName, p.category, p.format, ...p.concerns].join(" ").toLowerCase();
      return !q || haystack.includes(q);
    });
    root.innerHTML = matches.length
      ? matches.map((p) => `<a class="search-result" href="product.html?id=${p.id}" data-accent="${p.id}">
          <span class="search-result__num">${p.id.slice(2)}</span>
          <span class="search-result__name">${escapeHTML(p.name)}</span>
          <span class="search-result__meta">${escapeHTML(p.pack)} · ${escapeHTML(p.format)}</span>
        </a>`).join("")
      : `<p class="search-empty">No studies match “${escapeHTML(query)}”. Try “face”, “hair”, “tone” or “clarity”.</p>`;
  }

  function createQuickView() {
    if ($("[data-quickview]")) return;
    const dialog = document.createElement("dialog");
    dialog.className = "quickview";
    dialog.setAttribute("data-quickview", "");
    dialog.setAttribute("aria-labelledby", "quickview-title");
    dialog.innerHTML = `<button class="icon-button quickview__close" type="button" data-quickview-close aria-label="Close quick view">×</button><div data-quickview-content></div>`;
    document.body.appendChild(dialog);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target.closest("[data-quickview-close]")) dialog.close();
      const add = event.target.closest("[data-quickview-add]");
      if (add) {
        const id = add.getAttribute("data-quickview-add");
        dialog.close();
        addToBag(id, 1);
      }
    });
  }

  function openQuickView(id, opener) {
    const p = D.byId[id];
    if (!p) return;
    createQuickView();
    const dialog = $("[data-quickview]");
    const content = $("[data-quickview-content]", dialog);
    lastFocused = opener || document.activeElement;
    content.innerHTML = `<div class="quickview__grid" data-accent="${p.id}">
      <div class="quickview__visual">
        <div class="product-plate" data-accent="${p.id}">
          <div class="product-plate__top"><span class="product-plate__index">${p.id.slice(2)}</span><span class="product-plate__meta">${escapeHTML(p.category)} study<br>${escapeHTML(p.pack)}</span></div>
          <div class="product-plate__art" data-rosette></div>
          <div class="product-plate__frame"><span class="frame-id">${p.id}</span><span class="frame-rule"></span><span class="frame-copy">Authorized packshot<br>reserved</span></div>
          <div class="product-plate__foot"><span class="product-plate__name">${escapeHTML(p.name)}</span><span class="product-plate__pack">${escapeHTML(p.pack)}</span></div>
        </div>
      </div>
      <div class="quickview__content">
        <p class="eyebrow"><span class="eyebrow__index">${p.id}</span> ${escapeHTML(p.category)} study</p>
        <h2 id="quickview-title">${escapeHTML(p.name)}</h2>
        <div class="product-meta-line"><span>${escapeHTML(p.pack)}</span><span class="dot"></span><span>${escapeHTML(p.format)}</span>${p.conflict ? `<span class="dot"></span><span class="tag tag--conflict">${escapeHTML(p.conflictLabel)}</span>` : ""}</div>
        <p class="lede">${escapeHTML(p.description)}</p>
        <div class="price-pending"><span class="price-pending__value">₹ —</span><span class="price-pending__note">Consumer price not established. Wholesale listing values are not an MRP and are not shown as retail.</span></div>
        <div class="detail-actions" style="display:flex;gap:.6rem;flex-wrap:wrap;width:100%;">
          <button class="button button--primary" type="button" data-quickview-add="${p.id}">Add to demo bag</button>
          <a class="button button--outline" href="product.html?id=${p.id}">View the study</a>
        </div>
        <p class="disclosure" style="font-size:var(--text-micro);color:var(--text-secondary);">Unofficial concept. No real order or payment is processed.</p>
      </div>
    </div>`;
    hydrateRosettes(dialog);
    dialog.showModal();
  }

  /* ---------------------------------------------------------------------
     Header, overlays and global controls
     --------------------------------------------------------------------- */

  function initChrome() {
    hydrateRosettes();

    document.addEventListener("click", (event) => {
      const menuOpenBtn = event.target.closest("[data-menu-open]");
      if (menuOpenBtn) { event.preventDefault(); openMenu(menuOpenBtn); return; }
      const menuCloseBtn = event.target.closest("[data-menu-close]");
      if (menuCloseBtn) { event.preventDefault(); closeMenu(); return; }
      const searchBtn = event.target.closest("[data-search-open]");
      if (searchBtn) { event.preventDefault(); openSearch(searchBtn); return; }
      const searchClose = event.target.closest("[data-search-close]");
      if (searchClose) { event.preventDefault(); closeSearch(); return; }
      const bagBtn = event.target.closest("[data-bag-trigger]");
      if (bagBtn) { event.preventDefault(); openDrawer(bagBtn); return; }
      const drawerClose = event.target.closest("[data-drawer-close]");
      if (drawerClose) { event.preventDefault(); closeDrawer(); return; }
      const quickBtn = event.target.closest("[data-quick-view]");
      if (quickBtn) { event.preventDefault(); openQuickView(quickBtn.getAttribute("data-quick-view"), quickBtn); return; }
      const wholesaleBtn = event.target.closest("[data-wholesale-open]");
      if (wholesaleBtn) {
        event.preventDefault();
        const dialog = $("[data-wholesale-dialog]");
        if (dialog) { lastFocused = wholesaleBtn; dialog.showModal(); }
        return;
      }
      const inquiryClose = event.target.closest("[data-wholesale-close]");
      if (inquiryClose) { event.preventDefault(); const dialog = $("[data-wholesale-dialog]"); if (dialog) dialog.close(); }
      const orderClose = event.target.closest("[data-order-close]");
      if (orderClose) {
        event.preventDefault();
        const dialog = orderClose.closest("dialog");
        if (dialog) dialog.close();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (drawerOpen) closeDrawer();
        else if (menuOpen) closeMenu();
        else if (searchOpen) closeSearch();
      }
      if (drawerOpen) trapTab(event, $("[data-cart-drawer]"));
      if (menuOpen) trapTab(event, $("[data-menu]"));
      if (searchOpen) trapTab(event, $("[data-search]"));
    });

    const drawerOverlay = $("[data-drawer-overlay]");
    if (drawerOverlay) drawerOverlay.addEventListener("click", closeDrawer);

    const searchOverlay = $("[data-search]");
    if (searchOverlay) {
      searchOverlay.addEventListener("click", (event) => {
        if (event.target === searchOverlay) closeSearch();
      });
    }

    const searchInput = $("[data-search-input]");
    if (searchInput) {
      searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
    }

    // Cart controls are delegated so rendered lines keep working.
    document.addEventListener("click", (event) => {
      const qtyBtn = event.target.closest("[data-qty]");
      if (qtyBtn) {
        event.preventDefault();
        changeQty(qtyBtn.getAttribute("data-id"), Number(qtyBtn.getAttribute("data-qty")));
        return;
      }
      const removeBtn = event.target.closest("[data-remove]");
      if (removeBtn) {
        event.preventDefault();
        removeLine(removeBtn.getAttribute("data-remove"));
        return;
      }
      const addBtn = event.target.closest("[data-add-to-bag]");
      if (addBtn) {
        event.preventDefault();
        const qtyEl = $("[data-pdp-qty]");
        const qty = qtyEl ? Math.max(1, Math.min(20, Number(qtyEl.textContent) || 1)) : 1;
        addToBag(addBtn.getAttribute("data-add-to-bag"), qty);
        if (!reducedMotion.matches) {
          addBtn.animate([{ transform: "scale(1)" }, { transform: "scale(0.98)" }, { transform: "scale(1)" }], { duration: 240, easing: "ease-out" });
        }
      }
      const demoSeed = event.target.closest("[data-load-demo]");
      if (demoSeed) { event.preventDefault(); seedDemoBag(true); }
    });

    // Quantity stepper on the product page (client-only visual state).
    document.addEventListener("click", (event) => {
      const step = event.target.closest("[data-pdp-step]");
      if (!step) return;
      const output = $("[data-pdp-qty]");
      if (!output) return;
      const next = Math.max(1, Math.min(20, Number(output.textContent) + Number(step.getAttribute("data-pdp-step"))));
      output.textContent = String(next);
    });

    // Prevent any form from transmitting data. We never read field values.
    $$("form[data-demo-form]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const dialog = $("[data-order-dialog]");
        if (dialog) { lastFocused = document.activeElement; dialog.showModal(); }
      });
    });

    const orderDialog = $("[data-order-dialog]");
    if (orderDialog) {
      orderDialog.addEventListener("close", () => {
        if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
      });
    }

    const orderContinue = $("[data-order-continue]");
    if (orderContinue) {
      orderContinue.addEventListener("click", () => {
        document.querySelectorAll("form[data-demo-form]").forEach((form) => form.reset());
        window.location.href = "confirmation.html";
      });
    }

    // Demo seeding for screenshot and interaction evidence.
    if (getParam("demo") === "1") seedDemoBag(true);
    renderCartCount();
    renderCartDrawer();
  }

  /* ---------------------------------------------------------------------
     Homepage product discovery
     --------------------------------------------------------------------- */

  function initDiscovery() {
    const root = $("[data-discovery]");
    if (!root) return;
    const tabs = $$("[data-discovery-tab]", root);
    const detail = $("[data-discovery-detail]", root);
    const visual = $("[data-discovery-visual]", root);
    const visualMeta = $("[data-discovery-visual-meta]", root);
    const progress = $$("[data-discovery-progress] span", root);
    if (!tabs.length) return;

    function select(id, moveFocus = false) {
      const p = D.byId[id];
      if (!p) return;
      tabs.forEach((tab) => {
        const active = tab.getAttribute("data-discovery-tab") === id;
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.setAttribute("tabindex", active ? "0" : "-1");
        if (active && moveFocus) tab.focus();
      });
      root.setAttribute("data-accent", id);
      if (visual) {
        visual.setAttribute("data-accent", id);
        visual.style.setProperty("--accent", p.accent);
        visual.style.setProperty("--accent-soft", p.soft);
      }
      if (detail) {
        detail.setAttribute("data-accent", id);
        detail.setAttribute("aria-labelledby", `discovery-tab-${id}`);
        detail.innerHTML = `<p class="eyebrow"><span class="eyebrow__index">${p.id}</span> ${escapeHTML(p.category)} study</p>
          <h3>${escapeHTML(p.name)}</h3>
          <p class="detail-copy">${escapeHTML(p.description)}</p>
          <div class="product-meta-line"><span>${escapeHTML(p.pack)}</span><span class="dot"></span><span>${escapeHTML(p.format)}</span><span class="dot"></span><span>${escapeHTML(p.status)}</span></div>
          <div class="detail-tags">${p.concerns.map((c) => `<span class="tag tag--accent">${escapeHTML(c)}</span>`).join("")}${p.conflict ? `<span class="tag tag--conflict">${escapeHTML(p.conflictLabel)}</span>` : ""}</div>
          <div class="price-pending"><span class="price-pending__value">₹ —</span><span class="price-pending__note">Consumer price not established. Wholesale listing values are not shown as retail.</span></div>
          <div class="detail-actions"><a class="button button--primary button--small" href="product.html?id=${p.id}">View the study</a><button class="button button--outline button--small" type="button" data-quick-view="${p.id}">Quick view</button></div>
          <p class="detail-foot">Seller-listed record. Ingredients, directions, certification and current packaging remain unverified.</p>`;
        if (!reducedMotion.matches) {
          detail.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });
        }
      }
      if (visual) {
        const frameId = $(".discovery-frame .frame-id", visual);
        const frameCopy = $(".discovery-frame .frame-copy", visual);
        if (frameId) frameId.textContent = p.id;
        if (frameCopy) frameCopy.innerHTML = `Authorized packshot<br>reserved · ${escapeHTML(p.pack)}`;
        const metaName = $("[data-discovery-visual-name]", visual);
        if (metaName) metaName.textContent = p.name;
        if (!reducedMotion.matches) {
          const svg = $("svg", visual);
          if (svg) svg.animate([{ opacity: 0.35, transform: "scale(.96)" }, { opacity: 1, transform: "scale(1)" }], { duration: 560, easing: "cubic-bezier(.22,1,.36,1)" });
        }
      }
      if (visualMeta) visualMeta.setAttribute("data-accent", id);
      progress.forEach((dot, index) => dot.classList.toggle("is-active", index === tabs.findIndex((t) => t.getAttribute("data-discovery-tab") === id)));
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab.getAttribute("data-discovery-tab")));
      tab.addEventListener("keydown", (event) => {
        const keys = ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"];
        if (!keys.includes(event.key)) return;
        event.preventDefault();
        let next = index;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % tabs.length;
        if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = tabs.length - 1;
        select(tabs[next].getAttribute("data-discovery-tab"), true);
      });
    });

    if (tabs[0]) select(tabs[0].getAttribute("data-discovery-tab"));
  }

  /* ---------------------------------------------------------------------
     Shop
     --------------------------------------------------------------------- */

  function initShop() {
    const grid = $("[data-shop-grid]");
    if (!grid) return;
    let state = { filter: "all", query: "", sort: "curated" };

    grid.innerHTML = D.products.map(productCardMarkup).join("");
    hydrateRosettes(grid);

    function apply() {
      const cards = $$("[data-product-card]", grid);
      let visible = 0;
      cards.forEach((card) => {
        const id = card.getAttribute("data-id");
        const p = D.byId[id];
        const matchFilter = state.filter === "all" || p.filter.includes(state.filter);
        const haystack = [p.name, p.fullName, p.category, p.format, ...p.concerns].join(" ").toLowerCase();
        const matchQuery = !state.query || haystack.includes(state.query);
        const show = matchFilter && matchQuery;
        card.hidden = !show;
        if (show) visible += 1;
      });
      const count = $("[data-shop-count]");
      if (count) count.textContent = `${visible} ${visible === 1 ? "study" : "studies"}`;
      let empty = $("[data-shop-empty]", grid);
      if (!visible) {
        if (!empty) {
          empty = document.createElement("div");
          empty.className = "empty-state";
          empty.setAttribute("data-shop-empty", "");
          empty.innerHTML = `<h2>No studies match that search.</h2><p>Try a broader concern or reset the filters. The collection contains five researched seller-listed records.</p><button class="button button--outline" type="button" data-reset-shop>Reset the collection</button>`;
          grid.appendChild(empty);
        }
        empty.hidden = false;
      } else if (empty) {
        empty.hidden = true;
      }
      sortCards();
    }

    function sortCards() {
      const cards = $$("[data-product-card]", grid);
      const sorted = [...cards].sort((a, b) => {
        const pa = D.byId[a.getAttribute("data-id")];
        const pb = D.byId[b.getAttribute("data-id")];
        if (state.sort === "name") return pa.name.localeCompare(pb.name);
        if (state.sort === "pack") return parseInt(pa.pack, 10) - parseInt(pb.pack, 10);
        return D.products.indexOf(pa) - D.products.indexOf(pb);
      });
      sorted.forEach((card) => grid.appendChild(card));
    }

    $$("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-filter");
        $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        apply();
      });
    });
    const search = $("[data-shop-search]");
    if (search) search.addEventListener("input", () => { state.query = search.value.trim().toLowerCase(); apply(); });
    const sort = $("[data-shop-sort]");
    if (sort) sort.addEventListener("change", () => { state.sort = sort.value; apply(); });
    grid.addEventListener("click", (event) => {
      if (event.target.closest("[data-reset-shop]")) {
        state = { filter: "all", query: "", sort: "curated" };
        if (search) search.value = "";
        if (sort) sort.value = "curated";
        $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-filter") === "all" ? "true" : "false"));
        apply();
      }
    });
    apply();
  }

  /* ---------------------------------------------------------------------
     Product detail page
     --------------------------------------------------------------------- */

  function initProduct() {
    const root = $("[data-pdp]");
    if (!root) return;
    const id = D.byId[getParam("id")] ? getParam("id") : "P001";
    const p = D.byId[id];
    document.title = `${p.name} — Daisy Organic concept study`;
    root.setAttribute("data-accent", p.id);
    root.style.setProperty("--accent", p.accent);
    root.style.setProperty("--accent-soft", p.soft);

    const set = (selector, text) => { $$(selector, root).forEach((el) => { el.textContent = text; }); };
    const setHTML = (selector, html) => { $$(selector, root).forEach((el) => { el.innerHTML = html; }); };
    set("[data-pdp-id]", p.id);
    set("[data-pdp-category]", p.category);
    set("[data-pdp-name]", p.name);
    set("[data-pdp-pack]", p.pack);
    set("[data-pdp-format]", p.format);
    set("[data-pdp-format-note]", p.formatNote);
    set("[data-pdp-summary]", p.description);
    set("[data-pdp-concern]", p.concernLabel);
    set("[data-pdp-packaging]", p.packaging);
    set("[data-pdp-seller]", p.sellerReported);
    set("[data-pdp-status]", p.status);
    set("[data-pdp-conflict]", p.conflict ? p.conflictLabel : "No format conflict recorded");
    set("[data-pdp-listing]", p.listingUrl);
    set("[data-pdp-sticky-name]", p.name);
    set("[data-pdp-sticky-price]", "Price pending · not MRP");
    $$("[data-pdp-add]").forEach((button) => button.setAttribute("data-add-to-bag", p.id));
    const mainFrame = $("[data-pdp-main] .pdp-frame .frame-id", root);
    if (mainFrame) mainFrame.textContent = p.id;
    setHTML("[data-pdp-concerns]", p.concerns.map((c) => `<span class="tag tag--accent">${escapeHTML(c)}</span>`).join(""));
    setHTML("[data-pdp-known]", p.known.map((x) => `<li>${escapeHTML(x)}</li>`).join(""));
    setHTML("[data-pdp-pending]", p.pending.map((x) => `<li>${escapeHTML(x)}</li>`).join(""));
    setHTML("[data-pdp-not-asserted]", p.notAsserted.map((x) => `<li>${escapeHTML(x)}</li>`).join(""));

    // Gallery labels are deliberately explicit about missing photography.
    $$("[data-gallery-thumb]").forEach((thumb, index) => {
      const labels = ["Front packshot", "Back label", "Three-quarter view", "Pack detail"];
      const label = labels[index] || "Pack view";
      const copy = $("span:last-child", thumb);
      if (copy) copy.textContent = label;
      thumb.setAttribute("aria-label", `${p.name}: ${label} — image reserved`);
      thumb.addEventListener("click", () => {
        $$("[data-gallery-thumb]").forEach((t) => t.setAttribute("aria-pressed", t === thumb ? "true" : "false"));
        set("[data-gallery-label]", label);
        const main = $("[data-pdp-main]", root);
        if (main) {
          const frameId = $(".pdp-frame .frame-id", main);
          if (frameId) frameId.textContent = p.id;
          if (!reducedMotion.matches) {
            main.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
          }
        }
      });
    });

    // Related studies: the next two in the catalogue, wrapping.
    const start = D.products.findIndex((x) => x.id === p.id);
    const related = [D.products[(start + 1) % D.products.length], D.products[(start + 2) % D.products.length]];
    const relatedRoot = $("[data-related]", root);
    if (relatedRoot) {
      relatedRoot.innerHTML = related.map((r) => `<a class="related-card" href="product.html?id=${r.id}" data-accent="${r.id}">
        <div class="product-plate" data-accent="${r.id}">
          <div class="product-plate__top"><span class="product-plate__index">${r.id.slice(2)}</span><span class="product-plate__meta">${escapeHTML(r.category)} study<br>${escapeHTML(r.pack)}</span></div>
          <div class="product-plate__art" data-rosette></div>
          <div class="product-plate__frame"><span class="frame-id">${r.id}</span><span class="frame-copy">Packshot<br>reserved</span></div>
          <div class="product-plate__foot"><span class="product-plate__name">${escapeHTML(r.name)}</span><span class="product-plate__pack">${escapeHTML(r.pack)}</span></div>
        </div>
        <span class="related-card__name">${escapeHTML(r.name)}</span>
        <span class="related-card__meta">${escapeHTML(r.pack)} · price pending</span>
      </a>`).join("");
      hydrateRosettes(relatedRoot);
    }

    hydrateRosettes(root);
  }

  /* ---------------------------------------------------------------------
     Cart page
     --------------------------------------------------------------------- */

  function renderCartPage() {
    const root = $("[data-cart-page]");
    if (!root) return;
    const cart = readCart();
    const list = $("[data-cart-lines]", root);
    const empty = $("[data-cart-empty]", root);
    const layout = $("[data-cart-layout]", root);
    if (!list) return;
    if (!cart.length) {
      list.innerHTML = "";
      if (empty) empty.hidden = false;
      if (layout) layout.hidden = true;
      const count = $("[data-cart-page-count]");
      if (count) count.textContent = "0 studies";
      return;
    }
    if (empty) empty.hidden = true;
    if (layout) layout.hidden = false;
    const count = $("[data-cart-page-count]");
    if (count) count.textContent = `${cart.reduce((n, l) => n + l.qty, 0)} demonstration item${cartCount() === 1 ? "" : "s"}`;
    list.innerHTML = cart.map((line) => {
      const p = D.byId[line.id];
      return `<div class="cart-line" data-line="${p.id}" style="--item-soft:${p.soft};--item-accent:${p.accent};">
        <div class="cart-line__thumb" aria-hidden="true">${p.id}</div>
        <div class="cart-line__body">
          <a class="cart-line__name" href="product.html?id=${p.id}">${escapeHTML(p.name)}</a>
          <span class="cart-line__meta">${escapeHTML(p.pack)} · ${escapeHTML(p.format)}</span>
          <span class="cart-line__status">${escapeHTML(p.status)}. Image and consumer price pending.</span>
        </div>
        <div class="cart-line__controls">
          <span class="cart-line__price">${formatPrice()} · not MRP</span>
          <span class="qty" aria-label="Quantity for ${escapeHTML(p.name)}">
            <button type="button" data-qty="-1" data-id="${p.id}" aria-label="Decrease quantity">−</button>
            <output>${line.qty}</output>
            <button type="button" data-qty="1" data-id="${p.id}" aria-label="Increase quantity">+</button>
          </span>
          <button type="button" class="line-item__remove" data-remove="${p.id}">Remove</button>
        </div>
      </div>`;
    }).join("");
  }

  function initCartPage() {
    const root = $("[data-cart-page]");
    if (!root) return;
    if (getParam("demo") === "1") seedDemoBag(true);
    renderCartPage();
    const demoBtn = $("[data-load-demo]", root);
    if (demoBtn) demoBtn.addEventListener("click", () => seedDemoBag(true));
  }

  /* ---------------------------------------------------------------------
     Checkout and confirmation
     --------------------------------------------------------------------- */

  function renderCheckoutSummary() {
    const root = $("[data-checkout-summary]");
    if (!root) return;
    const cart = readCart();
    if (!cart.length) {
      root.innerHTML = `<p class="drawer-note">No demonstration items. Add a study before reviewing the checkout composition.</p><a class="button button--outline button--small" href="shop.html">Explore the studies</a>`;
      return;
    }
    root.innerHTML = `<h2>Demonstration bag</h2>
      <div class="checkout-summary__lines">${cart.map((line) => {
        const p = D.byId[line.id];
        return `<div class="checkout-summary__line" style="--item-soft:${p.soft};--item-accent:${p.accent};">
          <div class="checkout-summary__thumb" aria-hidden="true">${p.id}</div>
          <div><div class="checkout-summary__name">${escapeHTML(p.name)}</div><div class="checkout-summary__meta">${escapeHTML(p.pack)} × ${line.qty}</div></div>
          <div class="checkout-summary__price">Price pending</div>
        </div>`;
      }).join("")}</div>
      <div class="summary-total"><span>Total</span><strong>₹ —</strong></div>
      <p class="drawer-note">No consumer price is established. Wholesale listing values are deliberately not converted into an MRP.</p>`;
  }

  function initCheckout() {
    const root = $("[data-checkout]");
    if (!root) return;
    if (getParam("demo") === "1") seedDemoBag(true);
    renderCheckoutSummary();
  }

  function initConfirmation() {
    const root = $("[data-confirmation]");
    if (!root) return;
    // The demonstration order is not real. Clear the synthetic bag only.
    try { sessionStorage.removeItem(CART_KEY); } catch (error) { /* no-op */ }
    renderCartCount();
  }

  /* ---------------------------------------------------------------------
     Motion
     --------------------------------------------------------------------- */

  function initMotion() {
    const ready = () => document.body.classList.add("is-ready");
    if (reducedMotion.matches) {
      ready();
    } else if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => window.setTimeout(ready, 80));
      window.setTimeout(ready, 600);
    } else {
      window.setTimeout(ready, 80);
    }

    const reveal = $$(".reveal, .editorial__art");
    if (!("IntersectionObserver" in window) || reducedMotion.matches) {
      reveal.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveal.forEach((el) => observer.observe(el));

    // A restrained scroll response: only the editorial artwork and specimen panel.
    let raf = 0;
    function parallax() {
      raf = 0;
      if (reducedMotion.matches || window.innerWidth < 769) return;
      $$("[data-parallax]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        const viewport = window.innerHeight || 1;
        const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
        const amount = Math.max(-1, Math.min(1, progress)) * Number(el.getAttribute("data-parallax") || 0.04);
        el.style.setProperty("--parallax-y", `${(amount * 100).toFixed(2)}px`);
      });
    }
    function queueParallax() {
      if (!raf) raf = window.requestAnimationFrame(parallax);
    }
    window.addEventListener("scroll", queueParallax, { passive: true });
    window.addEventListener("resize", queueParallax);
    parallax();
  }

  function initAccordions() {
    $$("[data-accordion]").forEach((accordion) => {
      const triggers = $$("[data-accordion-trigger]", accordion);
      triggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
          const expanded = trigger.getAttribute("aria-expanded") === "true";
          trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
          const item = trigger.closest(".accordion__item");
          if (item) item.classList.toggle("is-open", !expanded);
        });
      });
    });
  }

  /* ---------------------------------------------------------------------
     Boot
     --------------------------------------------------------------------- */

  function boot() {
    initChrome();
    initDiscovery();
    initShop();
    initProduct();
    initCartPage();
    initCheckout();
    initConfirmation();
    initAccordions();
    initMotion();
    const year = $("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
