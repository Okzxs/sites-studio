// shortcut: демо-форма без бэкенда; при запуске подключить отправку броней администратору в Telegram/Viber
const RESERVE_ENDPOINT = "";

const burger = document.querySelector(".burger");
const nav = document.querySelector("#main-nav");

if (burger && nav) {
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

const menuTabs = Array.from(document.querySelectorAll(".m-tab"));
const menuPanels = Array.from(document.querySelectorAll(".menu-panel"));

menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.tab;
    menuTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    menuPanels.forEach((p) => {
      const match = p.dataset.panel === key;
      p.classList.toggle("is-active", match);
      p.hidden = !match;
    });
  });
});

const modeButtons = Array.from(document.querySelectorAll(".mode-btn"));
const modeInput = document.querySelector("#r-mode");
const hallField = document.querySelector("#banquet-hall-field");
const guestsInput = document.querySelector("#r-guests");

function setBookingMode(mode) {
  const isBanquet = mode === "banquet";
  modeButtons.forEach((b) => {
    const active = b.dataset.mode === mode;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
  if (modeInput) modeInput.value = isBanquet ? "Банкет / Караоке-зал" : "Столик на ужин";
  hallField?.classList.toggle("is-hidden", !isBanquet);
  if (guestsInput) {
    guestsInput.value = isBanquet ? "20" : "2";
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setBookingMode(btn.dataset.mode || "table"));
});

document.querySelectorAll("[data-mode-jump]").forEach((link) => {
  link.addEventListener("click", () => {
    setBookingMode(link.dataset.modeJump || "table");
  });
});

const form = document.querySelector("#reserve-form");
const statusEl = document.querySelector("#form-status");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!statusEl) return;
  statusEl.classList.remove("is-error");

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const datetime = String(data.get("datetime") || "").trim();
  const mode = String(data.get("mode") || "");

  if (!name || phone.length < 7 || !datetime) {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Укажите имя, телефон и желаемую дату.";
    return;
  }

  if (!RESERVE_ENDPOINT) {
    statusEl.textContent = `Бронь принята (демо): ${mode}, ${name}, ${datetime}. Подтвердим по ${phone}.`;
    form.reset();
    return;
  }

  try {
    const res = await fetch(RESERVE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data.entries())),
    });
    if (!res.ok) throw new Error("Failed");
    statusEl.textContent = "Заявка отправлена. Администратор перезвонит для подтверждения.";
    form.reset();
  } catch {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Не удалось отправить. Позвоните по номеру +375 (29) 320-05-55.";
  }
});
