(function () {
  "use strict";

  const SMETAS = [
    {
      cat: "floating",
      room: "Спальня · 14,8 м²",
      title: "Белый парящий потолок",
      price: "585 BYN",
      typeKey: "floating",
      area: 15,
      lights: 1,
      pipes: 0,
      items: [
        "Белое полотно 14,82 м²",
        "Парящий профиль 16,92 м",
        "Светодиодная лента 10 м и трансформатор",
        "Каркас под светильник"
      ]
    },
    {
      cat: "shadow",
      room: "Комната · 11,2 м²",
      title: "Белый теневой потолок",
      price: "384 BYN",
      typeKey: "shadow",
      area: 11,
      lights: 1,
      pipes: 1,
      items: [
        "Белое полотно 11,22 м²",
        "Монтажный теневой профиль 18,72 м",
        "Каркас под люстру",
        "Обвод 1 трубы отопления"
      ]
    },
    {
      cat: "lines",
      room: "Кухня · 10,6 м²",
      title: "Потолок со световыми линиями",
      price: "516 BYN",
      typeKey: "lines",
      area: 11,
      lights: 1,
      pipes: 1,
      items: [
        "Белое полотно 10,64 м² и профиль 13,05 м",
        "Световая парящая линия 5 м.п.",
        "Светодиодная лента 5 м и трансформатор",
        "Вставка по периметру, обвод трубы, каркас"
      ]
    },
    {
      cat: "track",
      room: "Гостиная · 17,0 м²",
      title: "Потолок с трековым освещением",
      price: "314 BYN",
      typeKey: "track",
      area: 17,
      lights: 2,
      pipes: 1,
      items: [
        "Белое полотно 16,95 м²",
        "Монтажный профиль и вставка 16,92 м",
        "Монтаж двух треков по 2 м.п.",
        "Обвод 1 трубы отопления"
      ]
    },
    {
      cat: "track",
      room: "Кухня / прихожая · 7,8 м²",
      title: "Компактный потолок с треком",
      price: "204 BYN",
      typeKey: "track",
      area: 8,
      lights: 2,
      pipes: 2,
      items: [
        "Белое полотно 7,84 м²",
        "Профиль и декоративная вставка 11,2 м",
        "Монтаж трека 2 м.п. и каркас под люстру",
        "Обвод 2 труб"
      ]
    },
    {
      cat: "shadow",
      room: "Гостиная · 23,0 м²",
      title: "Теневой потолок со световыми линиями",
      price: "от 740 BYN",
      typeKey: "lines",
      area: 23,
      lights: 4,
      pipes: 1,
      items: [
        "Белое матовое полотно 23,0 м²",
        "Теневой профиль по периметру",
        "Световые линии с диммируемым блоком",
        "Закладная под скрытый карниз"
      ]
    }
  ];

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

  /* Calculator State */
  const calc = {
    type: "shadow",
    name: "Теневой профиль",
    rate: 34,
    area: 15,
    lights: 4,
    pipes: 1
  };

  const areaSlider = document.getElementById("areaSlider");
  const areaOut = document.getElementById("areaOut");
  const lightsOut = document.getElementById("lightsOut");
  const pipesOut = document.getElementById("pipesOut");
  const priceTotal = document.getElementById("priceTotal");
  const priceInstallment = document.getElementById("priceInstallment");
  const sumType = document.getElementById("sumType");
  const sumArea = document.getElementById("sumArea");
  const sumExtras = document.getElementById("sumExtras");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ready = false;

  function fmt(n) {
    return `${Math.round(n).toLocaleString("ru-RU").replace(/\u00A0/g, " ")} BYN`;
  }

  function plural(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
    return `${n} ${many}`;
  }

  function updateCalc() {
    const total = Math.max(180, Math.round(calc.area * calc.rate + calc.lights * 12 + calc.pipes * 10));
    const perMonth = Math.round(total / 3);

    if (areaSlider) areaSlider.value = String(calc.area);
    if (areaOut) areaOut.textContent = `${calc.area} м²`;
    if (lightsOut) lightsOut.textContent = String(calc.lights);
    if (pipesOut) pipesOut.textContent = String(calc.pipes);
    if (sumType) sumType.textContent = calc.name;
    if (sumArea) sumArea.textContent = `${calc.area} м²`;
    if (sumExtras) sumExtras.textContent = `${plural(calc.lights, "точка", "точки", "точек")} · ${plural(calc.pipes, "труба", "трубы", "труб")}`;
    if (priceInstallment) priceInstallment.textContent = `В рассрочку 0% на 3 мес.: ${fmt(perMonth)} / мес.`;

    if (priceTotal) {
      priceTotal.textContent = fmt(total);
      if (ready && !reduceMotion) {
        priceTotal.classList.remove("fade");
        void priceTotal.offsetWidth;
        priceTotal.classList.add("fade");
      }
    }
  }

  function setType(typeKey) {
    const btn = document.querySelector(`#typeSwitch [data-type="${typeKey}"]`);
    if (!btn) return;
    document.querySelectorAll("#typeSwitch .t-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    calc.type = typeKey;
    calc.rate = Number(btn.dataset.rate || 34);
    calc.name = btn.dataset.name || btn.textContent.trim();
    updateCalc();
  }

  document.querySelectorAll("#typeSwitch .t-btn").forEach((btn) => {
    btn.addEventListener("click", () => setType(btn.dataset.type));
  });

  areaSlider?.addEventListener("input", () => {
    calc.area = Number(areaSlider.value || 15);
    updateCalc();
  });

  document.querySelectorAll(".st-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.step;
      const delta = Number(btn.dataset.delta || 0);
      if (key === "lights") calc.lights = Math.min(24, Math.max(0, calc.lights + delta));
      if (key === "pipes") calc.pipes = Math.min(8, Math.max(0, calc.pipes + delta));
      updateCalc();
    });
  });

  /* Real Smeta Gallery + Filter + Load into Calculator */
  const smetaGrid = document.getElementById("smetaGrid");
  function renderSmetas(filter) {
    if (!smetaGrid) return;
    const list = filter === "all" ? SMETAS : SMETAS.filter((s) => s.cat === filter);
    smetaGrid.innerHTML = list.map((s) => `
      <article class="smeta-card">
        <div class="smeta-top">
          <span class="smeta-room">${s.room}</span>
          <strong class="smeta-price">${s.price}</strong>
        </div>
        <h3>${s.title}</h3>
        <ul class="smeta-list">
          ${s.items.map((it) => `<li>${it}</li>`).join("")}
        </ul>
        <button type="button" class="smeta-pick" data-pick="${SMETAS.indexOf(s)}">Загрузить в калькулятор</button>
      </article>
    `).join("");
  }
  renderSmetas("all");

  document.querySelectorAll("#smetaFilters .f-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#smetaFilters .f-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSmetas(btn.dataset.filter);
    });
  });

  smetaGrid?.addEventListener("click", (e) => {
    const btn = e.target.closest(".smeta-pick");
    if (!btn) return;
    const item = SMETAS[Number(btn.dataset.pick)];
    if (!item) return;
    calc.area = item.area;
    calc.lights = item.lights;
    calc.pipes = item.pipes;
    setType(item.typeKey);
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  });

  updateCalc();
  ready = true;

  /* Demo Measurement Form */
  const measureForm = document.getElementById("measureForm");
  const leadPhone = document.getElementById("leadPhone");
  const measureMsg = document.getElementById("measureMsg");
  measureForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = (leadPhone?.value || "").trim();
    if (!measureMsg) return;
    if (phone.length < 7) {
      measureMsg.className = "form-msg err";
      measureMsg.textContent = "Укажите номер телефона для связи.";
      return;
    }
    measureMsg.className = "form-msg ok";
    measureMsg.textContent = `Заявка принята (демо): ${calc.name}, ${calc.area} м², ориентир ${priceTotal?.textContent}. После запуска уйдет в Viber/Telegram и на 6990505@gmail.com.`;
    measureForm.reset();
  });
})();
