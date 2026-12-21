(function () {
  "use strict";

  const BASE_PER_M = {
    kitchen: 1200,
    wardrobe: 780,
    hallway: 690,
    dressing: 850,
    kids: 740,
    bedroom: 720,
    living: 660,
    office: 620
  };

  let discount = 7;
  let promoCode = "NEWHOME";
  let tierMult = 1.28;

  const roomSelect = document.getElementById("roomSelect");
  const sizeRange = document.getElementById("sizeRange");
  const sizeVal = document.getElementById("sizeVal");
  const discLabel = document.getElementById("discLabel");
  const priceOut = document.getElementById("priceOut");
  const saveOut = document.getElementById("saveOut");

  function fmt(num) {
    return Math.round(num / 10) * 10;
  }

  function recalc() {
    const room = roomSelect ? roomSelect.value : "kitchen";
    const meters = parseFloat(sizeRange ? sizeRange.value : "3.4") || 3.4;
    if (sizeVal) sizeVal.textContent = `${meters.toFixed(1)} м`;
    const raw = (BASE_PER_M[room] || 900) * meters * tierMult;
    const saved = raw * (discount / 100);
    const total = fmt(raw - saved);
    if (discLabel) discLabel.textContent = `-${discount}% (${promoCode})`;
    if (priceOut) priceOut.textContent = `${total.toLocaleString("ru-RU")} BYN`;
    if (saveOut) saveOut.textContent = `Экономия ${fmt(saved).toLocaleString("ru-RU")} BYN`;
  }

  roomSelect?.addEventListener("change", recalc);
  sizeRange?.addEventListener("input", recalc);

  document.querySelectorAll(".promo-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".promo-chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      discount = Number(btn.dataset.disc) || 0;
      promoCode = btn.dataset.code || "";
      recalc();
    });
  });

  document.querySelectorAll(".tier-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tier-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      tierMult = parseFloat(btn.dataset.mult) || 1;
      recalc();
    });
  });

  document.querySelectorAll("[data-pick-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (roomSelect) roomSelect.value = btn.dataset.pickRoom;
      recalc();
      document.getElementById("calc")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const leadForm = document.getElementById("leadForm");
  const formNote = document.getElementById("formNote");
  leadForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("leadName")?.value.trim();
    const phone = document.getElementById("leadPhone")?.value.trim();
    if (!name || !phone) {
      if (formNote) formNote.textContent = "Укажите имя и телефон, чтобы согласовать время замера.";
      return;
    }
    if (formNote) {
      formNote.textContent = `Заявка принята (${promoCode}). Инженер PRO Мебель перезвонит на ${phone}.`;
    }
    leadForm.reset();
  });

  const navToggle = document.getElementById("navToggle");
  const mobMenu = document.getElementById("mobMenu");
  navToggle?.addEventListener("click", () => {
    const open = mobMenu?.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(Boolean(open)));
    mobMenu?.setAttribute("aria-hidden", String(!open));
  });
  mobMenu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    mobMenu.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }));

  recalc();
})();
