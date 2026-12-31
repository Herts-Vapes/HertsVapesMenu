const inventory = window.HV_INVENTORY;
const settings = window.HV_SETTINGS || {};
if (!inventory) throw new Error("inventory.js did not load");

const CART_KEY = "hertsVapesCart";
const categoryList = document.getElementById("categoryList");
const moreToggle = document.getElementById("moreToggle");
const moreContent = document.getElementById("moreContent");
const orderBar = document.getElementById("orderBar");
const orderBarCount = document.getElementById("orderBarCount");
const orderBarTotal = document.getElementById("orderBarTotal");
const cartOverlay = document.getElementById("cartOverlay");
const cartDrawer = document.getElementById("cartDrawer");
const cartClose = document.getElementById("cartClose");
const cartBody = document.getElementById("cartBody");
const cartTotal = document.getElementById("cartTotal");
const cartWhatsapp = document.getElementById("cartWhatsapp");
const cartClear = document.getElementById("cartClear");
const toast = document.getElementById("toast");
let toastTimer;
let cart = loadCart();

const MAIN_CATEGORIES = [
  { key: "disposable", title: "Disposable Vapes", image: "lostmary.png.png" },
  { key: "special", title: "Bundle Deals", image: "hayati25k.png.png" },
  { key: "salts", title: "Nic Salts", image: "eluxnicsalt.png.png" },
  { key: "podsandkits", title: "Pods & Kits", image: "podkit.png.png" },
  { key: "pouches", title: "Nicotine Pouches", image: "pablopouch.png.png" }
];

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function moneyValue(price) {
  const value = Number(String(price || "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(value) ? value : 0;
}

function formatMoney(value) {
  return `£${value.toFixed(2).replace(/\.00$/, "")}`;
}

function totalItems() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function totalPrice() {
  return cart.reduce((sum, item) => sum + moneyValue(item.price) * item.qty, 0);
}

function softTap() {
  if (navigator.vibrate) navigator.vibrate(8);
}

function showToast(message = "✓ Added") {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1200);
}

function showAddedFeedback(button) {
  if (!button) return;
  const label = button.querySelector("strong");
  const originalText = label ? label.textContent : button.textContent;
  button.classList.add("just-added");
  if (label) label.textContent = "Added ✓";
  else button.textContent = "Added ✓";
  orderBar.classList.remove("cart-updated");
  void orderBar.offsetWidth;
  orderBar.classList.add("cart-updated");
  setTimeout(() => {
    button.classList.remove("just-added");
    if (label) label.textContent = originalText;
    else button.textContent = originalText;
  }, 700);
}

function categoryData(key) {
  if (key === "podsandkits") {
    return {
      title: "Pods & Kits",
      items: [...(inventory.podkits?.items || []), ...(inventory.pods?.items || [])]
    };
  }
  return inventory[key];
}

function renderCategories() {
  categoryList.innerHTML = MAIN_CATEGORIES.map(category => `
    <section class="category" data-category-section="${category.key}">
      <button class="category-button" type="button" aria-expanded="false">
        <span class="category-image"><img src="${category.image}" alt="" loading="lazy"></span>
        <span class="category-title">${escapeHtml(category.title)}</span>
        <span class="category-arrow" aria-hidden="true">⌄</span>
      </button>
      <div class="category-content" hidden></div>
    </section>
  `).join("");

  moreContent.innerHTML = `
    <button class="bulk-link" type="button" id="bulkLink">
      <span><strong>HV Bulk</strong><small>Large pre-orders from £100</small></span>
      <span aria-hidden="true">›</span>
    </button>
    <div id="bulkContent" hidden></div>
  `;
}

function groupPouches(items) {
  const groups = { pablo: [], hayati: [], velo: [], other: [] };
  (items || []).forEach(item => {
    const name = String(item.name || "").toLowerCase();
    if (name.includes("pablo")) groups.pablo.push(item);
    else if (name.includes("hayati")) groups.hayati.push(item);
    else if (name.includes("velo")) groups.velo.push(item);
    else groups.other.push(item);
  });
  return groups;
}

function renderPouchGroup(title, items, imageHint) {
  if (!items.length) return "";
  const image = productImageFor(items[0].name) || imageHint || "";
  return `
    <div class="pouch-group">
      <button class="pouch-group-button" type="button" aria-expanded="false">
        <span class="product-image">${image ? `<img src="${image}" alt="" loading="lazy">` : ""}</span>
        <span class="product-copy">
          <strong>${escapeHtml(title)}</strong>
          <small>${items.length} flavour${items.length === 1 ? "" : "s"} · Tap to choose</small>
        </span>
        <span class="product-arrow" aria-hidden="true">⌄</span>
      </button>
      <div class="pouch-group-content" hidden>
        ${items.map(renderProduct).join("")}
      </div>
    </div>
  `;
}

function renderCategory(key) {
  const category = categoryData(key);
  if (!category) return `<p class="empty-message">Nothing available right now.</p>`;
  if (category.type === "deals") return category.items.map(renderDeal).join("");
  if (key === "pouches") {
    const groups = groupPouches(category.items);
    return [
      renderPouchGroup("Pablo", groups.pablo, "pablopouch.png.png"),
      renderPouchGroup("Hayati", groups.hayati, "hayati-nic-pouch.png"),
      renderPouchGroup("VELO", groups.velo, "velopouch.png.png"),
      ...groups.other.map(renderProduct)
    ].join("");
  }
  return category.items.map(renderProduct).join("");
}

function productImageFor(name) {
  const key = String(name).toLowerCase();
  if (key.includes("aura bar twist 40k")) return "aura-twist-40k.png";
  if (key.includes("lost mary bm600") && !key.includes("6000")) return "lostmary600.png";
  if (key.includes("lost mary")) return "lostmary.png.png";
  if (key.includes("hayati dual") || key.includes("hayati 25k") || key.includes("hayati25k") || key.includes("25000")) return "hayati25k.png.png";
  if (key.includes("hayati pro")) return "hayati6000.png.png";
  if (key.includes("elux legend 3500")) return "elux3500.png.png";
  if (key.includes("enjoy ultra")) return "enjoyultra.png.png";
  if (key.includes("ske crystal")) return "ske600.png";
  if (key.includes("pixl")) return "pixl8000.png.png";
  if (key.includes("xros pro 6") || key.includes("xros 6")) return "xrospro6.png";
  if (key.includes("xros pro 2") || key.includes("xros 2.0 kit")) return "podkit.png.png";
  if (key.includes("nic salts")) return "eluxnicsalt.png.png";
  if (key.includes("corex") || key.includes("xros pods")) return "vaporessopod.png.png";
  if (key.includes("hayati")) return "hayati-nic-pouch.png";
  if (key.includes("pablo") && key.includes("gold edition")) return "pablo-gold.png";
  if (key.includes("pablo")) return "pablopouch.png.png";
  if (key.includes("velo")) return "velopouch.png.png";
  return "";
}

function productMeta(product) {
  const rawMeta = String(product.meta || "");
  if (!Array.isArray(product.flavours)) return rawMeta;

  const count = product.flavours.length;
  const isCombination = /flavour combinations/i.test(rawMeta);
  
  // If meta already specifies the dual/flavour combinations count, use it as-is
  if (isCombination && /dual flavour combinations/i.test(rawMeta)) {
    return rawMeta;
  }

  const countLabel = isCombination
    ? `${count} flavour ${count === 1 ? "combination" : "combinations"}`
    : `${count} ${count === 1 ? "flavour" : "flavours"} available`;
  const baseMeta = rawMeta
    .replace(/\s*•?\s*\d+\s+flavours?\s+available/gi, "")
    .replace(/\s*•?\s*\d+\s+flavour\s+combinations?/gi, "")
    .trim();

  return [baseMeta, countLabel].filter(Boolean).join(" • ");
}

function renderProduct(product) {
  const choices = product.flavours || product.details || [];
  const image = productImageFor(product.name);
  const needsChoice = choices.length > 0;
  const hasPricing = Array.isArray(product.pricing) && product.pricing.length > 0;
  const isColourChoice = Array.isArray(product.details) && product.details.length > 0;
  const meta = productMeta(product);

  let optionHint = "";
  if (isColourChoice) optionHint = "Tap to choose colour";
  else if (needsChoice) optionHint = "Tap to choose flavour";
  else if (hasPricing) optionHint = "Choose quantity";

  const colourDots = isColourChoice
    ? `<span class="colour-dots" aria-hidden="true">${choices.map(() => "<i></i>").join("")}</span>`
    : "";

  return `
    <article class="product-card ${needsChoice ? "has-options" : ""} ${hasPricing ? "has-pricing" : ""} ${isColourChoice ? "has-colours" : ""}">
      <button class="product-button" type="button" ${needsChoice ? "" : "disabled"} aria-expanded="false">
        <span class="product-image">${image ? `<img src="${image}" alt="" loading="lazy">` : ""}</span>
        <span class="product-copy">
          ${product.popular ? `<span class="product-badge">Most Popular</span>` : ""}
          <strong>${escapeHtml(product.name)}</strong>
          <small>${escapeHtml(meta)}${colourDots}</small>
        </span>
        ${product.price ? `<span class="product-price">${escapeHtml(product.price)}</span>` : ""}
        ${optionHint ? `<span class="product-select-hint">${escapeHtml(optionHint)}</span>` : ""}
        ${needsChoice ? `<span class="product-arrow" aria-hidden="true">⌄</span>` : ""}
      </button>
      ${product.pricing ? renderPricing(product) : ""}
      ${needsChoice ? `<div class="product-options ${choices.length >= 8 ? "two-column" : ""}" hidden>${renderChoices(product, choices)}</div>` : renderQuickAdd(product)}
    </article>
  `;
}

function renderChoices(product, choices) {
  return choices.map(choice => `
    <button class="choice-button" type="button" data-add="${escapeHtml(product.name)}" data-option="${escapeHtml(choice)}" data-price="${escapeHtml(product.price || "")}">
      <span>${escapeHtml(choice)}</span><strong>Add</strong>
    </button>
  `).join("");
}

function renderQuickAdd(product) {
  if (product.pricing) return "";
  return `<button class="quick-add" type="button" data-add="${escapeHtml(product.name)}" data-price="${escapeHtml(product.price || "")}">Add to Order</button>`;
}

function renderPricing(product) {
  return `<div class="pricing-options">${product.pricing.map(row => `
    <button class="choice-button price-choice" type="button" data-add="${escapeHtml(product.name)}" data-option="${escapeHtml(row.label)}" data-price="${escapeHtml(row.price)}">
      <span>${escapeHtml(row.label)}</span><strong>${escapeHtml(row.price)} · Add</strong>
    </button>
  `).join("")}</div>`;
}

function dealVisuals(deal) {
  const sources = Array.isArray(deal.visuals) && deal.visuals.length
    ? deal.visuals
    : (Array.isArray(deal.components) ? deal.components.map(c => ({ label: c })) : []);

  return sources.map(v => {
    const label = typeof v === "string" ? v : (v.label || "");
    const qty = typeof v === "object" && v.qty ? v.qty : "";
    const image = productImageFor(label);
    return { label, qty, image };
  }).filter(v => v.label);
}

function shortDealLabel(label) {
  let name = String(label)
    .replace(/^\d+\s*×\s*/i, "")
    .replace(/^Vaporesso\s+/i, "")
    .replace(/^Elux Legend\s+/i, "")
    .trim();

  if (/xros\s*pro\s*6\.0\s*kit/i.test(name)) return "XROS Pro 6.0 Kit";
  if (/xros\s*pods/i.test(name)) return "XROS Pods";
  if (/nic\s*salts?/i.test(name)) return "Nic Salts";
  if (/hayati.*(25k|dual|25000)/i.test(name) || /^hayati 25k$/i.test(name)) return "Hayati 25K";
  if (/lost\s*mary/i.test(name)) return "Lost Mary";
  if (/ske\s*crystal/i.test(name)) return "SKE Crystal";
  return name;
}

function renderDeal(deal) {
  const displayName = deal.name;
  const prompts = escapeHtml((deal.prompts || []).join("||"));
  const visuals = dealVisuals(deal);

  const visualHtml = visuals.length
    ? `<div class="deal-visuals">${visuals.map(v => {
        const shortLabel = shortDealLabel(v.label);
        return `
        <div class="deal-visual">
          <div class="deal-visual-img">
            ${v.image
              ? `<img src="${v.image}" alt="" loading="lazy">`
              : `<span class="deal-visual-fallback">${escapeHtml(shortLabel.charAt(0))}</span>`}
            ${v.qty ? `<span class="deal-visual-qty">${escapeHtml(v.qty)}</span>` : ""}
          </div>
          <span class="deal-visual-label">${escapeHtml(shortLabel)}</span>
        </div>`;
      }).join("")}</div>`
    : "";

  return `
    <article class="deal-card">
      <div class="deal-header">
        <div class="deal-copy">
          ${deal.bestValue ? `<span class="deal-best">Best Value</span>` : ""}
          <strong>${escapeHtml(deal.name)}</strong>
        </div>
        <div class="deal-value">
          <div class="deal-price">${escapeHtml(deal.price)}</div>
          ${deal.saving ? `<small class="deal-saving">${escapeHtml(deal.saving)}</small>` : ""}
        </div>
      </div>
      ${visualHtml}
      <button class="quick-add" type="button" data-add="${escapeHtml(displayName)}" data-price="${escapeHtml(deal.price)}" data-prompts="${prompts}">Add Bundle</button>
    </article>
  `;
}

function closeCategory(section) {
  const button = section.querySelector(".category-button");
  const content = section.querySelector(".category-content");
  if (!button || !content) return;
  button.setAttribute("aria-expanded", "false");
  section.classList.remove("open");
  content.hidden = true;
}

function toggleCategory(section) {
  const button = section.querySelector(".category-button");
  const content = section.querySelector(".category-content");
  if (!button || !content) return;

  const opening = content.hidden;
  const anchorTop = button.getBoundingClientRect().top;

  if (opening) {
    categoryList.querySelectorAll(".category.open").forEach(openSection => {
      if (openSection !== section) closeCategory(openSection);
    });
  }

  button.setAttribute("aria-expanded", String(opening));
  section.classList.toggle("open", opening);

  if (opening) {
    if (!content.dataset.loaded) {
      content.innerHTML = renderCategory(section.dataset.categorySection);
      content.dataset.loaded = "true";
    }
    content.hidden = false;
    requestAnimationFrame(() => {
      const movedBy = button.getBoundingClientRect().top - anchorTop;
      if (Math.abs(movedBy) > 1) window.scrollBy({ top: movedBy, behavior: "instant" });
    });
  } else {
    content.hidden = true;
  }
}

function togglePouchGroup(group) {
  const button = group.querySelector(".pouch-group-button");
  const content = group.querySelector(".pouch-group-content");
  if (!button || !content) return;
  const opening = content.hidden;
  content.hidden = !opening;
  group.classList.toggle("open", opening);
  button.setAttribute("aria-expanded", String(opening));
}

function toggleProduct(card) {
  const button = card.querySelector(".product-button");
  const options = card.querySelector(".product-options");
  if (!options) return;
  const opening = options.hidden;
  options.hidden = !opening;
  card.classList.toggle("open", opening);
  button.setAttribute("aria-expanded", String(opening));
}

function addToCart(item) {
  const key = `${item.name}||${item.option}||${item.price}`;
  const existing = cart.find(entry => entry.key === key);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, key, qty: 1, prompts: item.prompts || [] });
  saveCart();
  showToast("✓ Added to your order");
}

function renderCart() {
  const count = totalItems();
  const total = totalPrice();
  orderBar.hidden = count === 0;
  orderBarCount.textContent = `${count} ${count === 1 ? "item" : "items"}`;
  orderBarTotal.textContent = formatMoney(total);
  cartTotal.textContent = formatMoney(total);

  if (!cart.length) {
    cartBody.innerHTML = `<p class="empty-message">Your order is empty.</p>`;
    return;
  }

  cartBody.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-copy">
        <strong>${escapeHtml(item.name)}</strong>
        ${item.option ? `<span>${escapeHtml(item.option)}</span>` : ""}
        <small>${escapeHtml(item.price)}</small>
      </div>
      <div class="qty-control">
        <button type="button" data-qty="-1" data-key="${escapeHtml(item.key)}" aria-label="Remove one">−</button>
        <strong>${item.qty}</strong>
        <button type="button" data-qty="1" data-key="${escapeHtml(item.key)}" aria-label="Add one">+</button>
      </div>
    </div>
  `).join("");
}

function updateQty(key, amount) {
  const item = cart.find(entry => entry.key === key);
  if (!item) return;
  item.qty += amount;
  if (item.qty <= 0) cart = cart.filter(entry => entry.key !== key);
  saveCart();
  if (!cart.length) closeCart();
}

function openCart() {
  if (!cart.length) return;
  softTap();
  cartOverlay.classList.add("open");
  cartDrawer.classList.add("open");
  cartOverlay.setAttribute("aria-hidden", "false");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartOverlay.classList.remove("open");
  cartDrawer.classList.remove("open");
  cartOverlay.setAttribute("aria-hidden", "true");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function buildOrderMessage() {
  const lines = cart.map(item => `• ${item.name}${item.option ? ` - ${item.option}` : ""} ×${item.qty}`).join("\n");
  const prompts = cart.filter(item => item.prompts?.length).map(item => `\n${item.name}:\n${item.prompts.map(prompt => `${prompt}:`).join("\n")}`).join("\n");
  return `Hi Herts Vapes,\n\nI'd like:\n\n${lines}${prompts}\n\nCollection or delivery:`;
}

async function copyOrder() {
  const message = buildOrderMessage();
  try { await navigator.clipboard.writeText(message); }
  catch { /* WhatsApp still receives the message directly. */ }
  return message;
}

function setupLinks() {
  const number = settings.whatsappNumber || "447885752823";
  const text = settings.defaultWhatsappText || "Hi Herts Vapes, I'd like to place an order.";
  document.querySelectorAll("[data-whatsapp-link]").forEach(link => link.href = `https://wa.me/${number}?text=${encodeURIComponent(text)}`);
}

renderCategories();
setupLinks();
renderCart();

document.querySelectorAll("[data-scroll]").forEach(button => button.addEventListener("click", () => {
  softTap();
  document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
}));

categoryList.addEventListener("click", event => {
  const categoryButton = event.target.closest(".category-button");
  const pouchGroupButton = event.target.closest(".pouch-group-button");
  const productButton = event.target.closest(".product-button");
  const addButton = event.target.closest("[data-add]");
  if (categoryButton) { softTap(); toggleCategory(categoryButton.closest(".category")); return; }
  if (pouchGroupButton) { softTap(); togglePouchGroup(pouchGroupButton.closest(".pouch-group")); return; }
  if (productButton) { softTap(); toggleProduct(productButton.closest(".product-card")); return; }
  if (addButton) {
    softTap();
    addToCart({
      name: addButton.dataset.add,
      option: addButton.dataset.option || "",
      price: addButton.dataset.price || "",
      prompts: addButton.dataset.prompts ? addButton.dataset.prompts.split("||") : []
    });
    showAddedFeedback(addButton);
  }
});

moreToggle.addEventListener("click", () => {
  softTap();
  const opening = moreContent.hidden;
  moreContent.hidden = !opening;
  moreToggle.setAttribute("aria-expanded", String(opening));
});

moreContent.addEventListener("click", event => {
  const bulkLink = event.target.closest("#bulkLink");
  if (!bulkLink) return;
  const bulkContent = document.getElementById("bulkContent");
  const opening = bulkContent.hidden;
  if (opening) {
    const bulk = inventory.bulk;
    bulkContent.innerHTML = `
      <div class="bulk-card">
        <strong>Bulk Orders</strong>
        <p>${escapeHtml(bulk.intro)}</p>
        <p class="bulk-minimum">From £100</p>
        <a class="bulk-button" href="${escapeHtml(bulk.link)}">Message for Bulk Prices</a>
      </div>`;
  }
  bulkContent.hidden = !opening;
});

orderBar.addEventListener("click", openCart);
cartOverlay.addEventListener("click", closeCart);
cartClose.addEventListener("click", closeCart);
cartBody.addEventListener("click", event => {
  const button = event.target.closest("[data-qty]");
  if (button) { softTap(); updateQty(button.dataset.key, Number(button.dataset.qty)); }
});
cartClear.addEventListener("click", () => {
  cart = [];
  saveCart();
  closeCart();
  showToast("Order cleared");
});
cartWhatsapp.addEventListener("click", async () => {
  const message = await copyOrder();
  const number = settings.whatsappNumber || "447885752823";
  window.location.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
});
