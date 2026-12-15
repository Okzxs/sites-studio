// shortcut: локальный демо-режим без бэкенда; при сдаче клиенту заменить на URL Cloudflare Worker для отправки в Telegram
const LEAD_ENDPOINT = "";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function formatBYN(n) {
  return `${Math.round(n).toLocaleString("ru-RU").replace(/\u00A0/g, " ")} BYN`;
}

const lengthRange = document.querySelector("#calc-length");
const lengthLabel = document.querySelector("#calc-length-val");
const resultPrice = document.querySelector("#calc-price");
const resultMaterial = document.querySelector("#calc-res-material");
const resultHardware = document.querySelector("#calc-res-hardware");
const resultTerm = document.querySelector("#calc-res-term");

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function triggerCalcPop(el) {
  if (!el || prefersReduced) return;
  el.classList.remove("is-popping");
  void el.offsetWidth;
  el.classList.add("is-popping");
}

if (lengthRange && resultPrice) {
  let typeRate = 1150;
  let matMult = 1;
  let matName = "ЛДСП Egger (Австрия)";
  let hwAdd = 0;
  let hwName = "GTV с доводчиками";
  let termText = "14-18 рабочих дней";
  let calcReady = false;

  function recalc() {
    const meters = Number(lengthRange.value || 3);
    if (lengthLabel) lengthLabel.textContent = `${meters.toFixed(1)} м`;
    const total = Math.round((meters * typeRate * matMult + hwAdd) / 50) * 50;
    resultPrice.textContent = `от ${formatBYN(total)}`;
    if (resultMaterial) resultMaterial.textContent = matName;
    if (resultHardware) resultHardware.textContent = hwName;
    if (resultTerm) resultTerm.textContent = termText;
    if (calcReady) triggerCalcPop(resultPrice);
  }

  document.querySelectorAll("[data-calc-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-calc-type]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      typeRate = Number(btn.dataset.rate || 1150);
      termText = btn.dataset.term || "14-18 рабочих дней";
      recalc();
    });
  });

  document.querySelectorAll("[data-calc-mat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-calc-mat]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      matMult = Number(btn.dataset.mult || 1);
      matName = btn.dataset.label || "";
      recalc();
    });
  });

  document.querySelectorAll("[data-calc-hw]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-calc-hw]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      hwAdd = Number(btn.dataset.add || 0);
      hwName = btn.dataset.label || "";
      recalc();
    });
  });

  lengthRange.addEventListener("input", recalc);
  recalc();
  calcReady = true;
}

const catalogGrid = document.querySelector("#catalog-grid");
const catFilters = Array.from(document.querySelectorAll("[data-filter]"));
const sortSelect = document.querySelector("#catalog-sort");

if (catalogGrid && catFilters.length > 0) {
  const cards = Array.from(catalogGrid.querySelectorAll(".product-card"));

  function applyCatalog(filterVal) {
    catFilters.forEach((b) => {
      const active = b.dataset.filter === filterVal;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    let visIdx = 0;
    cards.forEach((card) => {
      const hide = filterVal !== "all" && card.dataset.category !== filterVal;
      card.classList.toggle("is-hidden", hide);
      if (!hide && !prefersReduced) {
        card.classList.remove("motion-in");
        card.style.animationDelay = `${Math.min(visIdx++, 8) * 35}ms`;
        void card.offsetWidth;
        card.classList.add("motion-in");
      }
    });
  }

  catFilters.forEach((btn) => {
    btn.addEventListener("click", () => applyCatalog(btn.dataset.filter || "all"));
  });

  sortSelect?.addEventListener("change", () => {
    const mode = sortSelect.value;
    const sorted = [...cards].sort((a, b) => {
      const pa = Number(a.dataset.price || 0);
      const pb = Number(b.dataset.price || 0);
      if (mode === "asc") return pa - pb;
      if (mode === "desc") return pb - pa;
      return Number(a.dataset.order || 0) - Number(b.dataset.order || 0);
    });
    sorted.forEach((c) => catalogGrid.appendChild(c));
  });

  const hash = window.location.hash.replace("#", "");
  if (["kitchens", "wardrobes", "walkin"].includes(hash)) {
    applyCatalog(hash);
  }
}

const quoteModal = document.querySelector("#quote-modal");
const modalModelInput = document.querySelector("#modal-model");
const modalTitleEl = document.querySelector("#modal-model-title");

document.querySelectorAll("[data-open-quote]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const model = btn.dataset.openQuote || "Индивидуальный проект";
    if (modalModelInput) modalModelInput.value = model;
    if (modalTitleEl) modalTitleEl.textContent = model;
    quoteModal?.showModal();
  });
});

document.querySelector("#modal-close")?.addEventListener("click", () => quoteModal?.close());
quoteModal?.addEventListener("click", (e) => {
  if (e.target === quoteModal) quoteModal.close();
});

document.querySelectorAll("form[data-lead-form]").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    if (!status) return;
    status.classList.remove("is-error");

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();

    if (!name || contact.length < 5) {
      status.classList.add("is-error");
      status.textContent = "Укажите имя и корректный телефон или Telegram.";
      return;
    }

    const payload = Object.fromEntries(data.entries());

    if (!LEAD_ENDPOINT) {
      status.textContent = `Заявка принята (демо): ${name}, свяжемся по ${contact} в течение 20 минут.`;
      form.reset();
      return;
    }

    try {
      const res = await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed");
      status.textContent = "Заявка отправлена. Технолог свяжется с вами в рабочее время.";
      form.reset();
    } catch {
      status.classList.add("is-error");
      status.textContent = "Ошибка отправки. Позвоните нам или напишите в Telegram.";
    }
  });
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

const mebelAnimNodes = document.querySelectorAll(".section-head, .cat-card, .product-card, .case-card, .calc-box, .contact-card");
if (!prefersReduced && "IntersectionObserver" in window && mebelAnimNodes.length) {
  const mio = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          mio.unobserve(en.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  mebelAnimNodes.forEach((el, idx) => {
    el.classList.add("m-anim");
    if (el.getBoundingClientRect().top > window.innerHeight * 0.94) {
      el.classList.add("m-pending");
      el.style.transitionDelay = `${(idx % 4) * 45}ms`;
      mio.observe(el);
    }
  });
  setTimeout(() => {
    mebelAnimNodes.forEach((el) => el.classList.add("is-in"));
  }, 2200);
}
