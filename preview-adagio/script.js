// shortcut: демо-бронь без бэкенда; при запуске подключить отправку в Telegram/Viber администратора
const BOOK_ENDPOINT = "";

const liveStatus = document.querySelector("#live-status");
if (liveStatus) {
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const openAt = day === 0 || day === 6 ? 12 * 60 : 11 * 60;
  const closeAt = day === 5 || day === 6 ? 25 * 60 : 23 * 60;
  const closeLabel = day === 5 || day === 6 ? "01:00" : "23:00";
  const isOpen = mins >= openAt && mins < closeAt;
  liveStatus.textContent = isOpen ? `Открыто · до ${closeLabel}` : `Откроемся с ${day === 0 || day === 6 ? "12:00" : "11:00"}`;
}

const RHYTHMS = {
  lunch: {
    badge: "Будние дни · быстрая подача",
    title: "Деловой обед без суеты в двух минутах от набережной",
    text: "Отдельное обеденное меню с горячими супами, салатами и сытными вторыми блюдами. Удобно зайти в перерыв на 35–40 минут и спокойно переговорить с коллегами.",
    tags: ["Суп дня", "Салаты", "Горячее", "Авторский чай"],
    cueNum: "Фото 01",
    cueTitle: "Здесь разместим ваше фото обеденной подачи или дневного зала",
  },
  dinner: {
    badge: "Ежедневно · основная кухня",
    title: "Неспешный ужин: европейские хиты и тёплые суши",
    text: "Тартар из говядины, паста, мясные блюда и популярные запечённые роллы. К ужину — винная карта, авторские коктейли и стеклянный чайник с ягодным сбором.",
    tags: ["Тартар из говядины", "Паста", "Запечённые роллы", "Вино и бар"],
    cueNum: "Фото 02",
    cueTitle: "Здесь может быть фотография ваших фирменных блюд и сервировки",
  },
  live: {
    badge: "Пятница и суббота · до 01:00",
    title: "Живая музыка, сцена и караоке в малом зале",
    text: "Вечером в основном зале звучит живой вокал, а в отдельном малом зале компании собираются на дни рождения и караоке. На выходные столики лучше бронировать заранее.",
    tags: ["Живой вокал с 20:00", "Сцена и танцпол", "Караоке-зал", "Коктейли"],
    cueNum: "Фото 03",
    cueTitle: "Здесь покажем вечернюю атмосферу зала и выступления на сцене",
  },
};

const rBadge = document.querySelector("#r-badge");
const rTitle = document.querySelector("#r-title");
const rText = document.querySelector("#r-text");
const rTags = document.querySelector("#r-tags");
const rCueNum = document.querySelector("#r-cue-num");
const rCueTitle = document.querySelector("#r-cue-title");
const rhythmButtons = Array.from(document.querySelectorAll(".rhythm-step"));

rhythmButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.rhythm;
    const item = RHYTHMS[key];
    if (!item) return;
    rhythmButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    if (rBadge) rBadge.textContent = item.badge;
    if (rTitle) rTitle.textContent = item.title;
    if (rText) rText.textContent = item.text;
    if (rCueNum) rCueNum.textContent = item.cueNum;
    if (rCueTitle) rCueTitle.textContent = item.cueTitle;
    if (rTags) {
      rTags.innerHTML = "";
      item.tags.forEach((t) => {
        const span = document.createElement("span");
        span.textContent = t;
        rTags.appendChild(span);
      });
    }
  });
});

const ZONES = {
  main: {
    cap: "до 65 гостей · сцена и танцпол",
    title: "Основной зал",
    desc: "Просторный зонированный зал для вечерних ужинов, свадеб, юбилеев и корпоративов. По пятницам и субботам с 20:00 здесь проходит живая музыкальная программа.",
    bullets: [
      "Сцена и качественный звук для живого вокала",
      "Комфортная банкетная рассадка до 65 персон",
      "Индивидуальное согласование меню с администратором",
    ],
    preset: "Основной зал (до 65 гостей)",
  },
  karaoke: {
    cap: "18–25 гостей · закрытая компания",
    title: "Малый зал с караоке",
    desc: "Уединённое пространство для дня рождения, девичника или дружеской встречи. Можно петь в караоке и отмечать в своём кругу, не мешая остальным гостям.",
    bullets: [
      "Отдельный зал с караоке-системой",
      "Полная приватность на время праздника",
      "Выделенный официант и банкетная подача",
    ],
    preset: "Малый зал с караоке (до 25 гостей)",
  },
  terrace: {
    cap: "Тёплый сезон · центр города",
    title: "Летняя веранда",
    desc: "Просторная веранда прямо на проспекте Ленина, в паре минут от набережной. Отличное место для дневного ланча, коктейля и неспешного летнего вечера.",
    bullets: [
      "Удобная посадка на свежем воздухе",
      "Полное меню кухни, роллов и бара",
      "Уютное вечернее освещение",
    ],
    preset: "Столик на летней веранде",
  },
};

const zoneShapes = Array.from(document.querySelectorAll(".zone-shape"));
const zCap = document.querySelector("#z-cap");
const zTitle = document.querySelector("#z-title");
const zDesc = document.querySelector("#z-desc");
const zBullets = document.querySelector("#z-bullets");
const zBookBtn = document.querySelector("#z-book-btn");

function selectZone(key) {
  const data = ZONES[key];
  if (!data) return;
  zoneShapes.forEach((z) => z.classList.toggle("is-active", z.dataset.zone === key));
  if (zCap) zCap.textContent = data.cap;
  if (zTitle) zTitle.textContent = data.title;
  if (zDesc) zDesc.textContent = data.desc;
  if (zBookBtn) zBookBtn.dataset.openDrawer = data.preset;
  if (zBullets) {
    zBullets.innerHTML = "";
    data.bullets.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      zBullets.appendChild(li);
    });
  }
}

zoneShapes.forEach((shape) => {
  shape.addEventListener("click", () => selectZone(shape.dataset.zone || "main"));
  shape.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectZone(shape.dataset.zone || "main");
    }
  });
});

const drawer = document.querySelector("#booking-drawer");
const drawerZone = document.querySelector("#d-zone");
const drawerGuests = document.querySelector("#d-guests");
const drawerClose = document.querySelector("#drawer-close");

document.querySelectorAll("[data-open-drawer]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = btn.dataset.openDrawer || "Столик на ужин";
    if (drawerZone) drawerZone.value = preset;
    if (drawerGuests) {
      drawerGuests.value = preset.includes("зал") ? "20" : "2";
    }
    drawer?.showModal();
  });
});

drawerClose?.addEventListener("click", () => drawer?.close());
drawer?.addEventListener("click", (e) => {
  if (e.target === drawer) drawer.close();
});

const drawerForm = document.querySelector("#drawer-form");
const drawerStatus = document.querySelector("#drawer-status");

drawerForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!drawerStatus) return;
  drawerStatus.classList.remove("is-error");

  const data = new FormData(drawerForm);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const date = String(data.get("date") || "").trim();
  const zone = String(data.get("zone") || "").trim();

  if (!name || phone.length < 7 || !date) {
    drawerStatus.classList.add("is-error");
    drawerStatus.textContent = "Укажите имя, телефон и дату визита.";
    return;
  }

  if (!BOOK_ENDPOINT) {
    drawerStatus.textContent = `Бронь принята (демо): ${zone}, ${name}, ${date}. Свяжемся по ${phone}.`;
    drawerForm.reset();
    return;
  }

  try {
    const res = await fetch(BOOK_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data.entries())),
    });
    if (!res.ok) throw new Error("Failed");
    drawerStatus.textContent = "Заявка отправлена. Администратор перезвонит для подтверждения.";
    drawerForm.reset();
  } catch {
    drawerStatus.classList.add("is-error");
    drawerStatus.textContent = "Ошибка отправки. Позвоните по номеру +375 (29) 320-05-55.";
  }
});
