// shortcut: демо-режим для показа клиенту; при запуске подключить Cloudflare Worker в Telegram администратора
const BOOKING_ENDPOINT = "";

const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");

themeToggle?.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("fasiliti-theme", next);
  } catch (_) {}
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

let scrollTicking = false;
function updateScrollProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  root.style.setProperty("--scroll-p", ratio.toFixed(4));
  scrollTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollProgress);
    }
  },
  { passive: true }
);
updateScrollProgress();

const serviceChecks = Array.from(document.querySelectorAll(".service-check"));
const selectedListEl = document.querySelector("#selected-list");
const summarySlotEl = document.querySelector("#summary-slot");
const summaryDurationEl = document.querySelector("#summary-duration");
const summaryPriceEl = document.querySelector("#summary-price");
const dayButtons = Array.from(document.querySelectorAll("#day-pills .choice-pill"));
const timePillsContainer = document.querySelector("#time-pills");

let activeDay = dayButtons[0]?.dataset.day || "Завтра";
let activeTime = "10:00";

function formatDuration(totalMinutes) {
  if (totalMinutes <= 0) return "0 мин";
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours === 0) return `${mins} мин`;
  if (mins === 0) return `${hours} ч`;
  return `${hours} ч ${mins} мин`;
}

function renderTimeSlots(slotsRaw) {
  if (!timePillsContainer) return;
  const slots = slotsRaw.split(",").map((s) => s.trim()).filter(Boolean);
  if (!slots.includes(activeTime)) activeTime = slots[0] || "10:00";

  timePillsContainer.innerHTML = "";
  slots.forEach((slot) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `choice-pill${slot === activeTime ? " is-active" : ""}`;
    btn.textContent = slot;
    btn.addEventListener("click", () => {
      activeTime = slot;
      timePillsContainer.querySelectorAll(".choice-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      updateBookingSummary();
    });
    timePillsContainer.appendChild(btn);
  });
}

function updateBookingSummary() {
  if (!selectedListEl || !summarySlotEl || !summaryDurationEl || !summaryPriceEl) return;

  const picked = serviceChecks.filter((cb) => cb.checked);
  let totalPrice = 0;
  let totalMinutes = 0;

  selectedListEl.innerHTML = "";

  if (picked.length === 0) {
    const empty = document.createElement("p");
    empty.className = "ticket-empty";
    empty.textContent = "Выберите хотя бы одну услугу слева.";
    selectedListEl.appendChild(empty);
  } else {
    picked.forEach((cb) => {
      const price = Number(cb.dataset.price || 0);
      const duration = Number(cb.dataset.duration || 0);
      totalPrice += price;
      totalMinutes += duration;

      const row = document.createElement("div");
      row.className = "ticket-item";

      const nameSpan = document.createElement("span");
      nameSpan.className = "ticket-item-name";
      nameSpan.textContent = cb.dataset.name || "";

      const priceSpan = document.createElement("span");
      priceSpan.className = "ticket-item-price";
      priceSpan.textContent = `от ${price} BYN`;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "ticket-remove";
      removeBtn.setAttribute("aria-label", `Убрать ${cb.dataset.name}`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => {
        cb.checked = false;
        updateBookingSummary();
      });

      row.append(nameSpan, priceSpan, removeBtn);
      selectedListEl.appendChild(row);
    });
  }

  summarySlotEl.textContent = `${activeDay} · ${activeTime}`;
  summaryDurationEl.textContent = formatDuration(totalMinutes);
  summaryPriceEl.textContent = totalPrice > 0 ? `от ${totalPrice} BYN` : "0 BYN";
}

serviceChecks.forEach((cb) => cb.addEventListener("change", updateBookingSummary));

dayButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    dayButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeDay = btn.dataset.day || "";
    renderTimeSlots(btn.dataset.slots || "10:00,13:00,16:00");
    updateBookingSummary();
  });
});

if (dayButtons[0]) renderTimeSlots(dayButtons[0].dataset.slots || "10:00,12:30,15:00,18:00");
updateBookingSummary();

const serviceFilterTabs = Array.from(document.querySelectorAll("[data-cat]"));
const serviceItems = Array.from(document.querySelectorAll(".service-item"));

serviceFilterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const cat = tab.dataset.cat;
    serviceFilterTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    serviceItems.forEach((item) => {
      item.classList.toggle("is-hidden", cat !== "all" && item.dataset.cat !== cat);
    });
  });
});

const form = document.querySelector("#booking-form");
const statusEl = document.querySelector("#form-status");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!statusEl) return;
  statusEl.classList.remove("is-error");

  const picked = serviceChecks.filter((cb) => cb.checked);
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const contact = String(data.get("contact") || "").trim();

  if (picked.length === 0) {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Выберите хотя бы одну услугу слева.";
    return;
  }

  if (!name || contact.length < 5) {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Укажите имя и телефон для связи.";
    return;
  }

  if (!BOOKING_ENDPOINT) {
    statusEl.textContent = `Заявка принята (демо): ${name}, ${activeDay} · ${activeTime}.`;
    form.reset();
    return;
  }

  try {
    const res = await fetch(BOOKING_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        contact,
        services: picked.map((cb) => cb.dataset.name),
        slot: `${activeDay} · ${activeTime}`,
      }),
    });
    if (!res.ok) throw new Error("Failed");
    statusEl.textContent = "Заявка отправлена. Администратор свяжется с вами.";
    form.reset();
  } catch {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Не удалось отправить. Позвоните по номеру +375 (29) 134-95-34.";
  }
});

const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxMeta = document.querySelector("#lightbox-meta");
let currentIdx = 0;

function openLightboxAt(idx) {
  if (!lightbox || galleryCards.length === 0) return;
  currentIdx = (idx + galleryCards.length) % galleryCards.length;
  const card = galleryCards[currentIdx];
  if (lightboxImg) {
    lightboxImg.src = card.dataset.src || "";
    lightboxImg.alt = card.dataset.title || "";
  }
  if (lightboxTitle) lightboxTitle.textContent = card.dataset.title || "";
  if (lightboxMeta) lightboxMeta.textContent = card.dataset.meta || "";
  if (!lightbox.open) lightbox.showModal();
}

galleryCards.forEach((card, idx) => card.addEventListener("click", () => openLightboxAt(idx)));
document.querySelector("#lightbox-close")?.addEventListener("click", () => lightbox?.close());
document.querySelector("#lightbox-prev")?.addEventListener("click", () => openLightboxAt(currentIdx - 1));
document.querySelector("#lightbox-next")?.addEventListener("click", () => openLightboxAt(currentIdx + 1));
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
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
