(function () {
  "use strict";

  /* Mobile menu */
  const menuBtn = document.getElementById("menuBtn");
  const mobMenu = document.getElementById("mobMenu");
  if (menuBtn && mobMenu) {
    const setOpen = (open) => {
      mobMenu.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      mobMenu.setAttribute("aria-hidden", String(!open));
    };
    menuBtn.addEventListener("click", () => setOpen(!mobMenu.classList.contains("open")));
    mobMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  /* Top scroll progress rail */
  const progressRail = document.getElementById("progressRail");
  if (progressRail) {
    let ticking = false;
    const sync = () => {
      ticking = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      progressRail.style.transform = `scaleX(${pct.toFixed(4)})`;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(sync); }
    }, { passive: true });
    sync();
  }

  /* Case filter tabs */
  const filterTabs = document.querySelectorAll("#filterTabs .f-tab");
  const caseRows = document.querySelectorAll("#casesList .case-row");
  filterTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterTabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.filter;
      caseRows.forEach((row) => {
        row.hidden = target !== "all" && row.dataset.type !== target;
      });
    });
  });

  /* Quick brief builder */
  const briefFormat = document.getElementById("briefFormat");
  const briefNiche = document.getElementById("briefNiche");
  const briefOut = document.getElementById("briefOut");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const copyOk = document.getElementById("copyOk");

  function getBrief() {
    const fmt = briefFormat?.value || "Одностраничник (лендинг)";
    const niche = (briefNiche?.value || "").trim();
    return niche
      ? `Здравствуйте! Интересует формат «${fmt}» для бизнеса: ${niche}. Подскажите, пожалуйста, по срокам и стоимости.`
      : `Здравствуйте! Интересует формат «${fmt}» для моего бизнеса. Подскажите, пожалуйста, по срокам и стоимости.`;
  }

  function renderBrief() {
    if (briefOut) briefOut.textContent = getBrief();
  }
  renderBrief();

  briefFormat?.addEventListener("change", renderBrief);
  briefNiche?.addEventListener("input", renderBrief);

  function pickFormat(fmt) {
    if (briefFormat && fmt) briefFormat.value = fmt;
    renderBrief();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => briefNiche?.focus({ preventScroll: true }), 450);
  }

  document.querySelectorAll("[data-pick-format]").forEach((el) => {
    el.addEventListener("click", () => pickFormat(el.dataset.pickFormat));
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pickFormat(el.dataset.pickFormat);
        }
      });
    }
  });

  copyBriefBtn?.addEventListener("click", async () => {
    const txt = getBrief();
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
    if (copyOk) {
      copyOk.hidden = false;
      setTimeout(() => { copyOk.hidden = true; }, 3500);
    }
  });

  /* Scroll reveal with failsafe */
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
