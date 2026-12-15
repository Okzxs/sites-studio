// shortcut: локальный демо-режим без бэкенда; при сдаче клиенту заменить на URL Cloudflare Worker для отправки в Telegram
const BOOKING_ENDPOINT = "";

const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("beauty-theme", next);
    } catch (_) {}
  });
}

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

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveals = document.querySelectorAll(".reveal");

if (!prefersReduced && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06 }
  );

  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) {
      el.classList.add("reveal-pending");
      observer.observe(el);
    }
  });
  setTimeout(() => {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }, 2200);
}

const serviceChecks = Array.from(document.querySelectorAll(".service-check"));
const selectedListEl = document.querySelector("#selected-list");
const summarySlotEl = document.querySelector("#summary-slot");
const summaryDurationEl = document.querySelector("#summary-duration");
const summaryPriceEl = document.querySelector("#summary-price");
const dayButtons = Array.from(document.querySelectorAll("#day-pills .choice-pill"));
const timePillsContainer = document.querySelector("#time-pills");

let activeDay = dayButtons[0]?.dataset.day || "Завтра";
let activeTime = "11:00";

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
  if (!slots.includes(activeTime)) {
    activeTime = slots[0] || "11:00";
  }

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

const ticketCardEl = document.querySelector(".ticket-card");
let bookingReady = false;

function triggerPop(el) {
  if (!el || prefersReduced) return;
  el.classList.remove("is-popping");
  void el.offsetWidth;
  el.classList.add("is-popping");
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
    empty.textContent = "Выберите хотя бы одну услугу слева для расчёта.";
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
      priceSpan.textContent = `${price} BYN`;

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
  summaryPriceEl.textContent = `${totalPrice} BYN`;
  if (bookingReady) {
    triggerPop(summaryPriceEl);
    triggerPop(ticketCardEl);
  }
}

serviceChecks.forEach((cb) => cb.addEventListener("change", updateBookingSummary));

dayButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    dayButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeDay = btn.dataset.day || "";
    renderTimeSlots(btn.dataset.slots || "11:00,14:00,18:00");
    updateBookingSummary();
  });
});

if (dayButtons[0]) {
  renderTimeSlots(dayButtons[0].dataset.slots || "11:00,13:30,16:00,18:30");
}
updateBookingSummary();
bookingReady = true;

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
    let idx = 0;
    serviceItems.forEach((item) => {
      const itemCat = item.dataset.cat || "manicure";
      const hide = cat !== "all" && itemCat !== cat;
      item.classList.toggle("is-hidden", hide);
      if (!hide && !prefersReduced) {
        item.classList.remove("motion-in");
        item.style.animationDelay = `${Math.min(idx++, 8) * 28}ms`;
        void item.offsetWidth;
        item.classList.add("motion-in");
      }
    });
  });
});

const form = document.querySelector("#booking-form");
const statusEl = document.querySelector("#form-status");

if (form && statusEl) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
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
      statusEl.textContent = "Укажите имя и телефон или Telegram.";
      return;
    }

    const services = picked.map((cb) => cb.dataset.name);
    const payload = {
      name,
      contact,
      services,
      slot: `${activeDay} · ${activeTime}`,
      total: summaryPriceEl?.textContent || "",
    };

    if (!BOOKING_ENDPOINT) {
      statusEl.textContent = `Заявка принята (демо): ${name}, ${payload.slot}, ${payload.total}.`;
      form.reset();
      return;
    }

    try {
      const response = await fetch(BOOKING_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Request failed");
      statusEl.textContent = "Заявка отправлена. Подтвердим окно в течение 15 минут.";
      form.reset();
    } catch {
      statusEl.classList.add("is-error");
      statusEl.textContent = "Не удалось отправить заявку. Напишите в Telegram.";
    }
  });
}

const galleryTabs = Array.from(document.querySelectorAll("[data-gallery]"));
const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));

galleryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const cat = tab.dataset.gallery;
    galleryTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    let gIdx = 0;
    galleryCards.forEach((card) => {
      const hide = cat !== "all" && card.dataset.category !== cat;
      card.classList.toggle("is-hidden", hide);
      if (!hide && !prefersReduced) {
        card.classList.remove("motion-in");
        card.style.animationDelay = `${Math.min(gIdx++, 6) * 40}ms`;
        void card.offsetWidth;
        card.classList.add("motion-in");
      }
    });
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxMeta = document.querySelector("#lightbox-meta");
const lightboxClose = document.querySelector("#lightbox-close");
const lightboxPrev = document.querySelector("#lightbox-prev");
const lightboxNext = document.querySelector("#lightbox-next");
let currentCardIndex = 0;

function openLightboxAt(index) {
  const visible = galleryCards.filter((c) => !c.classList.contains("is-hidden"));
  if (!lightbox || visible.length === 0) return;
  currentCardIndex = (index + visible.length) % visible.length;
  const card = visible[currentCardIndex];
  if (lightboxImg) {
    lightboxImg.src = card.dataset.src || "";
    lightboxImg.alt = card.dataset.title || "";
  }
  if (lightboxTitle) lightboxTitle.textContent = card.dataset.title || "";
  if (lightboxMeta) lightboxMeta.textContent = card.dataset.meta || "";
  if (!lightbox.open) lightbox.showModal();
}

galleryCards.forEach((card) => {
  card.addEventListener("click", () => {
    const visible = galleryCards.filter((c) => !c.classList.contains("is-hidden"));
    const idx = visible.indexOf(card);
    openLightboxAt(idx >= 0 ? idx : 0);
  });
});

lightboxClose?.addEventListener("click", () => lightbox?.close());
lightboxPrev?.addEventListener("click", () => openLightboxAt(currentCardIndex - 1));
lightboxNext?.addEventListener("click", () => openLightboxAt(currentCardIndex + 1));

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy || "";
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = "Скопировано";
      setTimeout(() => {
        btn.textContent = original;
      }, 1600);
    } catch (_) {}
  });
});
