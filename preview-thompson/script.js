(function () {
  "use strict";

  const SERVICES = [
    { id: "cut", title: "Мужская стрижка", desc: "Подбор формы, мытье головы, стрижка ножницами и машинкой, укладка.", dur: "45 мин", price: 35, label: "от 35 BYN" },
    { id: "combo", title: "Стрижка + борода", desc: "Полный комплекс: стрижка головы, моделирование бороды и усов, контур.", dur: "75 мин", price: 55, label: "55 BYN" },
    { id: "beard", title: "Стрижка бороды и усов", desc: "Придание четкой формы, окантовка и уходовые средства.", dur: "30 мин", price: 27, label: "27 BYN" },
    { id: "machine", title: "Стрижка машинкой", desc: "Аккуратная короткая стрижка с плавными переходами и мытьем головы.", dur: "30 мин", price: 35, label: "35 BYN" },
    { id: "kid", title: "Детская стрижка", desc: "Стрижка для мальчиков с учетом структуры волос и спокойной атмосферой.", dur: "40 мин", price: 30, label: "30 BYN" },
    { id: "duo", title: "Отец и сын", desc: "Совместный визит для двух стрижек по выгодной стоимости комплекса.", dur: "80 мин", price: 60, label: "60 BYN" }
  ];

  const state = {
    serviceId: "combo",
    day: "Сегодня",
    time: "16:30"
  };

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

  const priceLedger = document.getElementById("priceLedger");
  const serviceSwitch = document.getElementById("serviceSwitch");
  const tPrice = document.getElementById("tPrice");
  const tService = document.getElementById("tService");
  const tDur = document.getElementById("tDur");
  const tWhen = document.getElementById("tWhen");

  function syncUI() {
    const s = SERVICES.find((x) => x.id === state.serviceId) || SERVICES[1];
    if (tPrice) tPrice.textContent = s.label;
    if (tService) tService.textContent = s.title;
    if (tDur) tDur.textContent = s.dur;
    if (tWhen) tWhen.textContent = `${state.day}, ${state.time}`;

    document.querySelectorAll("#priceLedger .ledger-row").forEach((r) => {
      r.classList.toggle("active", r.dataset.id === state.serviceId);
    });
    document.querySelectorAll("#serviceSwitch .p-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.id === state.serviceId);
    });
    document.querySelectorAll("#daySwitch .p-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.day === state.day);
    });
    document.querySelectorAll("#timeSwitch .p-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.time === state.time);
    });
    document.querySelectorAll("#heroSlots .slot-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.slot === state.time);
    });
  }

  if (priceLedger) {
    priceLedger.innerHTML = SERVICES.map((s) => `
      <button type="button" class="ledger-row" data-id="${s.id}">
        <span class="ledger-main">
          <strong>${s.title}</strong>
          <span>${s.desc}</span>
        </span>
        <span class="ledger-dur">${s.dur}</span>
        <span class="ledger-price">${s.label}</span>
      </button>
    `).join("");

    priceLedger.addEventListener("click", (e) => {
      const row = e.target.closest(".ledger-row");
      if (!row) return;
      state.serviceId = row.dataset.id;
      syncUI();
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (serviceSwitch) {
    serviceSwitch.innerHTML = SERVICES.map((s) => `
      <button type="button" class="p-btn" data-id="${s.id}">${s.title}</button>
    `).join("");
    serviceSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest(".p-btn");
      if (!btn) return;
      state.serviceId = btn.dataset.id;
      syncUI();
    });
  }

  document.getElementById("daySwitch")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".p-btn");
    if (!btn) return;
    state.day = btn.dataset.day;
    syncUI();
  });

  document.getElementById("timeSwitch")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".p-btn");
    if (!btn) return;
    state.time = btn.dataset.time;
    syncUI();
  });

  document.getElementById("heroSlots")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".slot-btn");
    if (!btn) return;
    state.day = "Сегодня";
    state.time = btn.dataset.slot;
    syncUI();
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  });

  syncUI();

  /* Demo Form */
  const bookForm = document.getElementById("bookForm");
  const clientName = document.getElementById("clientName");
  const clientPhone = document.getElementById("clientPhone");
  const bookMsg = document.getElementById("bookMsg");
  bookForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (clientName?.value || "").trim();
    const phone = (clientPhone?.value || "").trim();
    if (!bookMsg) return;
    if (!name || phone.length < 7) {
      bookMsg.className = "form-msg err";
      bookMsg.textContent = "Укажите имя и телефон для записи.";
      return;
    }
    const s = SERVICES.find((x) => x.id === state.serviceId) || SERVICES[1];
    bookMsg.className = "form-msg ok";
    bookMsg.textContent = `Запись принята (демо): ${name}, ${s.title} (${s.label}), ${state.day} в ${state.time}.`;
    bookForm.reset();
  });
})();
