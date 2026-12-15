// shortcut: локальный демо-режим без бэкенда; при сдаче клиенту заменить на URL Cloudflare Worker для отправки в Telegram
const BOOKING_ENDPOINT = "";

const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");

themeToggle?.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("kontur-theme", next);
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

const switches = [
  ...document.querySelectorAll("#pkg-class-switch .seg-btn"),
  ...document.querySelectorAll("#cfg-class-switch .seg-btn"),
];
const pkgPrices = Array.from(document.querySelectorAll("[data-pkg-base]"));
const tileInputs = Array.from(document.querySelectorAll(".tile-input"));

const dockClassEl = document.querySelector("#dock-class");
const dockPriceEl = document.querySelector("#dock-price");
const dockDaysEl = document.querySelector("#dock-days");
const dockPickedEl = document.querySelector("#dock-picked");

let activeClass = "Седан";
let activeMult = 1;

function formatBYN(n) {
  return `${n.toLocaleString("ru-RU").replace(/\u00A0/g, " ")} BYN`;
}

function scaledPrice(base) {
  return Math.round((Number(base) * activeMult) / 10) * 10;
}

function formatDays(days) {
  if (days <= 0) return "Выберите услуги";
  if (days <= 1) return "до 1 дня в боксе";
  if (days <= 2) return "1-2 дня в боксе";
  return `${Math.ceil(days)} дн. в боксе`;
}

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let pricingReady = false;

function springPop(el) {
  if (!el || prefersReduced) return;
  el.classList.remove("price-spring");
  void el.offsetWidth;
  el.classList.add("price-spring");
}

function syncPricing(animateAll) {
  pkgPrices.forEach((el) => {
    el.textContent = formatBYN(scaledPrice(el.dataset.pkgBase || 0));
    if (pricingReady && animateAll) springPop(el);
  });

  let total = 0;
  let days = 0;
  const names = [];

  tileInputs.forEach((input) => {
    const price = scaledPrice(input.dataset.base || 0);
    const label = input.closest(".tile")?.querySelector("[data-tile-price]");
    if (label) label.textContent = formatBYN(price);
    if (input.checked) {
      total += price;
      days += Number(input.dataset.days || 0);
      names.push(input.dataset.name || "");
    }
  });

  if (dockClassEl) dockClassEl.textContent = activeClass;
  if (dockPriceEl) {
    dockPriceEl.textContent = formatBYN(total);
    if (pricingReady) springPop(dockPriceEl);
  }
  if (dockDaysEl) dockDaysEl.textContent = formatDays(days);
  if (dockPickedEl) {
    dockPickedEl.textContent = names.length > 0 ? `Выбрано: ${names.join(" + ")}` : "Отметьте нужные плитки выше";
  }
}

switches.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeClass = btn.dataset.class || "Седан";
    activeMult = Number(btn.dataset.mult || 1);
    switches.forEach((b) => {
      const same = b.dataset.class === activeClass;
      b.classList.toggle("is-active", same);
      b.setAttribute("aria-checked", String(same));
    });
    syncPricing(true);
  });
});

tileInputs.forEach((input) => input.addEventListener("change", () => syncPricing(false)));

document.querySelectorAll("[data-preset]").forEach((link) => {
  link.addEventListener("click", () => {
    const ids = (link.dataset.preset || "").split(",").map((s) => s.trim());
    tileInputs.forEach((input) => {
      input.checked = ids.includes(input.dataset.id);
    });
    syncPricing(false);
  });
});

syncPricing(false);
pricingReady = true;

const animBlocks = document.querySelectorAll(".pkg-card, .bento-card, .tile, .band-head, .dock");
if (!prefersReduced && "IntersectionObserver" in window && animBlocks.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  animBlocks.forEach((el, idx) => {
    el.classList.add("anim-block");
    if (el.getBoundingClientRect().top > window.innerHeight * 0.94) {
      el.classList.add("anim-pending");
      el.style.transitionDelay = `${(idx % 4) * 45}ms`;
      io.observe(el);
    }
  });
  setTimeout(() => {
    animBlocks.forEach((el) => el.classList.add("is-in"));
  }, 2200);
}

const form = document.querySelector("#booking-form");
const statusEl = document.querySelector("#form-status");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!statusEl) return;
  statusEl.classList.remove("is-error");

  const picked = tileInputs.filter((i) => i.checked);
  const data = new FormData(form);
  const car = String(data.get("car") || "").trim();
  const contact = String(data.get("contact") || "").trim();

  if (picked.length === 0) {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Выберите хотя бы одну услугу выше.";
    return;
  }

  if (!car || contact.length < 5) {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Укажите модель авто и телефон или Telegram.";
    return;
  }

  const payload = {
    car,
    carClass: activeClass,
    contact,
    services: picked.map((i) => i.dataset.name),
    total: dockPriceEl?.textContent || "",
  };

  if (!BOOKING_ENDPOINT) {
    statusEl.textContent = `Заявка принята (демо): ${car} (${activeClass}), ${payload.total}. Свяжемся по ${contact}.`;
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
    statusEl.textContent = "Заявка отправлена. Мастер ответит в течение 15 минут.";
    form.reset();
  } catch {
    statusEl.classList.add("is-error");
    statusEl.textContent = "Не удалось отправить заявку. Напишите в Telegram.";
  }
});

const galleryCards = Array.from(document.querySelectorAll(".bento-card"));
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxMeta = document.querySelector("#lightbox-meta");
let currentIdx = 0;

function openLightbox(idx) {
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

galleryCards.forEach((card, idx) => card.addEventListener("click", () => openLightbox(idx)));
document.querySelector("#lightbox-close")?.addEventListener("click", () => lightbox?.close());
document.querySelector("#lightbox-prev")?.addEventListener("click", () => openLightbox(currentIdx - 1));
document.querySelector("#lightbox-next")?.addEventListener("click", () => openLightbox(currentIdx + 1));
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

document.querySelectorAll(".mini-copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy || "";
    const prev = btn.textContent;
    try {
      await navigator.clipboard.writeText(val);
      btn.textContent = "Скопировано";
      setTimeout(() => {
        btn.textContent = prev;
      }, 1600);
    } catch (_) {}
  });
});
