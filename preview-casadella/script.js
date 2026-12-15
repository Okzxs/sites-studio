// shortcut: демо-форма без бэкенда; при запуске подключить отправку заявок в Telegram/Viber
const MEASURE_ENDPOINT = "";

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

const HINTS = {
  graphite: "Тонированный графит приглушает содержимое шкафа или зонирует комнату, сохраняя ощущение простора и света.",
  clear: "Осветлённое прозрачное стекло без зелёного оттенка: идеально для перегородок, ограждений и открытых витрин.",
  bronze: "Тёплый оттенок бронзы гармонично сочетается с фасадами под орех, дуб и мягкой тёплой подсветкой.",
  fluted: "Рифлёное и сатиновое стекло пропускает дневной свет, но мягко скрывает силуэты и детали внутри.",
};

const stage = document.querySelector("#glass-stage");
const stageLabel = document.querySelector("#stage-label");
const ctrlHint = document.querySelector("#ctrl-hint");
const projectInput = document.querySelector("#f-project");

let activeTintName = "Графит тонированное";
let activeFrameName = "Чёрный мат";

function syncStageLabel() {
  if (stageLabel) {
    stageLabel.textContent = `Стекло: ${activeTintName} · Профиль: ${activeFrameName}`;
  }
}

document.querySelectorAll("[data-tint]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.dataset.tint || "graphite";
    activeTintName = btn.dataset.tintName || val;
    if (stage) stage.dataset.tint = val;
    document.querySelectorAll("[data-tint]").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-checked", String(active));
    });
    if (ctrlHint && HINTS[val]) ctrlHint.textContent = HINTS[val];
    syncStageLabel();
  });
});

document.querySelectorAll("[data-frame]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.dataset.frame || "black";
    activeFrameName = btn.dataset.frameName || val;
    if (stage) stage.dataset.frame = val;
    document.querySelectorAll("[data-frame]").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-checked", String(active));
    });
    syncStageLabel();
  });
});

document.querySelector("#apply-combo-btn")?.addEventListener("click", () => {
  if (projectInput) {
    projectInput.value = `Стекло: ${activeTintName}, профиль: ${activeFrameName}`;
  }
});

document.querySelectorAll("[data-preset]").forEach((link) => {
  link.addEventListener("click", () => {
    if (projectInput) projectInput.value = link.dataset.preset || "";
  });
});

const form = document.querySelector("#measure-form");
const statusEl = document.querySelector("#form-status");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!statusEl) return;
  statusEl.classList.remove("is-error");

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const contact = String(data.get("contact") || "").trim();
  const project = String(data.get("project") || "").trim();

  if (!name || contact.length < 7) {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Укажите имя и корректный телефон.";
    return;
  }

  if (!MEASURE_ENDPOINT) {
    statusEl.textContent = `Заявка принята (демо): ${name}, «${project}». Свяжемся по ${contact}.`;
    form.reset();
    return;
  }

  try {
    const res = await fetch(MEASURE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data.entries())),
    });
    if (!res.ok) throw new Error("Failed");
    statusEl.textContent = "Заявка отправлена. Дизайнер свяжется с вами для согласования замера.";
    form.reset();
  } catch {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Не удалось отправить. Позвоните по номеру +375 (33) 330-03-11.";
  }
});

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy || "";
    const prev = btn.textContent;
    try {
      await navigator.clipboard.writeText(val);
      btn.textContent = "Скопировано";
      setTimeout(() => {
        btn.textContent = prev;
      }, 1500);
    } catch (_) {}
  });
});
