(() => {
  const PHONES = [
    {
      id: 'oneplus-nord-4',
      brand: 'OnePlus',
      name: 'OnePlus Nord 4',
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/phone-titanium.jpg',
      battery: '96%',
      region: 'Global CPH2663',
      warranty: '60 дн.',
      bodyNote: 'Не вскрывался',
      variants: [
        { mem: '12/256 ГБ', price: 690 },
        { mem: '16/512 ГБ', price: 820 }
      ],
      colors: [
        { name: 'Серебристый металл', hex: '#C6CBD2' },
        { name: 'Графит', hex: '#2B2F36' }
      ]
    },
    {
      id: 'nothing-2a',
      brand: 'Nothing',
      name: 'Nothing Phone (2a)',
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/phone-minimal.jpg',
      battery: '97%',
      region: 'Global EEA',
      warranty: '60 дн.',
      bodyNote: 'Идеал, с коробкой',
      variants: [
        { mem: '8/128 ГБ', price: 540 },
        { mem: '12/256 ГБ', price: 620 }
      ],
      colors: [
        { name: 'Черный матовый', hex: '#23262B' },
        { name: 'Молочный', hex: '#EAECEF' }
      ]
    },
    {
      id: 'xiaomi-13',
      brand: 'Xiaomi',
      name: 'Xiaomi 13',
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/phone-compact.jpg',
      battery: '92%',
      region: 'Global MI',
      warranty: '60 дн.',
      bodyNote: 'Без выгораний',
      variants: [
        { mem: '8/256 ГБ', price: 780 },
        { mem: '12/256 ГБ', price: 850 }
      ],
      colors: [
        { name: 'Лесной зеленый', hex: '#344E41' },
        { name: 'Черный', hex: '#1C1E22' }
      ]
    },
    {
      id: 'poco-x7-pro',
      brand: 'Xiaomi',
      name: 'POCO X7 Pro',
      cond: 'new',
      condLabel: 'Новый, запечатан',
      image: 'assets/phone-minimal.jpg',
      battery: '100%',
      region: 'Global EU',
      warranty: '12 мес.',
      bodyNote: 'Полный заводской',
      variants: [
        { mem: '8/256 ГБ', price: 1170 },
        { mem: '12/512 ГБ', price: 1340 }
      ],
      colors: [
        { name: 'Черный', hex: '#1F2226' },
        { name: 'Темно-зеленый', hex: '#2F483E' }
      ]
    },
    {
      id: 'oneplus-13r',
      brand: 'OnePlus',
      name: 'OnePlus 13R',
      cond: 'new',
      condLabel: 'Новый, запечатан',
      image: 'assets/phone-titanium.jpg',
      battery: '100%',
      region: 'Global OxygenOS',
      warranty: '12 мес.',
      bodyNote: 'Полный заводской',
      variants: [
        { mem: '12/256 ГБ', price: 1390 },
        { mem: '16/512 ГБ', price: 1580 }
      ],
      colors: [
        { name: 'Светлый титан', hex: '#D4D8DF' },
        { name: 'Черный сланец', hex: '#262A30' }
      ]
    },
    {
      id: 'iphone-14-pro',
      brand: 'Apple',
      name: 'iPhone 14 Pro',
      cond: 'used',
      condLabel: 'Проверен б/у',
      image: 'assets/phone-compact.jpg',
      battery: '91%',
      region: 'SIM + eSIM',
      warranty: '60 дн.',
      bodyNote: 'Оригинал, True Tone',
      variants: [
        { mem: '128 ГБ', price: 1320 },
        { mem: '256 ГБ', price: 1460 }
      ],
      colors: [
        { name: 'Темный графит', hex: '#2E3034' },
        { name: 'Серебро', hex: '#E1E4E8' }
      ]
    }
  ];

  const state = {
    brand: 'all',
    cond: 'all',
    query: '',
    selectedVariant: {},
    selectedColor: {},
    cart: [],
    appliedTradeIn: null,
    tiStorageMod: 0,
    tiBoxMod: 30,
    tiCondMult: 1
  };

  PHONES.forEach((p) => {
    state.selectedVariant[p.id] = 0;
    state.selectedColor[p.id] = 0;
  });

  const $ = (sel) => document.querySelector(sel);
  const catalogGrid = $('#catalogGrid');
  const emptyState = $('#emptyState');
  const targetSelect = $('#tiTargetModel');
  const cartCount = $('#cartCount');
  const cartDrawer = $('#cartDrawer');
  const drawerBackdrop = $('#drawerBackdrop');
  const toastEl = $('#toast');

  const formatByn = (n) => `${Math.round(n).toLocaleString('ru-RU')} BYN`;

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function populateTargetSelect() {
    targetSelect.innerHTML = PHONES.map((p) => {
      const v = p.variants[state.selectedVariant[p.id]];
      return `<option value="${p.id}">${p.name} ${v.mem} (${formatByn(v.price)})</option>`;
    }).join('');
  }

  function renderCatalog() {
    const q = state.query.trim().toLowerCase();
    const list = PHONES.filter((p) => {
      if (state.brand !== 'all' && p.brand !== state.brand) return false;
      if (state.cond !== 'all' && p.cond !== state.cond) return false;
      if (q && !`${p.brand} ${p.name} ${p.region}`.toLowerCase().includes(q)) return false;
      return true;
    });

    emptyState.hidden = list.length > 0;
    catalogGrid.innerHTML = list.map((p) => {
      const vIdx = state.selectedVariant[p.id];
      const cIdx = state.selectedColor[p.id];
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
          <div class="card-photo">
            <img src="${p.image}" alt="${p.name} ${color.name}" loading="lazy">
            <span class="card-badge ${p.cond === 'new' ? 'is-new' : ''}">${p.condLabel}</span>
          </div>
          <div class="card-head">
            <div>
              <div class="card-brand">${p.brand}</div>
              <h3 class="card-title">${p.name}</h3>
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
            <button type="button" class="btn btn-secondary" data-action="tradein" data-id="${p.id}">В Trade-in</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function calcTradeIn() {
    const oldOpt = $('#tiOldModel').selectedOptions[0];
    const base = Number(oldOpt.value);
    const oldName = oldOpt.dataset.name;
    const extra = $('#tiExtraDevice').checked ? 90 : 0;
    const rawOld = Math.max(80, Math.round(((base + state.tiStorageMod + state.tiBoxMod) * state.tiCondMult) / 10) * 10) + extra;

    const targetId = targetSelect.value || PHONES[0].id;
    const targetPhone = PHONES.find((p) => p.id === targetId) || PHONES[0];
    const targetVar = targetPhone.variants[state.selectedVariant[targetPhone.id]];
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
  }

  function renderCart() {
    cartCount.textContent = String(state.cart.length);
    const itemsWrap = $('#cartItems');
    if (state.cart.length === 0) {
      itemsWrap.innerHTML = '<p class="cart-empty">Корзина пуста. Выберите смартфон в каталоге.</p>';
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
      tiRow.hidden = false;
      $('#cartTradeinLabel').textContent = `Trade-in (${state.appliedTradeIn.oldName})`;
      $('#cartTradeinDiscount').textContent = `-${formatByn(discount)}`;
    } else {
      tiRow.hidden = true;
    }

    $('#cartSubtotal').textContent = formatByn(subtotal);
    $('#cartTotal').textContent = formatByn(Math.max(0, subtotal - discount));
  }

  function openCart() {
    cartDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  // Events
  catalogGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id, idx } = btn.dataset;
    const phone = PHONES.find((p) => p.id === id);
    if (!phone) return;

    if (action === 'mem') {
      state.selectedVariant[id] = Number(idx);
      const prevTarget = targetSelect.value;
      renderCatalog();
      populateTargetSelect();
      targetSelect.value = prevTarget;
      calcTradeIn();
    } else if (action === 'color') {
      state.selectedColor[id] = Number(idx);
      renderCatalog();
    } else if (action === 'add') {
      const v = phone.variants[state.selectedVariant[id]];
      const c = phone.colors[state.selectedColor[id]];
      state.cart.push({ id, name: phone.name, mem: v.mem, color: c.name, price: v.price });
      renderCart();
      showToast(`${phone.name} ${v.mem} добавлен в корзину`);
    } else if (action === 'tradein') {
      targetSelect.value = id;
      calcTradeIn();
      $('#tradein').scrollIntoView({ behavior: 'smooth' });
    }
  });

  $('#brandFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    state.brand = btn.dataset.brand;
    $('#brandFilters').querySelectorAll('.filter-btn').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderCatalog();
  });

  $('#condFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    state.cond = btn.dataset.cond;
    $('#condFilters').querySelectorAll('.filter-btn').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderCatalog();
  });

  $('#searchInput').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderCatalog();
  });

  function bindSeg(containerId, key, attr) {
    $(containerId).addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state[key] = Number(btn.dataset[attr]);
      $(containerId).querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      calcTradeIn();
    });
  }

  bindSeg('#tiStorage', 'tiStorageMod', 'mod');
  bindSeg('#tiBox', 'tiBoxMod', 'mod');
  bindSeg('#tiCondition', 'tiCondMult', 'mult');
  $('#tiOldModel').addEventListener('change', calcTradeIn);
  $('#tiTargetModel').addEventListener('change', calcTradeIn);
  $('#tiExtraDevice').addEventListener('change', calcTradeIn);

  $('#applyToCartBtn').addEventListener('click', () => {
    const res = calcTradeIn();
    state.appliedTradeIn = { oldName: res.oldName, oldValue: res.oldValue };
    const exists = state.cart.some((x) => x.id === res.targetPhone.id);
    if (!exists) {
      const c = res.targetPhone.colors[state.selectedColor[res.targetPhone.id]];
      state.cart.push({
        id: res.targetPhone.id,
        name: res.targetPhone.name,
        mem: res.targetVar.mem,
        color: c.name,
        price: res.targetVar.price
      });
    }
    renderCart();
    openCart();
  });

  $('#tradeinSubmitForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const contact = $('#tiContact').value.trim();
    if (!contact) return;
    const res = calcTradeIn();
    $('#tiContact').value = '';
    showToast(`Заявка на обмен (${res.targetPhone.name}, доплата ${formatByn(res.diff)}) сформирована для ${contact}`);
  });

  $('#openCartBtn').addEventListener('click', openCart);
  $('#closeCartBtn').addEventListener('click', closeCart);
  drawerBackdrop.addEventListener('click', closeCart);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !cartDrawer.hidden) closeCart();
  });

  $('#cartItems').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove]');
    if (!btn) return;
    state.cart.splice(Number(btn.dataset.remove), 1);
    renderCart();
  });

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
    $('#orderContact').value = '';
    renderCart();
    closeCart();
    showToast(`Заказ на ${total} отправлен. Менеджер свяжется с ${contact}`);
  });

  const menuToggle = $('#menuToggle');
  const mobileNav = $('#mobileNav');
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

  populateTargetSelect();
  renderCatalog();
  calcTradeIn();
  renderCart();
})();
