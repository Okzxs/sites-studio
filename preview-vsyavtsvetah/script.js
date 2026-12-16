(function () {
  "use strict";

  const BOUQUETS = [
    {
      id: "utro",
      cat: "author",
      title: "Кремовое утро",
      desc: "Воздушный сезонный сбор с кустовой розой, диантусом и нежной зеленью.",
      palette: "Светлая кремовая",
      format: "Букет в упаковке",
      bg: "#F5EEE6",
      colors: ["#FAF3EB", "#E6C7B5", "#8FA18C"],
      prices: { S: 75, M: 105, L: 145 }
    },
    {
      id: "pion",
      cat: "mono",
      title: "Моно из роз",
      desc: "Свежая охапка роз одного оттенка в спокойной матовой упаковке.",
      palette: "Моно-классика",
      format: "Букет в упаковке",
      bg: "#F6EAE6",
      colors: ["#D99B8C", "#B86B5D", "#4F6657"],
      prices: { S: 80, M: 115, L: 165 }
    },
    {
      id: "box-pastel",
      cat: "box",
      title: "Пастельная коробочка",
      desc: "Композиция в шляпной коробке на флористической губке, не требует вазы.",
      palette: "Нежная пастель",
      format: "Композиция в коробочке",
      bg: "#F3ECF1",
      colors: ["#F1DCE3", "#D8B9C3", "#8B9E8E"],
      prices: { S: 85, M: 120, L: 160 }
    },
    {
      id: "season",
      cat: "author",
      title: "Сезонный акцент",
      desc: "Выразительный авторский букет с фактурной зеленью и контрастными оттенками.",
      palette: "Яркий сезонный",
      format: "Букет в упаковке",
      bg: "#F4ECE4",
      colors: ["#C76D51", "#E0A96D", "#2E473B"],
      prices: { S: 90, M: 125, L: 170 }
    },
    {
      id: "cup",
      cat: "mini",
      title: "Стаканчик-комплимент",
      desc: "Компактный знак внимания для коллеги, подруги или теплой встречи без повода.",
      palette: "Нежная пастель",
      format: "Стаканчик-комплимент",
      bg: "#F2EFE9",
      colors: ["#F4E3D7", "#D9A796", "#7D9180"],
      prices: { S: 45, M: 60, L: 75 }
    },
    {
      id: "box-bright",
      cat: "box",
      title: "Коробочка с эвкалиптом",
      desc: "Стойкая композиция с ароматом эвкалипта, идеально для доставки на работу или домой.",
      palette: "Светлая кремовая",
      format: "Композиция в коробочке",
      bg: "#EDF1EC",
      colors: ["#F8F4EE", "#9AB09F", "#385244"],
      prices: { S: 90, M: 130, L: 175 }
    }
  ];

  const cardSize = {};
  BOUQUETS.forEach((b) => { cardSize[b.id] = "M"; });
  let activeCat = "all";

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

  /* Builder State */
  const state = {
    title: "Индивидуальный букет",
    occasion: "День рождения",
    palette: "Нежная пастель",
    format: "Букет в упаковке",
    budget: 95
  };

  const budgetRange = document.getElementById("budgetRange");
  const budgetVal = document.getElementById("budgetVal");
  const orderBudget = document.getElementById("orderBudget");
  const sumTitle = document.getElementById("sumTitle");
  const sumOccasion = document.getElementById("sumOccasion");
  const sumPalette = document.getElementById("sumPalette");
  const sumFormat = document.getElementById("sumFormat");

  function syncOrder() {
    if (budgetRange) budgetRange.value = String(state.budget);
    if (budgetVal) budgetVal.textContent = `${state.budget} BYN`;
    if (orderBudget) orderBudget.textContent = `${state.budget} BYN`;
    if (sumTitle) sumTitle.textContent = state.title;
    if (sumOccasion) sumOccasion.textContent = state.occasion;
    if (sumPalette) sumPalette.textContent = state.palette;
    if (sumFormat) sumFormat.textContent = state.format;
  }

  function setChip(group, value) {
    const box = document.querySelector(`.chip-grid[data-group="${group}"]`);
    if (!box) return;
    box.querySelectorAll(".b-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.val === value);
    });
  }

  document.querySelectorAll(".chip-grid").forEach((box) => {
    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".b-chip");
      if (!btn) return;
      const group = box.dataset.group;
      state[group] = btn.dataset.val;
      if (group === "format" || group === "palette") state.title = "Индивидуальный букет";
      setChip(group, btn.dataset.val);
      syncOrder();
    });
  });

  budgetRange?.addEventListener("input", () => {
    state.budget = Number(budgetRange.value || 95);
    syncOrder();
  });

  /* Bouquet Showcase */
  const bouquetGrid = document.getElementById("bouquetGrid");
  function renderCatalog() {
    if (!bouquetGrid) return;
    const list = activeCat === "all" ? BOUQUETS : BOUQUETS.filter((b) => b.cat === activeCat);
    bouquetGrid.innerHTML = list.map((b) => {
      const sz = cardSize[b.id] || "M";
      return `
        <article class="b-card" data-id="${b.id}">
          <div class="b-swatch" style="background:${b.bg}">
            <div class="swatch-dots" aria-hidden="true">
              ${b.colors.map((c) => `<i style="background:${c}"></i>`).join("")}
            </div>
            <span class="swatch-note">Место для вашего фото букета · ${b.palette}</span>
          </div>
          <div class="b-body">
            <div class="b-top">
              <h3>${b.title}</h3>
              <strong class="b-price">${b.prices[sz]} BYN</strong>
            </div>
            <p class="b-desc">${b.desc}</p>
            <div class="b-foot">
              <div class="size-row" aria-label="Размер букета">
                ${["S", "M", "L"].map((k) => `<button type="button" class="sz-btn ${sz === k ? "active" : ""}" data-sz="${k}">${k}</button>`).join("")}
              </div>
              <button type="button" class="pick-btn" data-pick="${b.id}">Выбрать</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }
  renderCatalog();

  document.querySelectorAll("#catFilters .f-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#catFilters .f-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat || "all";
      renderCatalog();
    });
  });

  bouquetGrid?.addEventListener("click", (e) => {
    const card = e.target.closest(".b-card");
    if (!card) return;
    const b = BOUQUETS.find((x) => x.id === card.dataset.id);
    if (!b) return;

    const szBtn = e.target.closest(".sz-btn");
    if (szBtn) {
      cardSize[b.id] = szBtn.dataset.sz;
      renderCatalog();
      return;
    }

    if (e.target.closest(".pick-btn")) {
      const sz = cardSize[b.id] || "M";
      state.title = `${b.title} (${sz})`;
      state.palette = b.palette;
      state.format = b.format;
      state.budget = b.prices[sz];
      setChip("palette", b.palette);
      setChip("format", b.format);
      syncOrder();
      document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" });
    }
  });

  syncOrder();

  /* Demo Form */
  const flowerForm = document.getElementById("flowerForm");
  const clientName = document.getElementById("clientName");
  const clientPhone = document.getElementById("clientPhone");
  const flowerMsg = document.getElementById("flowerMsg");
  flowerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (clientName?.value || "").trim();
    const phone = (clientPhone?.value || "").trim();
    if (!flowerMsg) return;
    if (!name || phone.length < 7) {
      flowerMsg.className = "form-msg err";
      flowerMsg.textContent = "Укажите имя и телефон для связи.";
      return;
    }
    flowerMsg.className = "form-msg ok";
    flowerMsg.textContent = `Заявка принята (демо): ${state.title}, бюджет ${state.budget} BYN. После запуска сразу уйдет флористу в Viber/Telegram.`;
    flowerForm.reset();
  });
})();
