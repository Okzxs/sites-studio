(function () {
  "use strict";

  const WORKS = {
    rough: [
      { idx: "01.1", title: "Демонтажные работы", desc: "Снятие старых покрытий, разбор перегородок и подготовка основания." },
      { idx: "01.2", title: "Кладка и перегородки", desc: "Возведение стен из блоков, кирпича или гипсокартона со звукоизоляцией." },
      { idx: "01.3", title: "Штукатурка по маякам", desc: "Выравнивание стен и углов под 90 градусов для точной установки мебели." },
      { idx: "01.4", title: "Стяжка и выравнивание пола", desc: "Подготовка ровного основания под ламинат, плитку или кварцвинил." }
    ],
    eng: [
      { idx: "02.1", title: "Электромонтажные работы", desc: "Разводка кабеля, сборка щита, перенос розеток, проходные выключатели." },
      { idx: "02.2", title: "Сантехнические работы", desc: "Разводка труб, установка инсталляции, коллекторов, ванны и душевой." },
      { idx: "02.3", title: "Кондиционирование", desc: "Штробление трасс на черновом этапе и аккуратный монтаж сплит-систем." },
      { idx: "02.4", title: "Окна и откосы", desc: "Установка окон ПВХ, утепление и отделка откосов, остекление балконов." }
    ],
    finish: [
      { idx: "03.1", title: "Малярные работы", desc: "Шпатлевка, покраска стен, декоративная штукатурка и поклейка обоев." },
      { idx: "03.2", title: "Плиточные работы", desc: "Укладка керамики и керамогранита в санузле, на фартуке и в прихожей." },
      { idx: "03.3", title: "Напольные покрытия", desc: "Укладка ламината, паркетной доски, кварцвинила и монтаж плинтусов." },
      { idx: "03.4", title: "Потолки и двери", desc: "Устройство гипсокартонных и натяжных потолков, установка межкомнатных дверей." }
    ],
    supply: [
      { idx: "04.1", title: "Заказ и доставка материалов", desc: "Помогаем с подбором, доставкой и подъемом черновых и чистовых материалов." },
      { idx: "04.2", title: "Изготовление мебели", desc: "Замер, изготовление и установка корпусной мебели точно под готовые стены." },
      { idx: "04.3", title: "Уборка и вывоз мусора", desc: "Вывозим строительный мусор и оставляем объект чистым к заезду." },
      { idx: "04.4", title: "Фото- и видеоотчеты", desc: "Регулярно показываем прогресс в Viber или Telegram на каждом этапе." }
    ]
  };

  /* Mobile Drawer */
  const navToggle = document.getElementById("navToggle");
  const mobDrawer = document.getElementById("mobDrawer");
  if (navToggle && mobDrawer) {
    const setOpen = (open) => {
      mobDrawer.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      mobDrawer.setAttribute("aria-hidden", String(!open));
    };
    navToggle.addEventListener("click", () => setOpen(!mobDrawer.classList.contains("open")));
    mobDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  /* Scroll Progress */
  const progressBar = document.getElementById("progressBar");
  if (progressBar) {
    let ticking = false;
    const sync = () => {
      ticking = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4)})`;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(sync); }
    }, { passive: true });
    sync();
  }

  /* Live Calculator & Blueprint Sync */
  const state = {
    tier: "capital",
    rate: 450,
    area: 54,
    rooms: "2 комнаты",
    mult: 1,
    fund: "Новостройка"
  };

  const areaRange = document.getElementById("areaRange");
  const areaVal = document.getElementById("areaVal");
  const bpAreaLabel = document.getElementById("bpAreaLabel");
  const bpRoomsTxt = document.getElementById("bpRoomsTxt");
  const calcPrice = document.getElementById("calcPrice");
  const calcTerm = document.getElementById("calcTerm");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let calcReady = false;

  function fmtBYN(n) {
    return `${Math.round(n).toLocaleString("ru-RU").replace(/\u00A0/g, " ")} BYN`;
  }

  function recalc() {
    const raw = state.area * state.rate * state.mult;
    const rounded = Math.round(raw / 100) * 100;

    if (areaVal) areaVal.textContent = `${state.area} м²`;
    if (bpAreaLabel) bpAreaLabel.textContent = `${state.area} м² · ${state.rooms}`;
    if (bpRoomsTxt) bpRoomsTxt.textContent = state.rooms;

    if (calcPrice) {
      calcPrice.textContent = `от ${fmtBYN(rounded)}`;
      if (calcReady && !prefersReduced) {
        calcPrice.classList.remove("pop");
        void calcPrice.offsetWidth;
        calcPrice.classList.add("pop");
      }
    }

    let weeks = "3-4 недели";
    if (state.tier === "capital") {
      weeks = state.area > 75 ? "7-10 недель" : "5-7 недель";
    } else if (state.tier === "design") {
      weeks = state.area > 75 ? "10-14 недель" : "8-10 недель";
    } else if (state.area > 80) {
      weeks = "4-5 недель";
    }
    if (calcTerm) calcTerm.textContent = weeks;
  }

  function activateTier(tierKey) {
    const btn = document.querySelector(`#tierSwitch [data-tier="${tierKey}"]`);
    if (!btn) return;
    document.querySelectorAll("#tierSwitch .seg-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.tier = tierKey;
    state.rate = Number(btn.dataset.rate || 450);
    recalc();
  }

  document.querySelectorAll("#tierSwitch .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => activateTier(btn.dataset.tier));
  });

  document.querySelectorAll("[data-load-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTier(btn.dataset.loadTier);
      document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll("#roomsSwitch .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#roomsSwitch .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.rooms = btn.dataset.rooms || "2 комнаты";
      recalc();
    });
  });

  document.querySelectorAll("#fundSwitch .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#fundSwitch .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.mult = Number(btn.dataset.mult || 1);
      state.fund = btn.dataset.fund || "Новостройка";
      recalc();
    });
  });

  areaRange?.addEventListener("input", () => {
    state.area = Number(areaRange.value || 54);
    recalc();
  });

  recalc();
  calcReady = true;

  /* Demo Hero Form */
  const heroLeadForm = document.getElementById("heroLeadForm");
  const heroPhone = document.getElementById("heroPhone");
  const heroLeadMsg = document.getElementById("heroLeadMsg");
  heroLeadForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = (heroPhone?.value || "").trim();
    if (!heroLeadMsg) return;
    if (phone.length < 7) {
      heroLeadMsg.className = "form-note err";
      heroLeadMsg.textContent = "Укажите номер телефона для связи.";
      return;
    }
    heroLeadMsg.className = "form-note ok";
    heroLeadMsg.textContent = `Заявка принята (демо): ${state.area} м², ${state.rooms} (${state.fund}), ${calcPrice?.textContent}. После запуска уйдет в Viber/Telegram и на remont2452@gmail.com.`;
    heroLeadForm.reset();
  });

  /* Works Scope Tabs */
  const worksGrid = document.getElementById("worksGrid");
  function renderWorks(stageKey) {
    if (!worksGrid) return;
    const list = WORKS[stageKey] || WORKS.rough;
    worksGrid.innerHTML = list.map((item, idx) => `
      <article class="work-item" style="--i:${idx}">
        <span>${item.idx}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `).join("");
  }
  renderWorks("rough");

  document.querySelectorAll("#workTabs .w-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("#workTabs .w-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderWorks(tab.dataset.stage);
    });
  });

  /* Failsafe Scroll Reveal */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.96) el.classList.add("in");
      });
    });
    setTimeout(() => reveals.forEach((el) => el.classList.add("in")), 2100);
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
