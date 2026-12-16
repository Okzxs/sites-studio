(function () {
  "use strict";

  /* Mobile Drawer */
  const navToggle = document.getElementById("navToggle");
  const mobDrawer = document.getElementById("mobDrawer");
  if (navToggle && mobDrawer) {
    const toggle = (open) => {
      mobDrawer.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      mobDrawer.setAttribute("aria-hidden", String(!open));
    };
    navToggle.addEventListener("click", () => toggle(!mobDrawer.classList.contains("open")));
    mobDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
  }

  /* Hero Showcase Tabs */
  const heroPhoto = document.getElementById("heroPhoto");
  const heroCap = document.getElementById("heroCap");
  document.getElementById("heroTabs")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".sh-tab");
    if (!btn) return;
    document.querySelectorAll("#heroTabs .sh-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    if (heroPhoto) {
      heroPhoto.src = btn.dataset.img || "img/kitchen-1.jpg";
      heroPhoto.alt = btn.dataset.alt || "";
    }
    if (heroCap) heroCap.textContent = btn.dataset.cap || "";
  });

  /* Calculator */
  const state = {
    kind: "kitchen",
    kindName: "Кухня на заказ",
    rate: 980,
    len: 3.2,
    mult: 1.22,
    matName: "МДФ крашеный / пленочный",
    disc: 0,
    discLabel: "Стандарт"
  };

  const lenRange = document.getElementById("lenRange");
  const lenVal = document.getElementById("lenVal");
  const totalOut = document.getElementById("totalOut");
  const instOut = document.getElementById("instOut");
  const sumKind = document.getElementById("sumKind");
  const sumMat = document.getElementById("sumMat");
  const sumDisc = document.getElementById("sumDisc");
  const giftRow = document.getElementById("giftRow");

  function fmt(n) {
    return `${Math.round(n).toLocaleString("ru-RU").replace(/\u00A0/g, " ")} BYN`;
  }

  function recalc() {
    const raw = state.len * state.rate * state.mult * (1 - state.disc);
    const total = Math.round(raw / 10) * 10;
    const perMonth = Math.round(total / 6);

    if (lenVal) lenVal.textContent = `${state.len.toFixed(1)} м`;
    if (totalOut) totalOut.textContent = `от ${fmt(total)}`;
    if (instOut) instOut.textContent = `Рассрочка 0% на 6 мес.: ${fmt(perMonth)} / мес.`;
    if (sumKind) sumKind.textContent = `${state.kindName} · ${state.len.toFixed(1)} м`;
    if (sumMat) sumMat.textContent = state.matName;
    if (sumDisc) sumDisc.textContent = state.discLabel;
    if (giftRow) giftRow.hidden = state.kind !== "kitchen";
  }

  document.getElementById("kindRow")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".opt-btn");
    if (!btn) return;
    document.querySelectorAll("#kindRow .opt-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.kind = btn.dataset.kind;
    state.rate = Number(btn.dataset.rate || 980);
    state.kindName = btn.dataset.name;
    recalc();
  });

  document.getElementById("matRow")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".opt-btn");
    if (!btn) return;
    document.querySelectorAll("#matRow .opt-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.mult = Number(btn.dataset.mult || 1);
    state.matName = btn.dataset.mat;
    recalc();
  });

  document.getElementById("discRow")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".opt-btn");
    if (!btn) return;
    document.querySelectorAll("#discRow .opt-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.disc = Number(btn.dataset.disc || 0);
    state.discLabel = btn.dataset.dlabel;
    recalc();
  });

  lenRange?.addEventListener("input", () => {
    state.len = Number(lenRange.value || 3.2);
    recalc();
  });

  recalc();

  /* Demo Form */
  const aovaForm = document.getElementById("aovaForm");
  const clientPhone = document.getElementById("clientPhone");
  const aovaMsg = document.getElementById("aovaMsg");
  aovaForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = (clientPhone?.value || "").trim();
    if (!aovaMsg) return;
    if (phone.length < 7) {
      aovaMsg.className = "form-msg err";
      aovaMsg.textContent = "Укажите номер телефона для связи.";
      return;
    }
    aovaMsg.className = "form-msg ok";
    aovaMsg.textContent = `Заявка принята (демо): ${state.kindName} (${state.len.toFixed(1)} м), ${totalOut?.textContent}. После запуска уйдет в Viber и на aova-kupe@mail.ru.`;
    aovaForm.reset();
  });
})();
