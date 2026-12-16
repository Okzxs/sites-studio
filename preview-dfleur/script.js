(function () {
  "use strict";

  const PRODUCTS = [
    { id: "austin", cat: "mono", catLabel: "Моно-букет", title: "Пионовидные розы David Austin®", price: 280, img: "img/austin.jpg" },
    { id: "peonies", cat: "mono", catLabel: "Моно-букет", title: "Букет белоснежных пионов", price: 370, img: "img/peonies.jpg" },
    { id: "hydrangea-rose", cat: "mix", catLabel: "Составной букет", title: "Составной букет с гортензией и пионовидными розами", price: 220, img: "img/hydrangea-rose.jpg" },
    { id: "mono-rose", cat: "mono", catLabel: "Моно-букет", title: "Моно-букет пионовидных роз", price: 190, img: "img/mono-rose.jpg" },
    { id: "hydrangea", cat: "mix", catLabel: "Составной букет", title: "Составной букет с гортензией", price: 110, img: "img/hydrangea.jpg" },
    { id: "hermosa", cat: "bag", catLabel: "Фирменный пакет", title: "9 роз Hermosa в фирменном пакете", price: 115, img: "img/hermosa.jpg" }
  ];

  const cart = new Map([["austin", 1]]);
  let activeCat = "all";
  let deliveryMode = "Доставка по Гомелю";

  /* Mobile Drawer */
  const navToggle = document.getElementById("navToggle");
  const mobDrawer = document.getElementById("mobDrawer");
  if (navToggle && mobDrawer) {
    const toggle = (open) => {
      mobDrawer.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      mobDrawer.setAttribute("aria-hidden", String(!open));
    };
    navToggle.addEventListener("click", () => toggle(!mobDrawer.classList.contains("open")));
    mobDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
  }

  /* Catalog */
  const catalogGrid = document.getElementById("catalogGrid");
  function renderCatalog() {
    if (!catalogGrid) return;
    const list = activeCat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === activeCat);
    catalogGrid.innerHTML = list.map((p) => `
      <article class="p-card">
        <div class="p-photo">
          <img src="${p.img}" alt="${p.title}" loading="lazy">
        </div>
        <div class="p-body">
          <span class="p-cat">${p.catLabel}</span>
          <h3>${p.title}</h3>
          <div class="p-foot">
            <strong class="p-price">${p.price} BYN</strong>
            <button type="button" class="add-btn" data-add="${p.id}">В корзину</button>
          </div>
        </div>
      </article>
    `).join("");
  }
  renderCatalog();

  document.querySelectorAll("#catFilters .f-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#catFilters .f-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat || "all";
      renderCatalog();
    });
  });

  /* Slide-Over Cart */
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartBonus = document.getElementById("cartBonus");

  function openCart(open) {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.toggle("open", open);
    cartDrawer.setAttribute("aria-hidden", String(!open));
    cartBackdrop.hidden = !open;
  }

  function renderCart() {
    let count = 0;
    let total = 0;
    const rows = [];

    cart.forEach((qty, id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (!p || qty <= 0) return;
      count += qty;
      total += p.price * qty;
      rows.push(`
        <div class="cart-item">
          <img src="${p.img}" alt="${p.title}">
          <div>
            <div class="ci-title">${p.title}</div>
            <div class="ci-price">${p.price} BYN</div>
          </div>
          <div class="qty-box">
            <button type="button" class="qty-btn" data-q="${p.id}" data-d="-1" aria-label="Уменьшить">-</button>
            <span>${qty}</span>
            <button type="button" class="qty-btn" data-q="${p.id}" data-d="1" aria-label="Увеличить">+</button>
          </div>
        </div>
      `);
    });

    if (cartCount) cartCount.textContent = String(count);
    if (cartItems) {
      cartItems.innerHTML = rows.length ? rows.join("") : `<p class="empty-cart">Корзина пуста. Выберите букет из каталога.</p>`;
    }
    if (cartTotal) cartTotal.textContent = `${total} BYN`;
    if (cartBonus) cartBonus.textContent = `+${Math.round(total * 0.05)} BYN`;
  }
  renderCart();

  catalogGrid?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const id = btn.dataset.add;
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    openCart(true);
  });

  cartItems?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-q]");
    if (!btn) return;
    const id = btn.dataset.q;
    const next = (cart.get(id) || 0) + Number(btn.dataset.d || 0);
    if (next <= 0) cart.delete(id);
    else cart.set(id, next);
    renderCart();
  });

  document.getElementById("cartTrigger")?.addEventListener("click", () => openCart(true));
  document.getElementById("openCartFromLoyalty")?.addEventListener("click", () => openCart(true));
  document.getElementById("cartClose")?.addEventListener("click", () => openCart(false));
  cartBackdrop?.addEventListener("click", () => openCart(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") openCart(false);
  });

  document.getElementById("deliverySwitch")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".m-btn");
    if (!btn) return;
    document.querySelectorAll("#deliverySwitch .m-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    deliveryMode = btn.dataset.mode || "Доставка по Гомелю";
  });

  /* Demo Checkout */
  const checkoutForm = document.getElementById("checkoutForm");
  const ordName = document.getElementById("ordName");
  const ordPhone = document.getElementById("ordPhone");
  const checkoutMsg = document.getElementById("checkoutMsg");
  checkoutForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (ordName?.value || "").trim();
    const phone = (ordPhone?.value || "").trim();
    if (!checkoutMsg) return;
    if (!cart.size) {
      checkoutMsg.className = "form-msg err";
      checkoutMsg.textContent = "Добавьте хотя бы один букет в корзину.";
      return;
    }
    if (!name || phone.length < 7) {
      checkoutMsg.className = "form-msg err";
      checkoutMsg.textContent = "Укажите имя и телефон для связи.";
      return;
    }
    checkoutMsg.className = "form-msg ok";
    checkoutMsg.textContent = `Заказ принят (демо): ${name}, ${cartTotal?.textContent} (${deliveryMode}). После запуска сразу уйдет в @dfleur_original.`;
    checkoutForm.reset();
  });
})();
