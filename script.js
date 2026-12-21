(function () {
  "use strict";

  const STAGE = {
    shop: {
      kind: "Интернет-магазин",
      title: "ЗЕРНО · Свежая обжарка",
      href: "./shop-demo/",
      desk: "./assets/previews/shop-demo-desktop.jpg",
      mob: "./assets/previews/shop-demo-mobile.jpg"
    },
    mebel: {
      kind: "Многостраничник · 4 стр.",
      title: "Мастерская Форма",
      href: "./mebel-demo/",
      desk: "./assets/previews/mebel-demo-desktop.jpg",
      mob: "./assets/previews/mebel-demo-mobile.jpg"
    },
    detailing: {
      kind: "Лендинг + смета",
      title: "Контур Детейлинг",
      href: "./detailing-demo/",
      desk: "./assets/previews/detailing-demo-desktop.jpg",
      mob: "./assets/previews/detailing-demo-mobile.jpg"
    },
    beauty: {
      kind: "Лендинг + запись",
      title: "Линия Ухода",
      href: "./beauty-demo/",
      desk: "./assets/previews/beauty-demo-desktop.jpg",
      mob: "./assets/previews/beauty-demo-mobile.jpg"
    }
  };

  const root = document.documentElement;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Restore saved M3 seed & scheme */
  try {
    const savedSeed = localStorage.getItem("m3_seed");
    const savedScheme = localStorage.getItem("m3_scheme");
    if (savedSeed) root.dataset.seed = savedSeed;
    if (savedScheme) root.dataset.scheme = savedScheme;
  } catch (e) {}

  /* Dynamic Color Seed Switcher */
  const seedBtns = document.querySelectorAll(".seed-dot");
  function syncSeedUI() {
    const cur = root.dataset.seed || "sage";
    seedBtns.forEach((btn) => {
      const active = btn.dataset.seed === cur;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }
  syncSeedUI();

  seedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      root.dataset.seed = btn.dataset.seed || "sage";
      syncSeedUI();
      try { localStorage.setItem("m3_seed", root.dataset.seed); } catch (e) {}
    });
  });

  /* Light / Dark Scheme Toggle */
  document.getElementById("schemeToggle")?.addEventListener("click", () => {
    const next = root.dataset.scheme === "dark" ? "light" : "dark";
    root.dataset.scheme = next;
    try { localStorage.setItem("m3_scheme", next); } catch (e) {}
  });

  /* Mobile Sheet */
  const menuTrigger = document.getElementById("menuTrigger");
  const mobileSheet = document.getElementById("mobileSheet");
  if (menuTrigger && mobileSheet) {
    const setOpen = (open) => {
      mobileSheet.classList.toggle("open", open);
      menuTrigger.setAttribute("aria-expanded", String(open));
      mobileSheet.setAttribute("aria-hidden", String(!open));
    };
    menuTrigger.addEventListener("click", () => setOpen(!mobileSheet.classList.contains("open")));
    mobileSheet.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  /* Scroll Progress Indicator */
  const scrollIndicator = document.getElementById("scrollIndicator");
  if (scrollIndicator) {
    let ticking = false;
    const sync = () => {
      ticking = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollIndicator.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4)})`;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(sync); }
    }, { passive: true });
    sync();
  }

  /* Hero Preview Switcher */
  const stageKind = document.getElementById("stageKind");
  const stageTitle = document.getElementById("stageTitle");
  const stageHref = document.getElementById("stageHref");
  const stageDeskLink = document.getElementById("stageDeskLink");
  const stageDeskImg = document.getElementById("stageDeskImg");
  const stageMobImg = document.getElementById("stageMobImg");
  const previewCanvas = document.getElementById("previewCanvas");

  document.querySelectorAll("#stageSwitcher .seg-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = STAGE[btn.dataset.proj];
      if (!p) return;
      document.querySelectorAll("#stageSwitcher .seg-item").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (stageKind) stageKind.textContent = p.kind;
      if (stageTitle) stageTitle.textContent = p.title;
      if (stageHref) stageHref.href = p.href;
      if (stageDeskLink) stageDeskLink.href = p.href;
      if (stageDeskImg) stageDeskImg.src = p.desk;
      if (stageMobImg) stageMobImg.src = p.mob;
      if (previewCanvas && !prefersReduced) {
        previewCanvas.classList.remove("swapping");
        void previewCanvas.offsetWidth;
        previewCanvas.classList.add("swapping");
      }
    });
  });

  /* Project Filter Chips */
  const filterChips = document.querySelectorAll("#filterRow .m3-chip");
  const caseCards = document.querySelectorAll("#casesGrid .case-card");
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const val = chip.dataset.filter;
      let idx = 0;
      caseCards.forEach((card) => {
        const hide = val !== "all" && card.dataset.type !== val;
        card.hidden = hide;
        if (!hide && !prefersReduced) {
          card.classList.remove("motion-in");
          card.style.animationDelay = `${(idx++) * 45}ms`;
          void card.offsetWidth;
          card.classList.add("motion-in");
        }
      });
    });
  });

  /* Brief Builder + M3 Snackbar */
  const briefFormat = document.getElementById("briefFormat");
  const briefNiche = document.getElementById("briefNiche");
  const briefOut = document.getElementById("briefOut");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const snackbar = document.getElementById("snackbar");
  let snackTimer = null;

  function buildBrief() {
    const fmt = briefFormat?.value || "Одностраничник (лендинг)";
    const niche = (briefNiche?.value || "").trim();
    return niche
      ? `Здравствуйте! Интересует формат «${fmt}» для бизнеса: ${niche}. Подскажите по срокам и стоимости.`
      : `Здравствуйте! Интересует формат «${fmt}» для моего бизнеса. Подскажите по срокам и стоимости.`;
  }

  function renderBrief() {
    if (briefOut) briefOut.textContent = buildBrief();
  }
  renderBrief();

  briefFormat?.addEventListener("change", renderBrief);
  briefNiche?.addEventListener("input", renderBrief);

  document.querySelectorAll("[data-pick-format]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (briefFormat) briefFormat.value = btn.dataset.pickFormat;
      renderBrief();
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => briefNiche?.focus({ preventScroll: true }), 420);
    });
  });

  copyBriefBtn?.addEventListener("click", async () => {
    const txt = buildBrief();
    try {
      await navigator.clipboard.writeText(txt);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    if (snackbar) {
      snackbar.hidden = false;
      clearTimeout(snackTimer);
      snackTimer = setTimeout(() => { snackbar.hidden = true; }, 3000);
    }
  });

  /* WB/Ozon Lightbox */
  const wbLb = document.getElementById("wbLightbox");
  const wbLbImg = document.getElementById("wbLbImg");
  const wbLbCap = document.getElementById("wbLbCap");
  const wbLbClose = document.getElementById("wbLbClose");
  function closeWbLb() {
    if (!wbLb) return;
    wbLb.hidden = true;
    wbLb.setAttribute("aria-hidden", "true");
  }
  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!wbLb || !wbLbImg) return;
      wbLbImg.src = btn.dataset.lightbox || "";
      wbLbImg.alt = btn.dataset.caption || "";
      if (wbLbCap) wbLbCap.textContent = btn.dataset.caption || "";
      wbLb.hidden = false;
      wbLb.setAttribute("aria-hidden", "false");
    });
  });
  wbLbClose?.addEventListener("click", closeWbLb);
  wbLb?.addEventListener("click", (e) => { if (e.target === wbLb) closeWbLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeWbLb(); });

  /* Failsafe Scroll Reveal */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.96) el.classList.add("in");
      });
    });
    setTimeout(() => reveals.forEach((el) => el.classList.add("in")), 2100);
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
