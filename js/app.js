/* Atelier J — storefront logic: render, cart, wishlist, search. Data lives in localStorage only. */
const PKR = n => "PKR " + n.toLocaleString("en-PK");
const $ = s => document.querySelector(s);
const store = {
  get: (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let cart = store.get("aj_cart", []);        // [{id, qty}]
let wishlist = store.get("aj_wishlist", []); // [id]

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 2200);
}

/* ---------- product card ---------- */
function productCard(p) {
  const wished = wishlist.includes(p.id);
  const li = document.createElement("article");
  li.className = "product-card";
  li.innerHTML = `
    <div class="product-media">
      ${swatchSVG(p.swatch, p.name)}
      ${p.badge ? `<span class="product-flag">${p.badge}</span>` : ""}
      <button class="wish-btn ${wished ? "active" : ""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist" aria-pressed="${wished}">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="${wished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7.5-4.7-9.5-9A5.2 5.2 0 0 1 12 6.5 5.2 5.2 0 0 1 21.5 12c-2 4.3-9.5 9-9.5 9Z"/></svg>
      </button>
      <button class="quick-add" data-add="${p.id}">Add to Bag</button>
    </div>
    <div class="product-info">
      <h3>${p.name}</h3>
      <p class="product-style">Style: ${p.style}</p>
      <p class="product-price">
        <span class="price-sale">${PKR(p.sale)}</span>
        ${p.sale < p.price ? `<span class="price-regular">${PKR(p.price)}</span>` : ""}
      </p>
    </div>`;
  return li;
}

function renderProducts() {
  const trending = $("#trendingGrid"), fits = $("#fitsGrid");
  trending.replaceChildren(...PRODUCTS.filter(p => ["woman", "fragrance", "beauty"].includes(p.cat)).slice(0, 8).map(productCard));
  fits.replaceChildren(...PRODUCTS.filter(p => ["man", "teens"].includes(p.cat)).slice(0, 8).map(productCard));
}

function renderCategories() {
  $("#categoryGrid").replaceChildren(...CATEGORIES.map(c => {
    const a = document.createElement("a");
    a.className = "category-card"; a.href = "#trending";
    a.innerHTML = `${swatchSVG(c.swatch, c.name)}<h3>${c.name}</h3>`;
    return a;
  }));
}

/* ---------- cart ---------- */
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  item ? item.qty++ : cart.push({ id, qty: 1 });
  store.set("aj_cart", cart); renderCart();
  toast("Added to bag ✓");
}
function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  store.set("aj_cart", cart); renderCart();
}
function cartTotal() {
  return cart.reduce((sum, i) => {
    const p = PRODUCTS.find(p => p.id === i.id);
    return sum + (p ? p.sale * i.qty : 0);
  }, 0);
}
function renderCart() {
  const box = $("#cartItems");
  $("#cartCount").textContent = cart.reduce((n, i) => n + i.qty, 0);
  if (!cart.length) {
    box.innerHTML = `<p class="drawer-empty">Your bag is empty.<br>Time for something beautiful.</p>`;
  } else {
    box.replaceChildren(...cart.map(i => {
      const p = PRODUCTS.find(p => p.id === i.id);
      const div = document.createElement("div");
      div.className = "line-item";
      div.innerHTML = `
        <div class="thumb">${swatchSVG(p.swatch, p.name)}</div>
        <div>
          <h4>${p.name}</h4>
          <p class="product-style">${PKR(p.sale)}</p>
          <div class="qty">
            <button data-qty="-1" data-id="${p.id}" aria-label="Decrease quantity">−</button>
            <span>${i.qty}</span>
            <button data-qty="1" data-id="${p.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-btn" data-remove="${p.id}" aria-label="Remove ${p.name}">✕</button>`;
      return div;
    }));
  }
  $("#cartTotal").textContent = PKR(cartTotal());
}

/* ---------- wishlist ---------- */
function toggleWish(id) {
  wishlist = wishlist.includes(id) ? wishlist.filter(w => w !== id) : [...wishlist, id];
  store.set("aj_wishlist", wishlist);
  renderProducts(); renderWishlist();
  toast(wishlist.includes(id) ? "Saved to wishlist ♥" : "Removed from wishlist");
}
function renderWishlist() {
  $("#wishlistCount").textContent = wishlist.length;
  const box = $("#wishlistItems");
  if (!wishlist.length) {
    box.innerHTML = `<p class="drawer-empty">Nothing saved yet.<br>Tap the heart on any product.</p>`;
  } else {
    box.replaceChildren(...wishlist.map(id => {
      const p = PRODUCTS.find(p => p.id === id);
      const div = document.createElement("div");
      div.className = "line-item";
      div.innerHTML = `
        <div class="thumb">${swatchSVG(p.swatch, p.name)}</div>
        <div><h4>${p.name}</h4><p class="product-style">${PKR(p.sale)}</p></div>
        <button class="remove-btn" data-wish="${p.id}" aria-label="Remove ${p.name}">✕</button>`;
      return div;
    }));
  }
}

/* ---------- drawers / overlays ---------- */
function openDrawer(el) {
  [$("#cartDrawer"), $("#wishlistDrawer")].forEach(d => { if (d !== el) d.hidden = true; });
  el.hidden = false; $("#scrim").hidden = false;
}
function closeAll() {
  $("#cartDrawer").hidden = true; $("#wishlistDrawer").hidden = true;
  $("#scrim").hidden = true; $("#searchOverlay").hidden = true;
  $("#mobileNav").hidden = true;
  $("#menuToggle").setAttribute("aria-expanded", "false");
}

/* ---------- search ---------- */
function runSearch(q) {
  const box = $("#searchResults");
  const term = q.trim().toLowerCase();
  if (!term) { box.replaceChildren(); return; }
  const hits = PRODUCTS.filter(p => (p.name + " " + p.style + " " + p.cat).toLowerCase().includes(term)).slice(0, 6);
  box.replaceChildren(...(hits.length ? hits.map(p => {
    const a = document.createElement("a");
    a.href = "#trending";
    a.innerHTML = `<span>${p.name}</span><strong>${PKR(p.sale)}</strong>`;
    a.addEventListener("click", closeAll);
    return a;
  }) : [Object.assign(document.createElement("p"), { textContent: "No products match “" + q + "”. Try “kurta” or “attar”.", className: "muted" })]));
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-add],[data-wish],[data-remove],[data-qty],[data-close-drawer]");
  if (!t) return;
  if (t.dataset.add) addToCart(+t.dataset.add);
  else if (t.dataset.wish) toggleWish(+t.dataset.wish);
  else if (t.dataset.remove) { cart = cart.filter(i => i.id !== +t.dataset.remove); store.set("aj_cart", cart); renderCart(); }
  else if (t.dataset.qty) changeQty(+t.dataset.id, +t.dataset.qty);
  else if (t.hasAttribute("data-close-drawer")) closeAll();
});

$("#cartToggle").addEventListener("click", () => openDrawer($("#cartDrawer")));
$("#wishlistToggle").addEventListener("click", () => openDrawer($("#wishlistDrawer")));
$("#scrim").addEventListener("click", closeAll);
$("#searchToggle").addEventListener("click", () => {
  $("#searchOverlay").hidden = false;
  $("#searchInput").focus();
});
$("#searchClose").addEventListener("click", closeAll);
$("#searchInput").addEventListener("input", e => runSearch(e.target.value));
$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mobileNav");
  const open = nav.hidden;
  nav.hidden = !open;
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});
$("#mobileNav").addEventListener("click", e => { if (e.target.tagName === "A") closeAll(); });
$("#checkoutBtn").addEventListener("click", () => {
  if (!cart.length) { toast("Your bag is empty."); return; }
  toast("Demo store — checkout is not connected. Total: " + PKR(cartTotal()));
});
$("#newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = $("#newsletterEmail").value.trim();
  const msg = $("#newsletterMsg");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = "Please enter a valid email address."; msg.className = "form-msg err"; return;
  }
  store.set("aj_newsletter", email);
  msg.textContent = "Thank you — you're on the list! (Demo: saved in this browser only.)";
  msg.className = "form-msg ok";
  e.target.reset();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

/* ---------- init ---------- */
renderCategories();
renderProducts();
renderCart();
renderWishlist();