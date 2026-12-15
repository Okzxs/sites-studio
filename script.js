(function () {
  "use strict";

  const STAGE_PROJECTS = {
    shop: {
      name: "ЗЕРНО · Интернет-магазин кофе",
      desc: "Фильтры, выбор фасовки и помола, промокод FIRST10 и корзина",
      format: "Магазин",
      url: "okzxs.github.io/sites-studio/shop-demo/",
      href: "./shop-demo/",
      desktop: "./assets/previews/shop-demo-desktop.jpg",
      mobile: "./assets/previews/shop-demo-mobile.jpg"
    },
    mebel: {
      name: "Мастерская Форма · Мебель на заказ",
      desc: "4 страницы, каталог с сортировкой, кейсы, карта и калькулятор",
      format: "4 страницы",
      url: "okzxs.github.io/sites-studio/mebel-demo/",
      href: "./mebel-demo/",
      desktop: "./assets/previews/mebel-demo-desktop.jpg",
      mobile: "./assets/previews/mebel-demo-mobile.jpg"
    },
    detailing: {
      name: "Контур Детейлинг · PPF и полировка",
      desc: "Темный авто-стиль, выбор класса кузова и конфигуратор сметы",
      format: "Лендинг",
      url: "okzxs.github.io/sites-studio/detailing-demo/",
      href: "./detailing-demo/",
      desktop: "./assets/previews/detailing-demo-desktop.jpg",
      mobile: "./assets/previews/detailing-demo-mobile.jpg"
    },
    beauty: {
      name: "Линия Ухода · Студия маникюра",
      desc: "Светлая и темная тема, конструктор записи в BYN и лайтбокс",
      format: "Лендинг",
      url: "okzxs.github.io/sites-studio/beauty-demo/",
      href: "./beauty-demo/",
      desktop: "./assets/previews/beauty-demo-desktop.jpg",
      mobile: "./assets/previews/beauty-demo-mobile.jpg"
    }
  };

  /* Mobile menu */
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (navToggle && mobileDrawer) {
    const setOpen = (open) => {
      mobileDrawer.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    };
    navToggle.addEventListener("click", () => setOpen(!mobileDrawer.classList.contains("open")));
    mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  /* Scroll progress hairline */
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    let ticking = false;
    const syncScroll = () => {
      ticking = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      scrollProgress.style.transform = `scaleX(${pct.toFixed(4)})`;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(syncScroll); }
    }, { passive: true });
    syncScroll();
  }

  /* Hero Interactive Stage Switcher */
  const stageTabs = document.getElementById("stageTabs");
  const stageGlider = document.getElementById("stageGlider");
  const browserFrame = document.getElementById("browserFrame");
  const stageUrl = document.getElementById("stageUrl");
  const stageLink = document.getElementById("stageLink");
  const stageDesktopImg = document.getElementById("stageDesktopImg");
  const stageMobileImg = document.getElementById("stageMobileImg");
  const stageName = document.getElementById("stageName");
  const stageDesc = document.getElementById("stageDesc");
  const stageFormat = document.getElementById("stageFormat");

  function moveStageGlider(btn) {
    if (!stageGlider || !stageTabs || !btn || window.innerWidth <= 760) return;
    stageGlider.style.width = `${btn.offsetWidth}px`;
    stageGlider.style.height = `${btn.offsetHeight}px`;
    stageGlider.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
  }

  function selectStage(key, animate) {
    const p = STAGE_PROJECTS[key] || STAGE_PROJECTS.shop;
    if (stageUrl) stageUrl.textContent = p.url;
    if (stageLink) stageLink.href = p.href;
    if (stageDesktopImg) stageDesktopImg.src = p.desktop;
    if (stageMobileImg) stageMobileImg.src = p.mobile;
    if (stageName) stageName.textContent = p.name;
    if (stageDesc) stageDesc.textContent = p.desc;
    if (stageFormat) stageFormat.textContent = p.format;
    if (animate && browserFrame) {
      browserFrame.classList.remove("fade-swap");
      void browserFrame.offsetWidth;
      browserFrame.classList.add("fade-swap");
    }
  }

  document.querySelectorAll(".stage-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".stage-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      moveStageGlider(btn);
      selectStage(btn.dataset.proj, true);
    });
  });

  requestAnimationFrame(() => moveStageGlider(document.querySelector(".stage-tab.active")));
  window.addEventListener("resize", () => moveStageGlider(document.querySelector(".stage-tab.active")));

  if (browserFrame && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    browserFrame.addEventListener("mousemove", (e) => {
      if (window.innerWidth <= 760) return;
      const r = browserFrame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      browserFrame.style.transform = `rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
    });
    browserFrame.addEventListener("mouseleave", () => {
      browserFrame.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  /* Portfolio Filter */
  const filterBtns = document.querySelectorAll("#projectFilters .filter-pill");
  const projectCards = document.querySelectorAll("#projectsGrid .project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      projectCards.forEach((card) => {
        card.hidden = f !== "all" && card.dataset.type !== f;
      });
    });
  });

  /* Quick Brief Builder */
  const briefFormat = document.getElementById("briefFormat");
  const briefNiche = document.getElementById("briefNiche");
  const briefPreview = document.getElementById("briefPreview");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const copyStatus = document.getElementById("copyStatus");

  function buildBriefText() {
    const fmt = briefFormat?.value || "Одностраничник (лендинг)";
    const niche = (briefNiche?.value || "").trim();
    return niche
      ? `Привет! Интересует формат «${fmt}» для бизнеса: ${niche}. Подскажите, пожалуйста, по срокам и стоимости.`
      : `Привет! Интересует формат «${fmt}» для моего бизнеса. Подскажите, пожалуйста, по срокам и стоимости.`;
  }

  function renderBrief() {
    if (briefPreview) briefPreview.textContent = buildBriefText();
  }
  renderBrief();

  briefFormat?.addEventListener("change", renderBrief);
  briefNiche?.addEventListener("input", renderBrief);

  document.querySelectorAll("[data-pick-format]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (briefFormat) briefFormat.value = btn.dataset.pickFormat;
      renderBrief();
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => briefNiche?.focus({ preventScroll: true }), 450);
    });
  });

  copyBriefBtn?.addEventListener("click", async () => {
    const text = buildBriefText();
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    if (copyStatus) {
      copyStatus.hidden = false;
      setTimeout(() => { copyStatus.hidden = true; }, 3500);
    }
  });

  /* Failsafe Scroll Reveal */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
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
        if (el.getBoundingClientRect().top < window.innerHeight * 0.98) el.classList.add("in");
      });
    });
    setTimeout(() => reveals.forEach((el) => el.classList.add("in")), 2200);
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
