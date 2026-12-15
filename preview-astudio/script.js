// shortcut: демо-режим; при запуске подключить реальную ссылку YCLIENTS и отправку запросов в Telegram
const CONSULT_ENDPOINT = "";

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

const accItems = Array.from(document.querySelectorAll(".acc-item"));

accItems.forEach((item) => {
  const trigger = item.querySelector(".acc-trigger");
  const body = item.querySelector(".acc-body");
  if (!trigger || !body) return;

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");
    accItems.forEach((other) => {
      other.classList.remove("is-open");
      other.querySelector(".acc-trigger")?.setAttribute("aria-expanded", "false");
      const otherBody = other.querySelector(".acc-body");
      if (otherBody) otherBody.hidden = true;
    });

    if (!isOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      body.hidden = false;
    }
  });
});

const modal = document.querySelector("#studio-modal");
const modalKicker = document.querySelector("#modal-kicker");
const modalTitle = document.querySelector("#modal-title");
const yclientsView = document.querySelector("#modal-yclients-view");
const consultForm = document.querySelector("#modal-consult-form");
const topicInput = document.querySelector("#m-topic");
const modalStatus = document.querySelector("#modal-status");

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const kind = btn.dataset.openModal;
    if (modalStatus) {
      modalStatus.textContent = "";
      modalStatus.classList.remove("is-error");
    }

    if (kind === "consult") {
      if (modalKicker) modalKicker.textContent = "AStudio · Подбор даты";
      if (modalTitle) modalTitle.textContent = "Уточнить свободное время";
      if (yclientsView) yclientsView.hidden = true;
      if (consultForm) consultForm.hidden = false;
      if (topicInput) topicInput.value = btn.dataset.topic || "Образ в 4 руки";
    } else {
      const svc = btn.dataset.service;
      if (modalKicker) modalKicker.textContent = svc ? `YCLIENTS · ${svc}` : "Онлайн-запись";
      if (modalTitle) modalTitle.textContent = "Запись через YCLIENTS";
      if (yclientsView) yclientsView.hidden = false;
      if (consultForm) consultForm.hidden = true;
    }

    modal?.showModal();
  });
});

document.querySelector("#modal-close")?.addEventListener("click", () => modal?.close());
modal?.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

consultForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!modalStatus) return;
  modalStatus.classList.remove("is-error");

  const data = new FormData(consultForm);
  const name = String(data.get("name") || "").trim();
  const contact = String(data.get("contact") || "").trim();
  const topic = String(data.get("topic") || "").trim();

  if (!name || contact.length < 5) {
    modalStatus.classList.add("is-error");
    modalStatus.textContent = "Укажите имя и телефон или Instagram.";
    return;
  }

  if (!CONSULT_ENDPOINT) {
    modalStatus.textContent = `Запрос принят (демо): ${name}, «${topic}». Ответим на ${contact}.`;
    consultForm.reset();
    return;
  }

  try {
    const res = await fetch(CONSULT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data.entries())),
    });
    if (!res.ok) throw new Error("Failed");
    modalStatus.textContent = "Запрос отправлен. Администратор свяжется с вами.";
    consultForm.reset();
  } catch {
    modalStatus.classList.add("is-error");
    modalStatus.textContent = "Ошибка отправки. Напишите в @astudio.gomel.";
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
