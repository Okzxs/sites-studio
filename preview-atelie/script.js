(function () {
  "use strict";

  let shapeMult = 1;
  let shapeLabel = "Прямая";
  let matRate = 580;
  let matLabel = "Пластик";
  let styleLabel = "Минимализм";

  const lenRange = document.getElementById("lenRange");
  const lenVal = document.getElementById("lenVal");
  const estTotal = document.getElementById("estTotal");
  const estMeta = document.getElementById("estMeta");

  function recalc() {
    const len = parseFloat(lenRange ? lenRange.value : "3.2") || 3.2;
    if (lenVal) lenVal.textContent = `${len.toFixed(1)} м.п.`;
    const sum = Math.round((matRate * len * shapeMult) / 10) * 10;
    if (estTotal) estTotal.textContent = `от ${sum.toLocaleString("ru-RU")} BYN`;
    if (estMeta) estMeta.textContent = `${shapeLabel} · ${matLabel} · ${styleLabel} · ${len.toFixed(1)} м.п.`;
  }

  document.querySelectorAll("#shapeRow .pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#shapeRow .pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      shapeMult = parseFloat(btn.dataset.shape) || 1;
      shapeLabel = btn.dataset.label || "Прямая";
      recalc();
    });
  });

  function selectMat(matKey) {
    document.querySelectorAll("#matRow .pill").forEach((b) => {
      const match = b.dataset.mat === matKey;
      b.classList.toggle("active", match);
      if (match) {
        matRate = Number(b.dataset.rate) || 580;
        matLabel = b.dataset.label || "Пластик";
      }
    });
    recalc();
  }

  document.querySelectorAll("#matRow .pill").forEach((btn) => {
    btn.addEventListener("click", () => selectMat(btn.dataset.mat));
  });

  document.querySelectorAll("[data-pick-mat]").forEach((card) => {
    card.addEventListener("click", () => {
      selectMat(card.dataset.pickMat);
      document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll("#styleRow .pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#styleRow .pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      styleLabel = btn.dataset.style || "Минимализм";
      recalc();
    });
  });

  lenRange?.addEventListener("input", recalc);

  const estForm = document.getElementById("estForm");
  const estMsg = document.getElementById("estMsg");
  estForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName")?.value.trim();
    const phone = document.getElementById("cPhone")?.value.trim();
    if (!name || !phone) {
      if (estMsg) estMsg.textContent = "Укажите имя и телефон для связи.";
      return;
    }
    if (estMsg) estMsg.textContent = `Заявка принята (${estMeta?.textContent || ""}). Перезвоним на ${phone}.`;
    estForm.reset();
  });

  const navToggle = document.getElementById("navToggle");
  const mobDrawer = document.getElementById("mobDrawer");
  navToggle?.addEventListener("click", () => {
    const open = mobDrawer?.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(Boolean(open)));
    mobDrawer?.setAttribute("aria-hidden", String(!open));
  });
  mobDrawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    mobDrawer.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }));

  recalc();
})();
