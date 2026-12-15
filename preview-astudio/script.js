// shortcut: демо-режим для показа; при запуске подключить реальную ссылку YCLIENTS и отправку заявок на курсы в Telegram
const COURSE_ENDPOINT = "";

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
const courseForm = document.querySelector("#modal-course-form");
const topicInput = document.querySelector("#m-topic");
const modalStatus = document.querySelector("#modal-status");

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const kind = btn.dataset.openModal;
    if (modalStatus) {
      modalStatus.textContent = "";
      modalStatus.classList.remove("is-error");
    }

    if (kind === "course") {
      if (modalKicker) modalKicker.textContent = "AStudio · Запрос";
      if (modalTitle) modalTitle.textContent = "Уточнить программу и даты";
      if (yclientsView) yclientsView.hidden = true;
      if (courseForm) courseForm.hidden = false;
      if (topicInput) topicInput.value = btn.dataset.topic || "Обучение в AStudio";
    } else {
      const svc = btn.dataset.service;
      if (modalKicker) modalKicker.textContent = svc ? `YCLIENTS · ${svc}` : "Онлайн-запись";
      if (modalTitle) modalTitle.textContent = "Запись через YCLIENTS";
      if (yclientsView) yclientsView.hidden = false;
      if (courseForm) courseForm.hidden = true;
    }

    modal?.showModal();
  });
});

document.querySelector("#modal-close")?.addEventListener("click", () => modal?.close());
modal?.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

courseForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!modalStatus) return;
  modalStatus.classList.remove("is-error");

  const data = new FormData(courseForm);
  const name = String(data.get("name") || "").trim();
  const contact = String(data.get("contact") || "").trim();
  const topic = String(data.get("topic") || "").trim();

  if (!name || contact.length < 5) {
    modalStatus.classList.add("is-error");
    modalStatus.textContent = "Укажите имя и телефон или Instagram.";
    return;
  }

  if (!COURSE_ENDPOINT) {
    modalStatus.textContent = `Запрос принят (демо): ${name}, «${topic}». Ответим на ${contact}.`;
    courseForm.reset();
    return;
  }

  try {
    const res = await fetch(COURSE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data.entries())),
    });
    if (!res.ok) throw new Error("Failed");
    modalStatus.textContent = "Запрос отправлен. Администратор свяжется с вами.";
    courseForm.reset();
  } catch {
    modalStatus.classList.add("is-error");
    modalStatus.textContent = "Ошибка отправки. Напишите нам в @astudio.gomel.";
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
