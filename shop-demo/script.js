(function () {
  "use strict";

  const FREE_SHIP_THRESHOLD = 90;
  const GRINDS = ["В зернах", "Под эспрессо", "Под турку", "Под фильтр / V60"];

  const PRODUCTS = [
    {
      id: "brazil-cerrado",
      cat: "espresso",
      badge: "Хит продаж",
      origin: "BRAZIL · 1150 м",
      name: "Бразилия Серрадо",
      notes: "Жареный фундук, молочный шоколад, мягкая карамель",
      desc: "Классический сбалансированный эспрессо с низкой кислотностью. Отлично раскрывается в автоматических кофемашинах и с молоком.",
      bg: "linear-gradient(155deg, #241C18 0%, #3C2C24 100%)",
      light: false,
      popularity: 10,
      profile: { Кислотность: 25, Плотность: 85, Сладость: 80 },
      variants: [
        { label: "250 г", price: 21, old: 24 },
        { label: "1 кг", price: 68, old: 76 }
      ],
      hasGrind: true
    },
    {
      id: "ethiopia-guji",
      cat: "filter",
      badge: "Свежий лот",
      origin: "ETHIOPIA · 2050 м",
      name: "Эфиопия Гуджи",
      notes: "Жасмин, бергамот, белый персик, черный чай",
      desc: "Мытый высокогорный лот светлой обжарки. Чистая ароматная чашка для воронки V60, аэропресса и капельной кофеварки.",
      bg: "linear-gradient(155deg, #DBEAFE 0%, #BFDBFE 100%)",
      light: true,
      popularity: 9,
      profile: { Кислотность: 82, Плотность: 45, Сладость: 75 },
      variants: [
        { label: "250 г", price: 27, old: null },
        { label: "1 кг", price: 89, old: null }
      ],
      hasGrind: true
    },
    {
      id: "colombia-huila",
      cat: "espresso",
      badge: "Для молока",
      origin: "COLOMBIA · 1750 м",
      name: "Колумбия Уила",
      notes: "Темный шоколад, спелая вишня, тростниковый сахар",
      desc: "Сочный и плотный сорт под рожковую кофеварку и гейзер. Яркое сладкое послевкусие без лишней горечи.",
      bg: "linear-gradient(155deg, #1E3A8A 0%, #1D4ED8 100%)",
      light: false,
      popularity: 8,
      profile: { Кислотность: 55, Плотность: 78, Сладость: 88 },
      variants: [
        { label: "250 г", price: 24, old: null },
        { label: "1 кг", price: 79, old: null }
      ],
      hasGrind: true
    },
    {
      id: "kenya-nyeri",
      cat: "filter",
      badge: "Ягодный",
      origin: "KENYA · 1850 м",
      name: "Кения Ньери",
      notes: "Черная смородина, красный грейпфрут, клюква",
      desc: "Яркий дескрипторный кофе для тех, кто любит выразительную ягодную кислинку и легкое шелковистое тело.",
      bg: "linear-gradient(155deg, #312E81 0%, #4338CA 100%)",
      light: false,
      popularity: 7,
      profile: { Кислотность: 92, Плотность: 50, Сладость: 72 },
      variants: [
        { label: "250 г", price: 29, old: 33 },
        { label: "1 кг", price: 96, old: null }
      ],
      hasGrind: true
    },
    {
      id: "drip-mix",
      cat: "drip",
      badge: "10 шт. в боксе",
      origin: "DRIP BOX · MIX",
      name: "Набор дрипов «Утро»",
      notes: "4 страны внутри: Эфиопия, Колумбия, Бразилия, Кения",
      desc: "Кофе в индивидуальных пакетах с азотной упаковкой. Нужна только кружка и горячая вода, заваривается за 2 минуты.",
      bg: "linear-gradient(155deg, #FEF3C7 0%, #FDE68A 100%)",
      light: true,
      popularity: 9,
      profile: { Кислотность: 60, Плотность: 62, Сладость: 80 },
      variants: [
        { label: "10 шт.", price: 28, old: 32 },
        { label: "20 шт.", price: 52, old: 60 }
      ],
      hasGrind: false
    },
    {
      id: "drip-decaf",
      cat: "drip",
      badge: "Без кофеина",
      origin: "COLOMBIA · DECAF",
      name: "Дрипы Колумбия Декаф",
      notes: "Какао, печеное яблоко, карамель без кофеина",
      desc: "Натуральная декофеинизация сахарным тростником. Можно спокойно пить вечером после работы.",
      bg: "linear-gradient(155deg, #0F766E 0%, #115E59 100%)",
      light: false,
      popularity: 6,
      profile: { Кислотность: 40, Плотность: 68, Сладость: 78 },
      variants: [
        { label: "10 шт.", price: 31, old: null },
        { label: "20 шт.", price: 58, old: null }
      ],
      hasGrind: false
    },
    {
      id: "v60-kit",
      cat: "gear",
      badge: "Стартовый сет",
      origin: "BREW GEAR · 02",
      name: "Воронка V60 + 100 фильтров",
      notes: "Термостойкий пластик, размер 02 на 1-3 чашки",
      desc: "Самый простой и надежный комплект, чтобы заваривать спешелти-кофе дома как в кофейне.",
      bg: "linear-gradient(155deg, #E5E7EB 0%, #D1D5DB 100%)",
      light: true,
      popularity: 7,
      profile: { Кислотность: 70, Плотность: 55, Сладость: 70 },
      variants: [{ label: "Набор", price: 39, old: 45 }],
      hasGrind: false
    },
    {
      id: "scale-timer",
      cat: "gear",
      badge: "Точность 0.1 г",
      origin: "USB-C · TIMER",
      name: "Кофейные весы с таймером",
      notes: "Встроенный секундомер, силиконовый коврик, зарядка USB-C",
      desc: "Точные весы до 2 кг с быстрым откликом. Помогают повторять идеальный рецепт каждое утро.",
      bg: "linear-gradient(155deg, #18181B 0%, #27272A 100%)",
      light: false,
      popularity: 8,
      profile: { Кислотность: 50, Плотность: 90, Сладость: 50 },
      variants: [{ label: "1 шт.", price: 64, old: null }],
      hasGrind: false
    }
  ];

  const cardState = {};
  PRODUCTS.forEach((p) => {
    cardState[p.id] = { varIdx: 0, grind: GRINDS[0] };
  });

  let cart = [];
  try {
    const saved = JSON.parse(localStorage.getItem("zerno_shop_cart") || "[]");
    if (Array.isArray(saved)) cart = saved;
  } catch (e) {}

  let activeCat = "all";
  let promoApplied = false;
  let activeModalId = null;

  const productsGrid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyState");
  const shopSearch = document.getElementById("shopSearch");
  const shopSort = document.getElementById("shopSort");
  const headerCartCount = document.getElementById("headerCartCount");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountLabel = document.getElementById("cartCountLabel");
  const freeShipText = document.getElementById("freeShipText");
  const freeShipBar = document.getElementById("freeShipBar");
  const subTotalVal = document.getElementById("subTotalVal");
  const discountRow = document.getElementById("discountRow");
  const discountVal = document.getElementById("discountVal");
  const shipVal = document.getElementById("shipVal");
  const grandTotalVal = document.getElementById("grandTotalVal");
  const courierFeeLabel = document.getElementById("courierFeeLabel");
  const europostFeeLabel = document.getElementById("europostFeeLabel");
  const toastEl = document.getElementById("toast");

  function saveCart() {
    try { localStorage.setItem("zerno_shop_cart", JSON.stringify(cart)); } catch (e) {}
  }

  let toastTimer = null;
  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2200);
  }

  function renderProducts() {
    if (!productsGrid) return;
    const q = (shopSearch?.value || "").trim().toLowerCase();
    const sort = shopSort?.value || "popular";

    let list = PRODUCTS.filter((p) => {
      const catOk = activeCat === "all" || p.cat === activeCat;
      const qOk = !q || p.name.toLowerCase().includes(q) || p.notes.toLowerCase().includes(q) || p.origin.toLowerCase().includes(q);
      return catOk && qOk;
    });

    list.sort((a, b) => {
      if (sort === "price-asc") return a.variants[0].price - b.variants[0].price;
      if (sort === "price-desc") return b.variants[0].price - a.variants[0].price;
      return b.popularity - a.popularity;
    });

    productsGrid.innerHTML = list.map((p) => {
      const st = cardState[p.id];
      const v = p.variants[st.varIdx] || p.variants[0];
      const textColor = p.light ? "#1D1714" : "#FFFFFF";
      return `
        <article class="product-card" data-id="${p.id}">
          <div class="pack-art ${p.light ? "light-pack" : ""}" style="background:${p.bg};color:${textColor}" data-quick="${p.id}">
            <div class="pack-art-top">
              <span class="pack-badge">${p.badge}</span>
              <span class="pack-origin">${p.origin}</span>
            </div>
            <div class="pack-label">
              <strong>${p.name}</strong>
              <span>${v.label}</span>
            </div>
          </div>

          <div class="product-body">
            <div class="product-title-row">
              <h3>${p.name}</h3>
              <button type="button" class="quick-link" data-quick="${p.id}">Профиль</button>
            </div>
            <p class="product-notes">${p.notes}</p>

            ${p.variants.length > 1 ? `
              <div class="variant-row">
                ${p.variants.map((vr, idx) => `
                  <button type="button" class="var-btn ${idx === st.varIdx ? "active" : ""}" data-var-id="${p.id}" data-var-idx="${idx}">${vr.label}</button>
                `).join("")}
              </div>
            ` : ""}

            ${p.hasGrind ? `
              <select class="grind-select" data-grind-id="${p.id}" aria-label="Помол для ${p.name}">
                ${GRINDS.map((g) => `<option value="${g}" ${g === st.grind ? "selected" : ""}>Помол: ${g}</option>`).join("")}
              </select>
            ` : ""}

            <div class="product-foot">
              <div class="price-stack">
                <span class="price-now">${v.price} BYN</span>
                ${v.old ? `<span class="price-old">${v.old} BYN</span>` : ""}
              </div>
              <button type="button" class="add-btn" data-add="${p.id}">В корзину</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    if (emptyState) emptyState.hidden = list.length > 0;
  }

  function addToCart(prodId) {
    const p = PRODUCTS.find((item) => item.id === prodId);
    if (!p) return;
    const st = cardState[p.id];
    const v = p.variants[st.varIdx] || p.variants[0];
    const grind = p.hasGrind ? st.grind : "";
    const key = `${p.id}|${v.label}|${grind}`;
    const existing = cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        id: p.id,
        name: p.name,
        variant: v.label,
        grind,
        price: v.price,
        qty: 1
      });
    }
    saveCart();
    renderCart();
    showToast(`Добавлено: ${p.name} (${v.label})`);
  }

  function getSelectedDelivery() {
    const checked = document.querySelector('input[name="deliveryType"]:checked');
    return checked ? checked.value : "courier";
  }

  function renderCart() {
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const sub = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const discount = promoApplied ? Math.round(sub * 0.1) : 0;
    const afterDiscount = Math.max(0, sub - discount);
    const isFreeShip = afterDiscount >= FREE_SHIP_THRESHOLD;
    const deliveryType = getSelectedDelivery();
    let ship = 0;
    if (cart.length > 0 && !isFreeShip) {
      if (deliveryType === "courier") ship = 8;
      else if (deliveryType === "europost") ship = 6;
    }
    const grand = afterDiscount + ship;

    if (headerCartCount) headerCartCount.textContent = String(totalQty);
    if (cartCountLabel) cartCountLabel.textContent = `${totalQty} шт.`;
    if (courierFeeLabel) courierFeeLabel.textContent = isFreeShip ? "0 BYN" : "8 BYN";
    if (europostFeeLabel) europostFeeLabel.textContent = isFreeShip ? "0 BYN" : "6 BYN";

    const pct = Math.min(100, Math.round((afterDiscount / FREE_SHIP_THRESHOLD) * 100));
    if (freeShipBar) freeShipBar.style.width = `${pct}%`;
    if (freeShipText) {
      freeShipText.textContent = isFreeShip
        ? "Бесплатная доставка по Беларуси активирована"
        : `До бесплатной доставки осталось ${FREE_SHIP_THRESHOLD - afterDiscount} BYN`;
    }

    if (subTotalVal) subTotalVal.textContent = `${sub} BYN`;
    if (discountRow) discountRow.hidden = discount <= 0;
    if (discountVal) discountVal.textContent = `-${discount} BYN`;
    if (shipVal) shipVal.textContent = `${ship} BYN`;
    if (grandTotalVal) grandTotalVal.textContent = `${grand} BYN`;

    if (cartItemsEl) {
      if (!cart.length) {
        cartItemsEl.innerHTML = `<div class="cart-empty">Корзина пока пуста. Выберите кофе или девайс из каталога.</div>`;
      } else {
        cartItemsEl.innerHTML = cart.map((item) => `
          <div class="cart-item">
            <div class="cart-item-top">
              <div>
                <strong>${item.name}</strong>
                <div class="cart-item-sub">${item.variant}${item.grind ? " · " + item.grind : ""}</div>
              </div>
              <button type="button" class="remove-item" data-rm="${item.key}" aria-label="Удалить"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
            </div>
            <div class="cart-item-bot">
              <div class="qty-ctrl">
                <button type="button" data-dec="${item.key}">-</button>
                <span>${item.qty}</span>
                <button type="button" data-inc="${item.key}">+</button>
              </div>
              <strong>${item.price * item.qty} BYN</strong>
            </div>
          </div>
        `).join("");
      }
    }
  }

  function setCartOpen(open) {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.toggle("open", open);
    cartDrawer.setAttribute("aria-hidden", String(!open));
    cartBackdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  /* Quick View Modal */
  const productModal = document.getElementById("productModal");
  function openQuickModal(prodId) {
    const p = PRODUCTS.find((item) => item.id === prodId);
    if (!p || !productModal) return;
    activeModalId = prodId;
    const st = cardState[p.id];
    const v = p.variants[st.varIdx] || p.variants[0];
    const pack = document.getElementById("modalPack");
    if (pack) {
      pack.style.background = p.bg;
      pack.style.color = p.light ? "#1D1714" : "#FFFFFF";
      pack.innerHTML = `
        <span class="pack-origin">${p.origin}</span>
        <div>
          <strong style="font-family:var(--serif);font-size:32px;font-weight:400;display:block;line-height:1.05">${p.name}</strong>
          <span style="font-family:var(--mono);font-size:12px;opacity:.8">${v.label}</span>
        </div>
      `;
    }
    document.getElementById("modalMeta").textContent = `${p.badge} · ${p.origin}`;
    document.getElementById("modalTitle").textContent = p.name;
    document.getElementById("modalNotes").textContent = p.notes;
    document.getElementById("modalDesc").textContent = p.desc;
    document.getElementById("modalPrice").textContent = `${v.price} BYN (${v.label})`;
    document.getElementById("modalBars").innerHTML = Object.entries(p.profile).map(([k, val]) => `
      <div class="p-bar">
        <span>${k}</span>
        <div class="p-track"><i style="width:${val}%"></i></div>
      </div>
    `).join("");
    productModal.showModal();
  }

  /* Event bindings */
  document.getElementById("openCartBtn")?.addEventListener("click", () => setCartOpen(true));
  document.getElementById("closeCartBtn")?.addEventListener("click", () => setCartOpen(false));
  cartBackdrop?.addEventListener("click", () => setCartOpen(false));

  document.getElementById("closeModalBtn")?.addEventListener("click", () => productModal?.close());
  document.getElementById("modalAddBtn")?.addEventListener("click", () => {
    if (activeModalId) addToCart(activeModalId);
    productModal?.close();
  });

  document.getElementById("heroQuickPackBtn")?.addEventListener("click", () => {
    addToCart("brazil-cerrado");
    addToCart("ethiopia-guji");
    promoApplied = true;
    renderCart();
    setCartOpen(true);
  });

  document.querySelectorAll("#shopCatTabs .cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("#shopCatTabs .cat-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeCat = tab.dataset.cat;
      renderProducts();
    });
  });

  document.querySelectorAll("[data-jump-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.jumpCat;
      document.querySelectorAll("#shopCatTabs .cat-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.cat === activeCat);
      });
      renderProducts();
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  shopSearch?.addEventListener("input", renderProducts);
  shopSort?.addEventListener("change", renderProducts);

  productsGrid?.addEventListener("click", (e) => {
    const varBtn = e.target.closest("[data-var-id]");
    if (varBtn) {
      cardState[varBtn.dataset.varId].varIdx = parseInt(varBtn.dataset.varIdx, 10);
      renderProducts();
      return;
    }
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      addToCart(addBtn.dataset.add);
      return;
    }
    const quick = e.target.closest("[data-quick]");
    if (quick) {
      openQuickModal(quick.dataset.quick);
    }
  });

  productsGrid?.addEventListener("change", (e) => {
    const sel = e.target.closest("[data-grind-id]");
    if (sel) cardState[sel.dataset.grindId].grind = sel.value;
  });

  cartItemsEl?.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    const rm = e.target.closest("[data-rm]");
    if (inc) {
      const it = cart.find((c) => c.key === inc.dataset.inc);
      if (it) it.qty += 1;
    } else if (dec) {
      const it = cart.find((c) => c.key === dec.dataset.dec);
      if (it) {
        it.qty -= 1;
        if (it.qty <= 0) cart = cart.filter((c) => c.key !== it.key);
      }
    } else if (rm) {
      cart = cart.filter((c) => c.key !== rm.dataset.rm);
    } else {
      return;
    }
    saveCart();
    renderCart();
  });

  document.querySelectorAll('input[name="deliveryType"]').forEach((r) => {
    r.addEventListener("change", renderCart);
  });

  document.getElementById("applyPromoBtn")?.addEventListener("click", () => {
    const val = (document.getElementById("promoInput")?.value || "").trim().toUpperCase();
    const msg = document.getElementById("promoMsg");
    if (!msg) return;
    msg.hidden = false;
    if (val === "FIRST10") {
      promoApplied = true;
      msg.className = "promo-msg";
      msg.textContent = "Промокод FIRST10 применен: скидка 10% учтена.";
      renderCart();
    } else {
      msg.className = "promo-msg err";
      msg.textContent = "Неверный код. Попробуйте FIRST10.";
    }
  });

  document.getElementById("checkoutForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("checkoutMsg");
    const name = document.getElementById("buyerName")?.value.trim() || "";
    const phone = document.getElementById("buyerPhone")?.value.trim() || "";
    if (!msg) return;
    msg.hidden = false;
    if (!cart.length) {
      msg.className = "checkout-msg err";
      msg.textContent = "Сначала добавьте хотя бы один товар в корзину.";
      return;
    }
    if (!name || !phone) {
      msg.className = "checkout-msg err";
      msg.textContent = "Укажите имя и телефон для подтверждения доставки.";
      return;
    }
    msg.className = "checkout-msg";
    msg.textContent = `Демо-заказ оформлен для ${name} (${grandTotalVal?.textContent}). В боевой версии заявка сразу падает в Telegram/CRM магазина.`;
  });

  renderProducts();
  renderCart();
})();
