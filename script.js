(function () {
  "use strict";

  const STAGE = {
    phones: {
      kind: "Интернет-магазин · 5 стр.",
      title: "Резерв · Смартфоны и Trade-in",
      href: "./preview-phones/",
      desk: "./assets/previews/phones-demo-desktop.jpg",
      mob: "./assets/previews/phones-demo-mobile.jpg"
    },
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
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReduced = calm.matches;
  if (!prefersReduced) root.classList.add("js-motion");

  /* Real MD3E Spring Physics (Google M3E values: k = 800, damping = 0.6) */
  class Spring {
    constructor(v, k = 800, z = 0.6) {
      this.v = this.to = v;
      this.s = 0;
      this.k = k;
      this.c = 2 * z * Math.sqrt(k);
    }
    step(dt) {
      if (calm.matches) { this.v = this.to; this.s = 0; return false; }
      for (let i = 0; i < 4; i++) {
        const h = dt / 4;
        this.s += ((this.to - this.v) * this.k - this.s * this.c) * h;
        this.v += this.s * h;
      }
      if (Math.abs(this.to - this.v) < 0.01 && Math.abs(this.s) < 0.05) {
        this.v = this.to;
        this.s = 0;
        return false;
      }
      return true;
    }
  }

  const springTasks = new Set();
  let springRaf = 0;
  let springLast = 0;
  function wakeSprings() {
    if (springRaf) return;
    springLast = performance.now();
    const tick = (t) => {
      const dt = Math.min(0.032, (t - springLast) / 1000 || 0.016);
      springLast = t;
      let active = false;
      springTasks.forEach((fn) => { if (fn(dt)) active = true; });
      springRaf = active ? requestAnimationFrame(tick) : 0;
    };
    springRaf = requestAnimationFrame(tick);
  }

  /* Tactile MD3E press morph for standalone buttons, icon buttons & filter chips */
  function bindSpringMorph(el, opts) {
    const restR = opts.rest;
    const pressR = opts.press;
    const activeR = opts.active ?? restR;
    const rSpring = new Spring(el.classList.contains("active") ? activeR : restR, 800, 0.6);
    const sSpring = new Spring(1, 800, 0.6);
    let down = false;
    let freeAt = 0;

    const update = (dt) => {
      const targetR = down ? pressR : (el.classList.contains("active") ? activeR : restR);
      rSpring.to = targetR;
      sSpring.to = down ? 0.965 : 1;
      const m1 = rSpring.step(dt);
      const m2 = sSpring.step(dt);
      el.style.borderRadius = `${Math.max(0, rSpring.v).toFixed(1)}px`;
      el.style.transform = Math.abs(1 - sSpring.v) > 0.0005 ? `scale(${sSpring.v.toFixed(4)})` : "";
      return m1 || m2 || down;
    };
    springTasks.add(update);

    el.addEventListener("pointerdown", () => {
      down = true;
      freeAt = performance.now() + 110;
      wakeSprings();
    });
    const release = () => {
      if (!down) return;
      const wait = Math.max(0, freeAt - performance.now());
      setTimeout(() => { down = false; wakeSprings(); }, wait);
    };
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    el.addEventListener("pointerleave", release);
    return () => wakeSprings();
  }

  document.querySelectorAll(".m3-btn").forEach((el) => {
    const small = el.classList.contains("btn-sm");
    bindSpringMorph(el, { rest: small ? 19 : 22, press: 9 });
  });
  document.querySelectorAll(".icon-btn").forEach((el) => {
    bindSpringMorph(el, { rest: 20, press: 10 });
  });
  document.querySelectorAll(".open-chip").forEach((el) => {
    bindSpringMorph(el, { rest: 17, press: 8 });
  });
  const chipRefreshers = [];
  document.querySelectorAll("#filterRow .m3-chip").forEach((el) => {
    chipRefreshers.push(bindSpringMorph(el, { rest: 19, active: 12, press: 8 }));
  });

  /* MD3E Connected Spring Button Group (#stageSwitcher): pressed widens +15%, neighbors compress */
  const stageSwitcher = document.getElementById("stageSwitcher");
  const segBtns = stageSwitcher ? Array.from(stageSwitcher.querySelectorAll(".seg-item")) : [];
  if (stageSwitcher && segBtns.length) {
    const GAP = 6;
    const pushSprings = segBtns.map(() => new Spring(0, 800, 0.6));
    const roundSprings = segBtns.map((b) => new Spring(b.classList.contains("active") ? 13 : 21, 800, 0.6));
    let segDown = -1;
    let segFreeAt = 0;

    function layoutSeg(dt) {
      const mobile = window.innerWidth <= 760;
      let busy = false;
      pushSprings.forEach((p, i) => {
        p.to = segDown === i ? 1 : 0;
        if (p.step(dt)) busy = true;
      });
      roundSprings.forEach((r, i) => {
        r.to = segDown === i ? 9 : (segBtns[i].classList.contains("active") ? 13 : 21);
        if (r.step(dt)) busy = true;
      });
      if (!mobile) {
        const innerW = stageSwitcher.clientWidth - 10 - GAP * (segBtns.length - 1);
        if (innerW > 0) {
          const base = innerW / segBtns.length;
          const widths = segBtns.map(() => base);
          pushSprings.forEach((p, i) => {
            const more = base * 0.16 * p.v;
            const near = [i - 1, i + 1].filter((j) => segBtns[j]);
            widths[i] += more;
            near.forEach((j) => { widths[j] -= more / near.length; });
          });
          segBtns.forEach((b, i) => {
            b.style.width = `${widths[i].toFixed(2)}px`;
            b.style.marginLeft = i ? `${GAP}px` : "0";
            b.style.borderRadius = `${Math.max(0, roundSprings[i].v).toFixed(1)}px`;
          });
        }
      } else {
        segBtns.forEach((b, i) => {
          b.style.borderRadius = `${Math.max(0, roundSprings[i].v).toFixed(1)}px`;
        });
      }
      return busy || segDown !== -1;
    }
    springTasks.add(layoutSeg);

    segBtns.forEach((b, i) => {
      b.addEventListener("pointerdown", () => {
        segDown = i;
        segFreeAt = performance.now() + 110;
        wakeSprings();
      });
      const rel = () => {
        const idx = i;
        setTimeout(() => { if (segDown === idx) { segDown = -1; wakeSprings(); } }, Math.max(0, segFreeAt - performance.now()));
      };
      b.addEventListener("pointerup", rel);
      b.addEventListener("pointercancel", rel);
      b.addEventListener("pointerleave", rel);
    });
    window.addEventListener("resize", wakeSprings, { passive: true });
    requestAnimationFrame(() => { layoutSeg(0.016); });
    setTimeout(() => { layoutSeg(0.016); }, 160);
  }

  /* MD3E Sliding Pill Indicator (Top Nav) */
  function attachSlidingPill(container, itemSelector, indicatorClass) {
    if (!container) return { moveTo: () => {}, syncActive: () => {} };
    const ind = document.createElement("span");
    ind.className = indicatorClass;
    ind.setAttribute("aria-hidden", "true");
    container.prepend(ind);
    function moveTo(el) {
      if (!el) return;
      const cr = container.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      if (er.width === 0) return;
      ind.style.width = `${er.width}px`;
      ind.style.height = `${er.height}px`;
      ind.style.transform = `translate(${er.left - cr.left}px, ${er.top - cr.top}px)`;
      ind.style.opacity = "1";
    }
    const syncActive = () => {
      const active = container.querySelector(`${itemSelector}.active`) || container.querySelector(itemSelector);
      moveTo(active);
    };
    window.addEventListener("resize", syncActive, { passive: true });
    requestAnimationFrame(syncActive);
    setTimeout(syncActive, 180);
    return { moveTo, syncActive };
  }

  const navPill = document.querySelector(".nav-pill");
  const navLinks = Array.from(document.querySelectorAll(".nav-pill a"));
  const navSlider = attachSlidingPill(navPill, "a", "nav-indicator");
  navLinks.forEach((a) => {
    a.addEventListener("mouseenter", () => navSlider.moveTo(a));
    a.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.toggle("active", l === a));
      navSlider.moveTo(a);
    });
  });
  navPill?.addEventListener("mouseleave", () => navSlider.syncActive());

  const spySections = navLinks
    .map((a) => ({ link: a, el: document.querySelector(a.getAttribute("href")) }))
    .filter((x) => x.el);
  if ("IntersectionObserver" in window && spySections.length) {
    const spyIO = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const hit = spySections.find((s) => s.el === visible[0].target);
      if (hit) {
        navLinks.forEach((l) => l.classList.toggle("active", l === hit.link));
        navSlider.moveTo(hit.link);
      }
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] });
    spySections.forEach((s) => spyIO.observe(s.el));
  }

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
      wakeSprings();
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
      chipRefreshers.forEach((fn) => fn());
      const val = chip.dataset.filter;
      let idx = 0;
      caseCards.forEach((card) => {
        const types = (card.dataset.type || "").split(/\s+/);
        const hide = val !== "all" && !types.includes(val);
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
    if (copyBriefBtn) {
      const prev = copyBriefBtn.textContent;
      copyBriefBtn.textContent = "Скопировано";
      setTimeout(() => { copyBriefBtn.textContent = prev; }, 1600);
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

  /* MD3E Staggered Scroll Reveal (with failsafe) */
  const staggerSelectors = ".case-card, .wb-item, .extra-card, .rate-card, .step-card";
  document.querySelectorAll(".reveal").forEach((sec) => {
    sec.querySelectorAll(staggerSelectors).forEach((item, idx) => {
      item.classList.add("stagger-item");
      item.style.setProperty("--stagger-d", `${Math.min(idx * 55, 220)}ms`);
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach((el) => io.observe(el));
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.98) el.classList.add("in");
      });
    });
    setTimeout(() => reveals.forEach((el) => el.classList.add("in")), 1200);
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
