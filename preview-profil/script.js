(function () {
  "use strict";

  const DECK_DATA = {
    polygraphy: {
      code: "JOB // 01-POLY · CMYK 4+4",
      badge: "Вылет 2 мм · 300 DPI",
      title: "Визитки, календари, буклеты, УФ ДТФ",
      desc: "Цифровая и офсетная печать от 1 экземпляра до корпоративных тиражей с ламинацией и биговкой.",
      tags: ["Визитки 90x50", "Календари 2026", "УФ ДТФ наклейки", "Фотокниги"],
      svg: `
        <svg viewBox="0 0 420 158" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="26" y="18" width="176" height="106" rx="6" fill="#181C22" stroke="#353B46"/>
          <rect x="40" y="34" width="66" height="10" rx="2" fill="#E11D48"/>
          <rect x="40" y="54" width="128" height="7" rx="2" fill="#F3F4F6"/>
          <rect x="40" y="68" width="96" height="5" rx="2" fill="#64748B"/>
          <rect x="40" y="96" width="12" height="12" rx="2" fill="#00AEEF"/>
          <rect x="56" y="96" width="12" height="12" rx="2" fill="#EC008C"/>
          <rect x="72" y="96" width="12" height="12" rx="2" fill="#FFD200"/>
          <rect x="88" y="96" width="12" height="12" rx="2" fill="#FFFFFF"/>
          <rect x="218" y="24" width="176" height="114" rx="6" fill="#F8FAFC"/>
          <rect x="234" y="40" width="84" height="8" rx="2" fill="#111315"/>
          <rect x="234" y="56" width="138" height="5" rx="2" fill="#94A3B8"/>
          <rect x="234" y="68" width="118" height="5" rx="2" fill="#CBD5E1"/>
          <rect x="234" y="88" width="144" height="34" rx="4" fill="#111315"/>
          <text x="246" y="109" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11">90x50 мм · 300 г/м2</text>
        </svg>`
    },
    wide: {
      code: "JOB // 02-WIDE · ПВХ / БАННЕР",
      badge: "ГОСТ · Интерьерная печать",
      title: "Стенды, вывески, баннеры и знаки ГОСТ",
      desc: "Информационные стенды для школ и организаций, таблички Брайля, ролл-апы, плакаты А1/А0 и картины на холсте.",
      tags: ["Стенды ПВХ", "Знаки по ГОСТ", "Таблички Брайля", "Ролл-апы"],
      svg: `
        <svg viewBox="0 0 420 158" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="20" width="236" height="118" rx="6" fill="#151920" stroke="#3B4250"/>
          <rect x="28" y="20" width="236" height="24" rx="6" fill="#E11D48"/>
          <text x="44" y="36" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10">ИНФОРМАЦИОННЫЙ СТЕНД · ПВХ 5 ММ</text>
          <rect x="44" y="56" width="58" height="66" rx="3" fill="#232934" stroke="#475569"/>
          <rect x="114" y="56" width="58" height="66" rx="3" fill="#232934" stroke="#475569"/>
          <rect x="184" y="56" width="64" height="66" rx="3" fill="#232934" stroke="#475569"/>
          <rect x="282" y="28" width="110" height="102" rx="6" fill="#FFD200"/>
          <polygon points="337,46 370,104 304,104" fill="#111315"/>
          <text x="333" y="96" fill="#FFD200" font-family="Geologica, sans-serif" font-size="30" font-weight="800">!</text>
          <text x="299" y="121" fill="#111315" font-family="JetBrains Mono, monospace" font-size="10">ГОСТ / БРАЙЛЬ</text>
        </svg>`
    },
    souvenirs: {
      code: "JOB // 03-PROMO · УФ / ТЕРМО",
      badge: "Корпоративный мерч",
      title: "Кружки, ежедневники, ручки и награды",
      desc: "Брендирование промо-сувениров для компаний и мероприятий: термокружки, блокноты, кубки, медали и статуэтки.",
      tags: ["Кружки с лого", "Ежедневники", "Ручки и шопперы", "Кубки и медали"],
      svg: `
        <svg viewBox="0 0 420 158" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="28" width="106" height="102" rx="8" fill="#1E242E" stroke="#475569"/>
          <rect x="52" y="28" width="10" height="102" fill="#E11D48"/>
          <rect x="74" y="52" width="56" height="8" rx="2" fill="#F8FAFC"/>
          <rect x="74" y="68" width="40" height="5" rx="2" fill="#94A3B8"/>
          <text x="74" y="114" fill="#CBD5E1" font-family="JetBrains Mono, monospace" font-size="10">A5 LOGO</text>
          <rect x="180" y="42" width="84" height="86" rx="10" fill="#F8FAFC"/>
          <path d="M264 56H278C287 56 293 63 293 72V86C293 95 287 102 278 102H264" stroke="#F8FAFC" stroke-width="8"/>
          <circle cx="222" cy="84" r="18" fill="#111315"/>
          <circle cx="222" cy="84" r="7" fill="#E11D48"/>
          <rect x="318" y="32" width="66" height="96" rx="6" fill="#151920" stroke="#00AEEF"/>
          <text x="330" y="76" fill="#00AEEF" font-family="JetBrains Mono, monospace" font-size="11">УФ</text>
          <text x="328" y="94" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10">ПЕЧАТЬ</text>
        </svg>`
    },
    clothes: {
      code: "JOB // 04-TEXTILE · DTF / ТЕРМО",
      badge: "Стойкость к стиркам",
      title: "Футболки, толстовки, жилетки и шопперы",
      desc: "Нанесение логотипов, надписей и полноцветных принтов на униформу, спортивную форму и повседневную одежду.",
      tags: ["Футболки", "Толстовки", "Жилетки", "Шопперы"],
      svg: `
        <svg viewBox="0 0 420 158" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M126 30L164 18H256L294 30L322 64L292 84L272 64V142H148V64L128 84L98 64L126 30Z" fill="#1C212A" stroke="#475569" stroke-width="2"/>
          <path d="M184 18C188 32 200 38 210 38C220 38 232 32 236 18" stroke="#94A3B8" stroke-width="2"/>
          <rect x="176" y="60" width="68" height="44" rx="4" fill="#0B0D10" stroke="#E11D48" stroke-dasharray="4 3"/>
          <text x="187" y="80" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10">DTF PRINT</text>
          <text x="190" y="95" fill="#FB7185" font-family="JetBrains Mono, monospace" font-size="9">300x400 мм</text>
        </svg>`
    }
  };

  const CATALOG = [
    { cat: "polygraphy", catLabel: "Полиграфия", title: "Визитки и пластиковые карты", desc: "Одно- и двухсторонние визитки, матовая или глянцевая ламинация, скругление углов, дисконтные карты.", lead: "от 1 дня" },
    { cat: "polygraphy", catLabel: "Полиграфия", title: "УФ ДТФ наклейки и стикеры", desc: "Объемные стойкие наклейки для переноса на стекло, пластик, металл, упаковку и сувениры.", lead: "1-2 дня" },
    { cat: "polygraphy", catLabel: "Полиграфия", title: "Календари на заказ", desc: "Квартальные, настенные перекидные, настольные «домики» и карманные календари с фирменным дизайном.", lead: "2-3 дня" },
    { cat: "polygraphy", catLabel: "Полиграфия", title: "Буклеты, флаеры и каталоги", desc: "Лифлеты, презентации, меню для кафе и ресторанов, афиши, пригласительные, грамоты и сертификаты.", lead: "1-3 дня" },
    { cat: "polygraphy", catLabel: "Полиграфия", title: "Бланки, журналы учета и удостоверения", desc: "Фирменные бланки, конверты, бланочная продукция, книги учета, кубатурники для лесной отрасли.", lead: "1-3 дня" },
    { cat: "polygraphy", catLabel: "Полиграфия", title: "Фотокниги, фотомагниты и пакеты", desc: "Памятные фотоальбомы, магниты, бумажные и подарочные пакеты с логотипом, бирки и этикетки.", lead: "2-4 дня" },
    { cat: "wide", catLabel: "Широкоформат", title: "Информационные стенды", desc: "Стенды для школ, детских садов, офисов и производств с карманами А4/А5 и перекидными системами.", lead: "2-4 дня" },
    { cat: "wide", catLabel: "Широкоформат", title: "Знаки безопасности по ГОСТ", desc: "Предупреждающие, запрещающие, эвакуационные знаки и планы эвакуации в соответствии с требованиями.", lead: "1-3 дня" },
    { cat: "wide", catLabel: "Широкоформат", title: "Таблички Брайля и мнемосхемы", desc: "Тактильные указатели, фасадные и кабинетные таблички, навигация для учреждений и бизнеса.", lead: "2-5 дней" },
    { cat: "wide", catLabel: "Широкоформат", title: "Вывески, баннеры и ролл-апы", desc: "Наружные вывески под ключ, баннеры с люверсами, мобильные стенды Roll-Up, плакаты А1/А0.", lead: "2-4 дня" },
    { cat: "wide", catLabel: "Широкоформат", title: "Картины на холсте и фотообои", desc: "Интерьерная печать на холсте с натяжкой на подрамник, печать на стекле, коже и фотообои под размер.", lead: "2-4 дня" },
    { cat: "souvenirs", catLabel: "Сувениры", title: "Кружки, термокружки и ручки", desc: "Печать логотипа и фото на керамических кружках, термосах, металлических и пластиковых ручках.", lead: "1-3 дня" },
    { cat: "souvenirs", catLabel: "Сувениры", title: "Ежедневники, блокноты и шопперы", desc: "Деловые наборы с фирменной символикой, тиснение и полноцветная УФ-печать для корпоративных подарков.", lead: "2-4 дня" },
    { cat: "souvenirs", catLabel: "Сувениры", title: "Наградные кубки, медали и флажки", desc: "Кубки, медали, статуэтки из оргстекла с гравировкой, настольные флажки и вымпелы для соревнований.", lead: "2-4 дня" },
    { cat: "clothes", catLabel: "Одежда", title: "Печать на футболках и толстовках", desc: "Стойкие принты на футболках, свитшотах, худи, рубашках и жилетках для команд, промо-акций и подарков.", lead: "1-3 дня" }
  ];

  /* Mobile menu */
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (navToggle && mobileDrawer) {
    const setMenu = (open) => {
      navToggle.classList.toggle("open", open);
      mobileDrawer.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    };
    navToggle.addEventListener("click", () => setMenu(!mobileDrawer.classList.contains("open")));
    mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  }

  /* Hero Interactive Deck + sliding tab glider + scan sweep + cursor 3D tilt & glare */
  const deckCode = document.getElementById("deckCode");
  const deckBadge = document.getElementById("deckBadge");
  const deckVisual = document.getElementById("deckVisual");
  const deckSvgSlot = document.getElementById("deckSvgSlot");
  const deckTitle = document.getElementById("deckTitle");
  const deckDesc = document.getElementById("deckDesc");
  const deckTags = document.getElementById("deckTags");
  const pressCard = document.getElementById("pressCard");
  const sheetTabs = document.getElementById("sheetTabs");
  const tabGlider = document.getElementById("tabGlider");

  function moveGlider(activeBtn) {
    if (!tabGlider || !sheetTabs || !activeBtn || window.innerWidth <= 760) return;
    tabGlider.style.width = `${activeBtn.offsetWidth}px`;
    tabGlider.style.height = `${activeBtn.offsetHeight}px`;
    tabGlider.style.transform = `translateX(${activeBtn.offsetLeft - 5}px)`;
  }

  function renderDeck(mode, animate) {
    const item = DECK_DATA[mode] || DECK_DATA.polygraphy;
    if (deckCode) deckCode.textContent = item.code;
    if (deckBadge) deckBadge.textContent = item.badge;
    if (deckSvgSlot) deckSvgSlot.innerHTML = item.svg;
    if (deckTitle) deckTitle.textContent = item.title;
    if (deckDesc) deckDesc.textContent = item.desc;
    if (deckTags) {
      deckTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join("");
    }
    if (animate) {
      if (pressCard) {
        pressCard.classList.remove("switching");
        void pressCard.offsetWidth;
        pressCard.classList.add("switching");
      }
      if (deckVisual) {
        deckVisual.classList.remove("scanning");
        void deckVisual.offsetWidth;
        deckVisual.classList.add("scanning");
      }
    }
  }
  renderDeck("polygraphy", false);
  const initActiveTab = document.querySelector(".sheet-tab.active");
  requestAnimationFrame(() => moveGlider(initActiveTab));
  window.addEventListener("resize", () => moveGlider(document.querySelector(".sheet-tab.active")));

  document.querySelectorAll(".sheet-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sheet-tab").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      moveGlider(btn);
      renderDeck(btn.dataset.mode, true);
    });
  });

  if (pressCard && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    pressCard.addEventListener("mousemove", (e) => {
      if (window.innerWidth <= 760) return;
      const r = pressCard.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100;
      const py = ((e.clientY - r.top) / r.height) * 100;
      pressCard.style.setProperty("--mx", `${px.toFixed(1)}%`);
      pressCard.style.setProperty("--my", `${py.toFixed(1)}%`);
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      pressCard.style.transform = `rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
    });
    pressCard.addEventListener("mouseleave", () => {
      pressCard.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  /* Catalog filter + search + jump to calculator */
  const catalogGrid = document.getElementById("catalogGrid");
  const catalogEmpty = document.getElementById("catalogEmpty");
  const catalogSearch = document.getElementById("catalogSearch");
  let activeCat = "all";

  function renderCatalog() {
    if (!catalogGrid) return;
    const q = (catalogSearch ? catalogSearch.value : "").trim().toLowerCase();
    const list = CATALOG.filter((item) => {
      const catOk = activeCat === "all" || item.cat === activeCat;
      const qOk = !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.catLabel.toLowerCase().includes(q);
      return catOk && qOk;
    });

    catalogGrid.innerHTML = list.map((item, idx) => `
      <article class="cat-card" style="--i:${Math.min(idx, 10)}">
        <div>
          <div class="cat-meta">
            <span class="cat-tag">${item.catLabel}</span>
            <span>CMYK / Профиль</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="cat-card-foot">
          <span class="cat-lead">Срок: ${item.lead}</span>
          <button type="button" class="cat-select-btn" data-pick-title="${item.title}" data-pick-cat="${item.cat}">Рассчитать -></button>
        </div>
      </article>
    `).join("");

    if (catalogEmpty) catalogEmpty.hidden = list.length > 0;
  }
  renderCatalog();

  document.querySelectorAll(".cat-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".cat-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeCat = pill.dataset.cat;
      renderCatalog();
    });
  });

  if (catalogSearch) {
    catalogSearch.addEventListener("input", renderCatalog);
  }

  /* Interactive Calculator + Live Job Ticket */
  const catMap = {
    polygraphy: "Полиграфия",
    wide: "Широкоформатная печать",
    souvenirs: "Промо-сувениры",
    clothes: "Печать на одежде"
  };

  const state = {
    cat: "Полиграфия",
    product: "Визитки двухсторонние",
    qty: "200-500 шт.",
    design: "Есть готовый макет",
    channel: "Viber"
  };

  const calcProduct = document.getElementById("calcProduct");
  const calcQty = document.getElementById("calcQty");
  const tCat = document.getElementById("tCat");
  const tProduct = document.getElementById("tProduct");
  const tQty = document.getElementById("tQty");
  const tDesign = document.getElementById("tDesign");
  const tChannel = document.getElementById("tChannel");
  const tLead = document.getElementById("tLead");
  const tDiscount = document.getElementById("tDiscount");
  const jobTicket = document.querySelector(".job-ticket");

  function pingTicket(changedEl) {
    if (jobTicket) {
      jobTicket.classList.remove("ticket-ping");
      void jobTicket.offsetWidth;
      jobTicket.classList.add("ticket-ping");
    }
    if (changedEl) {
      changedEl.classList.add("flash");
      setTimeout(() => changedEl.classList.remove("flash"), 420);
    }
  }

  function syncTicket(changedEl) {
    if (tCat) tCat.textContent = state.cat;
    if (tProduct) tProduct.textContent = state.product || "Не указано";
    if (tQty) tQty.textContent = state.qty;
    if (tDesign) tDesign.textContent = state.design;
    if (tChannel) tChannel.textContent = state.channel;

    let lead = "1-2 рабочих дня";
    if (state.cat === "Широкоформатная печать" || state.design === "Нужен дизайн с нуля") {
      lead = "2-4 рабочих дня";
    } else if (state.qty.startsWith("1000+")) {
      lead = "2-3 рабочих дня";
    }
    if (tLead) tLead.textContent = lead;

    if (tDiscount) {
      tDiscount.textContent = state.qty.startsWith("1000+")
        ? "Для тиража 1000+ шт. действует оптовая скидка, менеджер учтет ее в расчете."
        : "Для корпоративных и крупных тиражей рассчитываем индивидуальную скидку.";
    }
    if (changedEl) pingTicket(changedEl);
  }
  syncTicket();

  const fieldElMap = { cat: tCat, design: tDesign, channel: tChannel };
  function bindChipGroup(containerId, attr, key) {
    const box = document.getElementById(containerId);
    if (!box) return;
    box.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn || !btn.hasAttribute(attr)) return;
      box.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state[key] = btn.getAttribute(attr);
      syncTicket(fieldElMap[key]);
    });
  }
  bindChipGroup("calcCategoryRow", "data-calc-cat", "cat");
  bindChipGroup("calcDesignRow", "data-design", "design");
  bindChipGroup("calcChannelRow", "data-channel", "channel");

  if (calcProduct) {
    calcProduct.addEventListener("input", () => {
      state.product = calcProduct.value.trim();
      syncTicket(tProduct);
    });
  }
  if (calcQty) {
    calcQty.addEventListener("change", () => {
      state.qty = calcQty.value;
      syncTicket(tQty);
    });
  }

  if (catalogGrid) {
    catalogGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-select-btn");
      if (!btn) return;
      const title = btn.dataset.pickTitle;
      const catKey = btn.dataset.pickCat;
      const mappedCat = catMap[catKey] || "Полиграфия";

      state.cat = mappedCat;
      state.product = title;
      if (calcProduct) calcProduct.value = title;

      const catBox = document.getElementById("calcCategoryRow");
      if (catBox) {
        catBox.querySelectorAll("button").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-calc-cat") === mappedCat);
        });
      }
      syncTicket(tProduct);
      document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
      if (calcProduct) setTimeout(() => calcProduct.focus({ preventScroll: true }), 450);
    });
  }

  /* Demo form submit */
  const orderForm = document.getElementById("orderForm");
  const formStatus = document.getElementById("formStatus");
  if (orderForm && formStatus) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("calcName")?.value.trim() || "";
      const contact = document.getElementById("calcContact")?.value.trim() || "";
      if (!name || !contact || !state.product) {
        formStatus.hidden = false;
        formStatus.className = "form-status error";
        formStatus.textContent = "Укажите изделие, ваше имя (или компанию) и телефон/почту для ответа.";
        return;
      }
      formStatus.hidden = false;
      formStatus.className = "form-status";
      formStatus.textContent = `Черновик заявки сформирован для «${name}»: ${state.product} (${state.qty}), ответ в ${state.channel} на ${contact}. После запуска сайта заявка сразу уйдет менеджеру.`;
    });
  }

  /* CMYK scroll progress bar */
  const scrollCmyk = document.getElementById("scrollCmyk");
  if (scrollCmyk) {
    let ticking = false;
    const updateBar = () => {
      ticking = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      scrollCmyk.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateBar);
      }
    }, { passive: true });
    updateBar();
  }

  /* Count-up numbers on enter */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const countEls = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    if (reduceMotion || isNaN(target)) return;
    const dur = 900;
    let start = null;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min(1, (ts - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (eased * target).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window && countEls.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          animateCount(en.target);
          cio.unobserve(en.target);
        }
      });
    }, { threshold: 0.5 });
    countEls.forEach((el) => cio.observe(el));
  }

  /* Scroll reveal with failsafe */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    reveals.forEach((el) => io.observe(el));
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.98) el.classList.add("in");
      });
    });
    setTimeout(() => reveals.forEach((el) => el.classList.add("in")), 2200);
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
