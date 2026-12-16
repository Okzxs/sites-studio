(function () {
  "use strict";

  const SERVICES = [
    { id: "bottom", cat: "wash", title: "Мойка днища на подъемнике", desc: "Удаление грязи и реагентов с арок, подвески и силовых элементов", base: 90, hours: 2 },
    { id: "chem", cat: "wash", title: "Комплексная химчистка салона", desc: "Сиденья, потолок, ковролин, пластик и багажный отсек", base: 320, hours: 8 },
    { id: "engine", cat: "wash", title: "Детейлинг-мойка и подкапотка", desc: "Трехфазная бережная мойка кузова и очистка моторного отсека", base: 95, hours: 2 },
    { id: "polish", cat: "body", title: "Восстановительная полировка кузова", desc: "Удаление паутинки, потертостей и возврат глубины цвета (от 60 BYN/эл.)", base: 340, hours: 8 },
    { id: "lights", cat: "body", title: "Полировка и бронирование фар", desc: "Возврат прозрачности оптики и защита полиуретановой пленкой", base: 100, hours: 2 },
    { id: "ppf", cat: "body", title: "Оклейка зон риска пленкой PPF", desc: "Бампер, капот, фары, стойки, зоны под ручками и пороги", base: 360, hours: 8 },
    { id: "ceramic", cat: "body", title: "Нанесение керамики и антидождя", desc: "Гидрофобный защитный слой от реагентов и ультрафиолета", base: 280, hours: 6 },
    { id: "tint", cat: "extra", title: "Тонировка стекол и антихром", desc: "Аккуратная оклейка молдингов, решеток и тонировка полусферы", base: 160, hours: 4 },
    { id: "pdr", cat: "extra", title: "Шумоизоляция или удаление вмятин PDR", desc: "Устранение вмятин без покраски либо вибро- и шумоизоляция дверей", base: 120, hours: 4 }
  ];

  const picked = new Set(["lights", "chem"]);
  let carMult = 1;
  let carLabel = "Седан / Хэтчбек";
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

  const servicesList = document.getElementById("servicesList");
  const sheetItems = document.getElementById("sheetItems");
  const sheetClass = document.getElementById("sheetClass");
  const sheetPrice = document.getElementById("sheetPrice");
  const sheetTime = document.getElementById("sheetTime");

  function calcPrice(base) {
    return Math.round((base * carMult) / 5) * 5;
  }

  function fmtBYN(n) {
    return `${n.toLocaleString("ru-RU").replace(/\u00A0/g, " ")} BYN`;
  }

  function renderServices() {
    if (!servicesList) return;
    const list = activeCat === "all" ? SERVICES : SERVICES.filter((s) => s.cat === activeCat);
    servicesList.innerHTML = list.map((s) => {
      const isPicked = picked.has(s.id);
      return `
        <button type="button" class="srv-row ${isPicked ? "picked" : ""}" data-id="${s.id}" aria-pressed="${isPicked}">
          <span class="srv-check" aria-hidden="true"></span>
          <span class="srv-meta">
            <strong>${s.title}</strong>
            <span>${s.desc}</span>
          </span>
          <span class="srv-price">от ${fmtBYN(calcPrice(s.base))}</span>
        </button>
      `;
    }).join("");
  }

  function renderSheet() {
    if (!sheetItems) return;
    if (sheetClass) sheetClass.textContent = carLabel;

    const chosen = SERVICES.filter((s) => picked.has(s.id));
    if (!chosen.length) {
      sheetItems.innerHTML = `<li class="sheet-empty">Выберите одну или несколько услуг слева, чтобы увидеть ориентир.</li>`;
      if (sheetPrice) sheetPrice.textContent = "0 BYN";
      if (sheetTime) sheetTime.textContent = "По выбранным работам";
      return;
    }

    let total = 0;
    let hours = 0;
    sheetItems.innerHTML = chosen.map((s) => {
      const p = calcPrice(s.base);
      total += p;
      hours += s.hours;
      return `<li><span>${s.title}</span><strong>от ${fmtBYN(p)}</strong></li>`;
    }).join("");

    if (sheetPrice) sheetPrice.textContent = `от ${fmtBYN(total)}`;
    if (sheetTime) {
      if (hours <= 4) sheetTime.textContent = "2-4 часа";
      else if (hours <= 10) sheetTime.textContent = "1 рабочий день";
      else if (hours <= 18) sheetTime.textContent = "1-2 рабочих дня";
      else sheetTime.textContent = "2-3 рабочих дня";
    }
  }

  function refreshAll() {
    renderServices();
    renderSheet();
  }

  servicesList?.addEventListener("click", (e) => {
    const row = e.target.closest(".srv-row");
    if (!row) return;
    const id = row.dataset.id;
    if (picked.has(id)) picked.delete(id);
    else picked.add(id);
    refreshAll();
  });

  document.querySelectorAll("#classSwitch .cls-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#classSwitch .cls-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      carMult = Number(btn.dataset.mult || 1);
      carLabel = btn.dataset.label || "Седан / Хэтчбек";
      refreshAll();
    });
  });

  document.querySelectorAll("#catSwitch .cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#catSwitch .cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat || "all";
      renderServices();
    });
  });

  document.getElementById("clearOrder")?.addEventListener("click", () => {
    picked.clear();
    refreshAll();
  });

  refreshAll();

  /* Demo Booking Form */
  const bookForm = document.getElementById("bookForm");
  const clientPhone = document.getElementById("clientPhone");
  const carModel = document.getElementById("carModel");
  const bookMsg = document.getElementById("bookMsg");
  bookForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = (clientPhone?.value || "").trim();
    if (!bookMsg) return;
    if (phone.length < 7) {
      bookMsg.className = "form-msg err";
      bookMsg.textContent = "Укажите номер телефона для связи.";
      return;
    }
    const car = (carModel?.value || "").trim() || carLabel;
    bookMsg.className = "form-msg ok";
    bookMsg.textContent = `Заявка принята (демо): ${car}, ${picked.size} усл., ${sheetPrice?.textContent}. После запуска сразу уйдет в Telegram или Viber студии.`;
    bookForm.reset();
  });
})();
