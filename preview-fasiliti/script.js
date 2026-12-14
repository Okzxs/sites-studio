// shortcut: демо-форма без бэкенда; при запуске подключить отправку в Telegram/Viber
const BOOKING_ENDPOINT = "";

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

const tabs = Array.from(document.querySelectorAll(".hall-tab"));
const panels = Array.from(document.querySelectorAll(".hall-panel"));

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const hall = tab.dataset.hall;
    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    panels.forEach((p) => {
      const match = p.dataset.panel === hall;
      p.classList.toggle("is-active", match);
      p.hidden = !match;
    });
  });
});

const serviceInput = document.querySelector("#f-service");
const visitSection = document.querySelector("#visit");

document.querySelectorAll("[data-pick]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (serviceInput) serviceInput.value = btn.dataset.pick || "";
    visitSection?.scrollIntoView({ behavior: "smooth" });
    serviceInput?.focus({ preventScroll: true });
  });
});

const form = document.querySelector("#booking-form");
const statusEl = document.querySelector("#form-status");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!statusEl) return;
  statusEl.classList.remove("is-error");

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const service = String(data.get("service") || "").trim();

  if (!name || phone.length < 7) {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Укажите имя и корректный номер телефона.";
    return;
  }

  if (!BOOKING_ENDPOINT) {
    statusEl.textContent = `Заявка принята (демо): ${name}, «${service || "консультация"}». Свяжемся по ${phone}.`;
    form.reset();
    return;
  }

  try {
    const res = await fetch(BOOKING_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data.entries())),
    });
    if (!res.ok) throw new Error("Failed");
    statusEl.textContent = "Заявка отправлена. Администратор скоро свяжется с вами.";
    form.reset();
  } catch {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Не удалось отправить. Позвоните по номеру +375 (29) 134-95-34.";
  }
});
