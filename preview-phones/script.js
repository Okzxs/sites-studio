(() => {
  const PHONES = [
    {
      id: 'oneplus-nord-4',
      sku: 'RZV-OPN4',
      brand: 'OnePlus',
      name: 'OnePlus Nord 4',
      featured: true,
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/oneplus-nord-4.jpg',
      battery: '96%',
      batteryNum: 96,
      cycles: '112 циклов',
      region: 'Global CPH2663',
      warranty: '60 дн.',
      bodyNote: 'Не вскрывался',
      screenNote: 'AMOLED 120 Гц, без выгораний',
      boxNote: 'Коробка, кабель, чехол',
      chip: 'Snapdragon 7+ Gen 3',
      display: '6.74" 1.5K AMOLED 120 Гц',
      camera: '50 Мп OIS + 8 Мп',
      sim: '2 nano-SIM, Global без блокировок',
      variants: [
        { mem: '12/256 ГБ', gb: 256, price: 690 },
        { mem: '16/512 ГБ', gb: 512, price: 820 }
      ],
      colors: [
        { name: 'Серебристый металл', hex: '#C6CBD2' },
        { name: 'Графит', hex: '#2B2F36' }
      ]
    },
    {
      id: 'nothing-2a',
      sku: 'RZV-NP2A',
      brand: 'Nothing',
      name: 'Nothing Phone (2a)',
      featured: true,
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/nothing-2a.jpg',
      battery: '97%',
      batteryNum: 97,
      cycles: '84 цикла',
      region: 'Global EEA',
      warranty: '60 дн.',
      bodyNote: 'Идеал, с коробкой',
      screenNote: 'AMOLED 120 Гц, ровный белый',
      boxNote: 'Полный комплект с чеком',
      chip: 'Dimensity 7200 Pro',
      display: '6.7" Flexible AMOLED 120 Гц',
      camera: '50 Мп OIS + 50 Мп ширик',
      sim: '2 nano-SIM, чистый Nothing OS',
      variants: [
        { mem: '8/128 ГБ', gb: 128, price: 540 },
        { mem: '12/256 ГБ', gb: 256, price: 620 }
      ],
      colors: [
        { name: 'Черный матовый', hex: '#23262B' },
        { name: 'Молочный', hex: '#EAECEF' }
      ]
    },
    {
      id: 'xiaomi-14',
      sku: 'RZV-XM14',
      brand: 'Xiaomi',
      name: 'Xiaomi 14',
      featured: true,
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/xiaomi-14.jpg',
      battery: '94%',
      batteryNum: 94,
      cycles: '148 циклов',
      region: 'Global MI',
      warranty: '60 дн.',
      bodyNote: 'Без выгораний',
      screenNote: 'LTPO AMOLED, заводская калибровка',
      boxNote: 'Коробка и зарядка 90 Вт',
      chip: 'Snapdragon 8 Gen 3',
      display: '6.36" LTPO OLED 120 Гц',
      camera: 'Leica 50 + 50 + 50 Мп',
      sim: '2 SIM + eSIM, Mi-аккаунт чист',
      variants: [
        { mem: '12/256 ГБ', gb: 256, price: 1190 },
        { mem: '12/512 ГБ', gb: 512, price: 1320 }
      ],
      colors: [
        { name: 'Лесной зеленый', hex: '#344E41' },
        { name: 'Черный', hex: '#1C1E22' }
      ]
    },
    {
      id: 'poco-x7-pro',
      sku: 'RZV-PX7P',
      brand: 'Xiaomi',
      name: 'POCO X7 Pro',
      featured: true,
      cond: 'new',
      condLabel: 'Новый, запечатан',
      image: 'assets/poco-x7-pro.jpg',
      battery: '100%',
      batteryNum: 100,
      cycles: '0 циклов',
      region: 'Global EU',
      warranty: '12 мес.',
      bodyNote: 'Полный заводской',
      screenNote: 'Заводская пломба, не активирован',
      boxNote: 'Запечатанная коробка, блок 90 Вт',
      chip: 'Dimensity 8400-Ultra',
      display: '6.67" CrystalRes AMOLED 120 Гц',
      camera: '50 Мп OIS Sony IMX882',
      sim: '2 nano-SIM, IP68 защита',
      variants: [
        { mem: '8/256 ГБ', gb: 256, price: 1170 },
        { mem: '12/512 ГБ', gb: 512, price: 1340 }
      ],
      colors: [
        { name: 'Черный', hex: '#1F2226' },
        { name: 'Темно-зеленый', hex: '#2F483E' }
      ]
    },
    {
      id: 'oneplus-13r',
      sku: 'RZV-OP13R',
      brand: 'OnePlus',
      name: 'OnePlus 13R',
      featured: true,
      cond: 'new',
      condLabel: 'Новый, запечатан',
      image: 'assets/oneplus-13r.jpg',
      battery: '100%',
      batteryNum: 100,
      cycles: '0 циклов',
      region: 'Global OxygenOS',
      warranty: '12 мес.',
      bodyNote: 'Полный заводской',
      screenNote: 'Заводская пломба, 6000 мАч',
      boxNote: 'Запечатанная коробка EU',
      chip: 'Snapdragon 8 Gen 3',
      display: '6.78" LTPO 4.1 AMOLED 120 Гц',
      camera: '50 Мп Sony LYT-700 + теле 2x',
      sim: '2 nano-SIM + eSIM, Global',
      variants: [
        { mem: '12/256 ГБ', gb: 256, price: 1390 },
        { mem: '16/512 ГБ', gb: 512, price: 1580 }
      ],
      colors: [
        { name: 'Светлый титан', hex: '#D4D8DF' },
        { name: 'Черный сланец', hex: '#262A30' }
      ]
    },
    {
      id: 'iphone-14-pro',
      sku: 'RZV-IP14P',
      brand: 'Apple',
      name: 'iPhone 14 Pro',
      featured: true,
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/iphone-14-pro.jpg',
      battery: '91%',
      batteryNum: 91,
      cycles: '230 циклов',
      region: 'SIM + eSIM',
      warranty: '60 дн.',
      bodyNote: 'Оригинал, True Tone',
      screenNote: 'Оригинальная матрица, без царапин',
      boxNote: 'Коробка и оригинальный кабель',
      chip: 'Apple A16 Bionic',
      display: '6.1" Super Retina XDR 120 Гц',
      camera: '48 + 12 + 12 Мп ProRAW',
      sim: 'nano-SIM + eSIM, Neverlock',
      variants: [
        { mem: '128 ГБ', gb: 128, price: 1320 },
        { mem: '256 ГБ', gb: 256, price: 1460 }
      ],
      colors: [
        { name: 'Темный графит', hex: '#2E3034' },
        { name: 'Серебро', hex: '#E1E4E8' }
      ]
    },
    {
      id: 'poco-f6',
      sku: 'RZV-PF6',
      brand: 'Xiaomi',
      name: 'POCO F6',
      featured: false,
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/poco-f6.jpg',
      battery: '98%',
      batteryNum: 98,
      cycles: '62 цикла',
      region: 'Global EU',
      warranty: '60 дн.',
      bodyNote: 'Идеал, пленка на экране',
      screenNote: 'AMOLED 1.5K, без выгораний',
      boxNote: 'Коробка, блок 90 Вт, чехол',
      chip: 'Snapdragon 8s Gen 3',
      display: '6.67" 1.5K Flow AMOLED 120 Гц',
      camera: '50 Мп Sony IMX882 OIS',
      sim: '2 nano-SIM, Global без рекламы',
      variants: [
        { mem: '8/256 ГБ', gb: 256, price: 760 },
        { mem: '12/512 ГБ', gb: 512, price: 890 }
      ],
      colors: [
        { name: 'Титан', hex: '#B9B5AC' },
        { name: 'Черный', hex: '#202226' }
      ]
    },
    {
      id: 'pixel-8',
      sku: 'RZV-PX8',
      brand: 'Google',
      name: 'Google Pixel 8',
      featured: false,
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/pixel-8.jpg',
      battery: '95%',
      batteryNum: 95,
      cycles: '119 циклов',
      region: 'Global Unlocked',
      warranty: '60 дн.',
      bodyNote: 'Чистый OEM Unlock',
      screenNote: 'Actua OLED 120 Гц, идеальный серый',
      boxNote: 'Коробка и кабель USB-C',
      chip: 'Google Tensor G3',
      display: '6.2" Actua OLED 120 Гц',
      camera: '50 Мп Octa PD + 12 Мп ширик',
      sim: 'nano-SIM + eSIM, Factory Unlocked',
      variants: [
        { mem: '8/128 ГБ', gb: 128, price: 960 },
        { mem: '8/256 ГБ', gb: 256, price: 1090 }
      ],
      colors: [
        { name: 'Обсидиан', hex: '#23262A' },
        { name: 'Серый орех', hex: '#88908A' }
      ]
    },
    {
      id: 'samsung-s24',
      sku: 'RZV-SS24',
      brand: 'Samsung',
      name: 'Samsung Galaxy S24',
      featured: false,
      cond: 'new',
      condLabel: 'Новый, запечатан',
      image: 'assets/samsung-s24.jpg',
      battery: '100%',
      batteryNum: 100,
      cycles: '0 циклов',
      region: 'Global CAU/EUX',
      warranty: '12 мес.',
      bodyNote: 'Полный заводской',
      screenNote: 'Заводская пломба, официальная гарантия',
      boxNote: 'Запечатанная коробка Samsung',
      chip: 'Exynos 2400 / 10 ядер',
      display: '6.2" Dynamic AMOLED 2X 120 Гц',
      camera: '50 + 10 (3x) + 12 Мп',
      sim: '2 nano-SIM + eSIM, IP68',
      variants: [
        { mem: '8/256 ГБ', gb: 256, price: 1590 },
        { mem: '8/512 ГБ', gb: 512, price: 1760 }
      ],
      colors: [
        { name: 'Черный оникс', hex: '#222428' },
        { name: 'Серый мрамор', hex: '#C8CCD1' }
      ]
    }
  ];

  const CART_KEY = 'rezerv_cart_v2';
  const TI_KEY = 'rezerv_tradein_v2';

  const loadJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const saveJson = (key, val) => {
    try {
      if (val === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  };

  const state = {
    brand: 'all',
    cond: 'all',
    mem: 'all',
    sort: 'popular',
    query: '',
    selectedVariant: {},
    selectedColor: {},
    cart: loadJson(CART_KEY, []),
    appliedTradeIn: loadJson(TI_KEY, null),
    tiStorageMod: 0,
    tiBoxMod: 30,
    tiCondMult: 1
  };

  PHONES.forEach((p) => {
    state.selectedVariant[p.id] = 0;
    state.selectedColor[p.id] = 0;
  });

  const $ = (sel) => document.querySelector(sel);
  const formatByn = (n) => `${Math.round(n).toLocaleString('ru-RU')} BYN`;
  const toastEl = $('#toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  function addToCart(phone, varIdx, colIdx) {
    const v = phone.variants[varIdx ?? state.selectedVariant[phone.id] ?? 0];
    const c = phone.colors[colIdx ?? state.selectedColor[phone.id] ?? 0];
    state.cart.push({ id: phone.id, name: phone.name, mem: v.mem, color: c.name, price: v.price });
    saveJson(CART_KEY, state.cart);
    renderCart();
    showToast(`${phone.name} ${v.mem} добавлен в корзину`);
  }

  function renderCart() {
    const cartCount = $('#cartCount');
    const itemsWrap = $('#cartItems');
    if (cartCount) cartCount.textContent = String(state.cart.length);
    if (!itemsWrap) return;

    if (state.cart.length === 0) {
      itemsWrap.innerHTML = '<p class="cart-empty">Корзина пуста. Выберите смартфон в каталоге или примените расчет Trade-in.</p>';
    } else {
      itemsWrap.innerHTML = state.cart.map((item, idx) => `
        <div class="cart-item">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-meta">${item.mem}, ${item.color}</div>
          </div>
          <div class="cart-item-right">
            <span class="mono">${formatByn(item.price)}</span>
            <button type="button" class="remove-btn" data-remove="${idx}" aria-label="Удалить">Убрать</button>
          </div>
        </div>
      `).join('');
    }

    const subtotal = state.cart.reduce((s, x) => s + x.price, 0);
    const tiRow = $('#cartTradeinRow');
    let discount = 0;

    if (state.appliedTradeIn && subtotal > 0) {
      discount = Math.min(subtotal, state.appliedTradeIn.oldValue);
      if (tiRow) tiRow.hidden = false;
      const lbl = $('#cartTradeinLabel');
      const dsc = $('#cartTradeinDiscount');
      if (lbl) lbl.textContent = `Trade-in (${state.appliedTradeIn.oldName})`;
      if (dsc) dsc.textContent = `-${formatByn(discount)}`;
    } else if (tiRow) {
      tiRow.hidden = true;
    }

    const subEl = $('#cartSubtotal');
    const totEl = $('#cartTotal');
    if (subEl) subEl.textContent = formatByn(subtotal);
    if (totEl) totEl.textContent = formatByn(Math.max(0, subtotal - discount));
  }

  function buildCardHtml(p) {
    const vIdx = state.selectedVariant[p.id] || 0;
    const cIdx = state.selectedColor[p.id] || 0;
    const variant = p.variants[vIdx];
    const color = p.colors[cIdx];

    const memHtml = p.variants.map((v, idx) =>
      `<button type="button" class="mem-btn mono ${idx === vIdx ? 'is-active' : ''}" data-action="mem" data-id="${p.id}" data-idx="${idx}">${v.mem}</button>`
    ).join('');

    const swatchHtml = p.colors.map((c, idx) =>
      `<button type="button" class="swatch-btn ${idx === cIdx ? 'is-active' : ''}" style="background:${c.hex}" title="${c.name}" aria-label="${c.name}" data-action="color" data-id="${p.id}" data-idx="${idx}"></button>`
    ).join('');

    return `
      <article class="phone-card">
        <a class="card-photo-link" href="product.html?id=${p.id}" aria-label="Открыть карточку ${p.name}">
          <div class="card-photo">
            <img src="${p.image}" alt="${p.name} ${color.name}" loading="lazy">
            <span class="card-badge ${p.cond === 'new' ? 'is-new' : ''}">${p.condLabel}</span>
          </div>
        </a>
        <div class="card-head">
          <div>
            <div class="card-brand">${p.brand}</div>
            <h3 class="card-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
          </div>
          <div class="card-price mono">${formatByn(variant.price)}</div>
        </div>
        <div class="passport" aria-label="Паспорт проверки">
          <div class="passport-item">
            <span class="passport-label">АКБ</span>
            <span class="passport-val mono">${p.battery}</span>
          </div>
          <div class="passport-item">
            <span class="passport-label">Регион</span>
            <span class="passport-val mono">${p.region}</span>
          </div>
          <div class="passport-item">
            <span class="passport-label">Корпус</span>
            <span class="passport-val">${p.bodyNote}</span>
          </div>
          <div class="passport-item">
            <span class="passport-label">Гарантия</span>
            <span class="passport-val mono">${p.warranty}</span>
          </div>
        </div>
        <div class="card-options">
          <div class="mem-list">${memHtml}</div>
          <div class="swatch-list">${swatchHtml}</div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-primary" data-action="add" data-id="${p.id}">В корзину</button>
          <a class="btn btn-secondary" href="trade-in.html?target=${p.id}">В Trade-in</a>
        </div>
      </article>
    `;
  }

  function bindCardGrid(container, rerender) {
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id, idx } = btn.dataset;
      const phone = PHONES.find((p) => p.id === id);
      if (!phone) return;
      if (action === 'mem') {
        state.selectedVariant[id] = Number(idx);
        rerender();
      } else if (action === 'color') {
        state.selectedColor[id] = Number(idx);
        rerender();
      } else if (action === 'add') {
        addToCart(phone);
      }
    });
  }

  // Cart drawer & mobile menu (all pages)
  const cartDrawer = $('#cartDrawer');
  const drawerBackdrop = $('#drawerBackdrop');
  function openCart() {
    if (!cartDrawer || !drawerBackdrop) return;
    cartDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    if (!cartDrawer || !drawerBackdrop) return;
    cartDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  if ($('#openCartBtn')) $('#openCartBtn').addEventListener('click', openCart);
  if ($('#closeCartBtn')) $('#closeCartBtn').addEventListener('click', closeCart);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartDrawer && !cartDrawer.hidden) closeCart();
  });

  if ($('#cartItems')) {
    $('#cartItems').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove]');
      if (!btn) return;
      state.cart.splice(Number(btn.dataset.remove), 1);
      saveJson(CART_KEY, state.cart);
      renderCart();
    });
  }

  if ($('#cartOrderForm')) {
    $('#cartOrderForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.cart.length === 0) {
        showToast('Сначала добавьте смартфон в корзину');
        return;
      }
      const contact = $('#orderContact').value.trim();
      const total = $('#cartTotal').textContent;
      state.cart = [];
      state.appliedTradeIn = null;
      saveJson(CART_KEY, []);
      saveJson(TI_KEY, null);
      $('#orderContact').value = '';
      renderCart();
      closeCart();
      showToast(`Заказ на ${total} отправлен. Менеджер свяжется с ${contact}`);
    });
  }

  const menuToggle = $('#menuToggle');
  const mobileNav = $('#mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileNav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Page 1: Home featured grid
  const featuredGrid = $('#featuredGrid');
  if (featuredGrid) {
    const renderFeatured = () => {
      const list = PHONES.filter((p) => p.featured);
      featuredGrid.innerHTML = list.map(buildCardHtml).join('');
    };
    bindCardGrid(featuredGrid, renderFeatured);
    renderFeatured();
  }

  // Page 2: Full Catalog page
  const catalogGrid = $('#catalogGrid');
  if (catalogGrid) {
    const params = new URLSearchParams(window.location.search);
    if (params.get('brand')) state.brand = params.get('brand');
    if (params.get('cond')) state.cond = params.get('cond');

    const syncFilterButtons = (selector, attr, current) => {
      const wrap = $(selector);
      if (!wrap) return;
      wrap.querySelectorAll('.filter-btn').forEach((b) => {
        const active = b.dataset[attr] === current;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    };

    syncFilterButtons('#brandFilters', 'brand', state.brand);
    syncFilterButtons('#condFilters', 'cond', state.cond);

    const renderCatalog = () => {
      const q = state.query.trim().toLowerCase();
      let list = PHONES.filter((p) => {
        if (state.brand !== 'all' && p.brand !== state.brand) return false;
        if (state.cond !== 'all' && p.cond !== state.cond) return false;
        if (state.mem !== 'all' && !p.variants.some((v) => String(v.gb) === state.mem)) return false;
        if (q && !`${p.brand} ${p.name} ${p.region} ${p.chip}`.toLowerCase().includes(q)) return false;
        return true;
      });

      if (state.sort === 'price-asc') {
        list = [...list].sort((a, b) => a.variants[state.selectedVariant[a.id]].price - b.variants[state.selectedVariant[b.id]].price);
      } else if (state.sort === 'price-desc') {
        list = [...list].sort((a, b) => b.variants[state.selectedVariant[b.id]].price - a.variants[state.selectedVariant[a.id]].price);
      } else if (state.sort === 'battery-desc') {
        list = [...list].sort((a, b) => b.batteryNum - a.batteryNum);
      }

      const countEl = $('#resultsCount');
      if (countEl) countEl.textContent = `Показано моделей: ${list.length} из ${PHONES.length}`;

      const emptyEl = $('#emptyState');
      if (emptyEl) emptyEl.hidden = list.length > 0;
      catalogGrid.innerHTML = list.map(buildCardHtml).join('');
    };

    bindCardGrid(catalogGrid, renderCatalog);

    const bindGroup = (sel, key, attr) => {
      const el = $(sel);
      if (!el) return;
      el.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        state[key] = btn.dataset[attr];
        syncFilterButtons(sel, attr, state[key]);
        renderCatalog();
      });
    };

    bindGroup('#brandFilters', 'brand', 'brand');
    bindGroup('#condFilters', 'cond', 'cond');
    bindGroup('#memFilters', 'mem', 'mem');

    if ($('#searchInput')) {
      $('#searchInput').addEventListener('input', (e) => {
        state.query = e.target.value;
        renderCatalog();
      });
    }
    if ($('#sortSelect')) {
      $('#sortSelect').addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderCatalog();
      });
    }
    if ($('#resetFiltersBtn')) {
      $('#resetFiltersBtn').addEventListener('click', () => {
        state.brand = 'all';
        state.cond = 'all';
        state.mem = 'all';
        state.query = '';
        state.sort = 'popular';
        if ($('#searchInput')) $('#searchInput').value = '';
        if ($('#sortSelect')) $('#sortSelect').value = 'popular';
        syncFilterButtons('#brandFilters', 'brand', 'all');
        syncFilterButtons('#condFilters', 'cond', 'all');
        syncFilterButtons('#memFilters', 'mem', 'all');
        renderCatalog();
      });
    }

    renderCatalog();
  }

  // Page 3: Product Detail page
  const productView = $('#productView');
  if (productView) {
    const params = new URLSearchParams(window.location.search);
    const pid = params.get('id') || PHONES[0].id;
    const phone = PHONES.find((p) => p.id === pid) || PHONES[0];
    document.title = `${phone.name} - Резерв`;

    const crumbBrand = $('#crumbBrand');
    const crumbName = $('#crumbName');
    if (crumbBrand) {
      crumbBrand.textContent = phone.brand;
      crumbBrand.href = `catalog.html?brand=${encodeURIComponent(phone.brand)}`;
    }
    if (crumbName) crumbName.textContent = phone.name;

    const renderProduct = () => {
      const vIdx = state.selectedVariant[phone.id] || 0;
      const cIdx = state.selectedColor[phone.id] || 0;
      const variant = phone.variants[vIdx];
      const color = phone.colors[cIdx];
      const monthly = Math.ceil(variant.price / 12);

      const memBtns = phone.variants.map((v, idx) =>
        `<button type="button" class="mem-btn mono ${idx === vIdx ? 'is-active' : ''}" data-pvar="${idx}">${v.mem}</button>`
      ).join('');

      const colorBtns = phone.colors.map((c, idx) =>
        `<button type="button" class="swatch-btn ${idx === cIdx ? 'is-active' : ''}" style="background:${c.hex}" title="${c.name}" aria-label="${c.name}" data-pcol="${idx}"></button>`
      ).join('');

      productView.innerHTML = `
        <div class="product-stage">
          <span class="card-badge ${phone.cond === 'new' ? 'is-new' : ''}">${phone.condLabel}</span>
          <div class="product-stage-img">
            <img src="${phone.image}" alt="${phone.name} ${color.name}">
          </div>
          <div class="product-highlights">
            <div>
              <span>Аккумулятор</span>
              <strong class="mono">${phone.battery} (${phone.cycles})</strong>
            </div>
            <div>
              <span>Регион прошивки</span>
              <strong class="mono">${phone.region}</strong>
            </div>
            <div>
              <span>Гарантия магазина</span>
              <strong class="mono">${phone.warranty}</strong>
            </div>
          </div>
        </div>

        <div class="product-panel">
          <div class="product-meta-top">
            <span class="mono">SKU ${phone.sku}-${variant.gb}</span>
            <span class="stock-pill"><span class="status-dot" aria-hidden="true"></span>В наличии в Гомеле</span>
          </div>
          <h1>${phone.name} ${variant.mem}</h1>
          <div class="product-price-box">
            <span class="product-price-main mono">${formatByn(variant.price)}</span>
            <span class="product-installment mono">Рассрочка от ${monthly} BYN/мес</span>
          </div>

          <div class="option-block">
            <span class="option-label">Объем памяти</span>
            <div class="mem-list">${memBtns}</div>
          </div>

          <div class="option-block">
            <span class="option-label">Цвет: ${color.name}</span>
            <div class="swatch-list">${colorBtns}</div>
          </div>

          <div class="product-cta-row">
            <button type="button" class="btn btn-primary" id="pdAddBtn">Добавить в корзину</button>
            <a class="btn btn-secondary" href="trade-in.html?target=${phone.id}">Обменять по Trade-in</a>
          </div>

          <div class="reserve-box">
            <p>Забронировать этот экземпляр на 24 часа без предоплаты. Перед отправкой запишем видео с IMEI и тестом экрана.</p>
            <form class="reserve-inline" id="pdReserveForm">
              <input type="text" id="pdReserveContact" required placeholder="Телефон или @telegram" aria-label="Телефон или Telegram">
              <button type="submit" class="btn btn-secondary">Забронировать</button>
            </form>
          </div>
        </div>
      `;

      $('#pdAddBtn').addEventListener('click', () => addToCart(phone, vIdx, cIdx));
      $('#pdReserveForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const contact = $('#pdReserveContact').value.trim();
        if (!contact) return;
        $('#pdReserveContact').value = '';
        showToast(`Бронь на ${phone.name} ${variant.mem} оформлена для ${contact}`);
      });
    };

    productView.addEventListener('click', (e) => {
      const vBtn = e.target.closest('[data-pvar]');
      if (vBtn) {
        state.selectedVariant[phone.id] = Number(vBtn.dataset.pvar);
        renderProduct();
        return;
      }
      const cBtn = e.target.closest('[data-pcol]');
      if (cBtn) {
        state.selectedColor[phone.id] = Number(cBtn.dataset.pcol);
        renderProduct();
      }
    });

    const passportSpecs = $('#passportSpecs');
    if (passportSpecs) {
      passportSpecs.innerHTML = `
        <div><dt>Состояние экрана</dt><dd>${phone.screenNote}</dd></div>
        <div><dt>Остаток аккумулятора</dt><dd class="mono">${phone.battery} (${phone.cycles})</dd></div>
        <div><dt>Корпус и вскрытие</dt><dd>${phone.bodyNote}</dd></div>
        <div><dt>Регион и прошивка</dt><dd class="mono">${phone.region}</dd></div>
        <div><dt>Комплектация</dt><dd>${phone.boxNote}</dd></div>
        <div><dt>Гарантийный талон</dt><dd class="mono">${phone.warranty}</dd></div>
      `;
    }

    const techSpecs = $('#techSpecs');
    if (techSpecs) {
      techSpecs.innerHTML = `
        <div><dt>Процессор</dt><dd>${phone.chip}</dd></div>
        <div><dt>Дисплей</dt><dd>${phone.display}</dd></div>
        <div><dt>Основная камера</dt><dd>${phone.camera}</dd></div>
        <div><dt>Связь и SIM</dt><dd>${phone.sim}</dd></div>
        <div><dt>Доставка по РБ</dt><dd>Европочта / курьер 1-2 дня</dd></div>
        <div><dt>Проверка при получении</dt><dd>Осмотр и тест до оплаты</dd></div>
      `;
    }

    const relatedGrid = $('#relatedGrid');
    if (relatedGrid) {
      const related = PHONES.filter((p) => p.id !== phone.id).slice(0, 3);
      const renderRelated = () => {
        relatedGrid.innerHTML = related.map(buildCardHtml).join('');
      };
      bindCardGrid(relatedGrid, renderRelated);
      renderRelated();
    }

    renderProduct();
  }

  // Page 4: Trade-in Calculator page
  const targetSelect = $('#tiTargetModel');
  if (targetSelect && $('#tiOldModel')) {
    const params = new URLSearchParams(window.location.search);
    const reqTarget = params.get('target');

    targetSelect.innerHTML = PHONES.map((p) => {
      const v = p.variants[0];
      return `<option value="${p.id}">${p.name} ${v.mem} (${formatByn(v.price)})</option>`;
    }).join('');
    if (reqTarget && PHONES.some((p) => p.id === reqTarget)) {
      targetSelect.value = reqTarget;
    }

    const calcTradeIn = () => {
      const oldOpt = $('#tiOldModel').selectedOptions[0];
      const base = Number(oldOpt.value);
      const oldName = oldOpt.dataset.name;
      const extra = $('#tiExtraDevice').checked ? 90 : 0;
      const rawOld = Math.max(80, Math.round(((base + state.tiStorageMod + state.tiBoxMod) * state.tiCondMult) / 10) * 10) + extra;

      const targetId = targetSelect.value || PHONES[0].id;
      const targetPhone = PHONES.find((p) => p.id === targetId) || PHONES[0];
      const targetVar = targetPhone.variants[0];
      const diff = Math.max(0, targetVar.price - rawOld);

      $('#rcTargetPrice').textContent = formatByn(targetVar.price);
      $('#rcOldLabel').textContent = extra ? `${oldName} + 2-й телефон` : oldName;
      $('#rcOldValue').textContent = `-${formatByn(rawOld)}`;
      $('#rcDiff').textContent = diff === 0 ? 'Обмен без доплаты' : formatByn(diff);

      return {
        oldName: extra ? `${oldName} + запасной` : oldName,
        oldValue: rawOld,
        targetPhone,
        targetVar,
        diff
      };
    };

    const bindSeg = (containerId, key, attr) => {
      const el = $(containerId);
      if (!el) return;
      el.addEventListener('click', (e) => {
        const btn = e.target.closest('.seg-btn');
        if (!btn) return;
        state[key] = Number(btn.dataset[attr]);
        el.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        calcTradeIn();
      });
    };

    bindSeg('#tiStorage', 'tiStorageMod', 'mod');
    bindSeg('#tiBox', 'tiBoxMod', 'mod');
    bindSeg('#tiCondition', 'tiCondMult', 'mult');
    $('#tiOldModel').addEventListener('change', calcTradeIn);
    targetSelect.addEventListener('change', calcTradeIn);
    $('#tiExtraDevice').addEventListener('change', calcTradeIn);

    if ($('#applyToCartBtn')) {
      $('#applyToCartBtn').addEventListener('click', () => {
        const res = calcTradeIn();
        state.appliedTradeIn = { oldName: res.oldName, oldValue: res.oldValue };
        saveJson(TI_KEY, state.appliedTradeIn);
        const exists = state.cart.some((x) => x.id === res.targetPhone.id);
        if (!exists) {
          const c = res.targetPhone.colors[0];
          state.cart.push({
            id: res.targetPhone.id,
            name: res.targetPhone.name,
            mem: res.targetVar.mem,
            color: c.name,
            price: res.targetVar.price
          });
          saveJson(CART_KEY, state.cart);
        }
        renderCart();
        openCart();
      });
    }

    if ($('#tradeinSubmitForm')) {
      $('#tradeinSubmitForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const contact = $('#tiContact').value.trim();
        if (!contact) return;
        const res = calcTradeIn();
        $('#tiContact').value = '';
        showToast(`Заявка на обмен (${res.targetPhone.name}, доплата ${formatByn(res.diff)}) сформирована для ${contact}`);
      });
    }

    calcTradeIn();
  }

  // Page 5: Delivery & Contacts callback form
  const contactForm = $('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const contact = $('#cfContact').value.trim();
      if (!contact) return;
      contactForm.reset();
      showToast(`Вопрос отправлен. Ответим по контакту ${contact} в течение 15 минут`);
    });
  }

  renderCart();
})();
