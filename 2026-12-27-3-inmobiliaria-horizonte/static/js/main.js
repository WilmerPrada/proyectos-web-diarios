"use strict";

/* Menú móvil accesible */
(function initMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
})();

/* Calculadora de hipoteca sencilla (cuota mensual con interés compuesto).
   Se activa en cualquier bloque [data-calculator]: inicio y detalle. */
(function initCalculators() {
  const euros = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

  document.querySelectorAll("[data-calculator]").forEach((box) => {
    const inputs = {};
    const outputs = {};
    box.querySelectorAll("[data-input]").forEach((el) => { inputs[el.dataset.input] = el; });
    box.querySelectorAll("[data-out]").forEach((el) => { outputs[el.dataset.out] = el; });
    const result = box.querySelector("[data-result]");
    if (!inputs.precio || !result) return;

    function update() {
      const precio = Number(inputs.precio.value);
      const entradaPct = Number(inputs.entrada.value);
      const plazoAnios = Number(inputs.plazo.value);
      const interesAnual = Number(inputs.interes.value);

      if (outputs.precio) outputs.precio.textContent = euros.format(precio);
      if (outputs.entrada) outputs.entrada.textContent = entradaPct + "%";
      if (outputs.plazo) outputs.plazo.textContent = plazoAnios + " años";
      if (outputs.interes) outputs.interes.textContent = interesAnual.toFixed(1).replace(".", ",") + "%";

      const principal = precio * (1 - entradaPct / 100);
      const meses = plazoAnios * 12;
      const i = interesAnual / 100 / 12;
      const cuota = i === 0
        ? principal / meses
        : (principal * i) / (1 - Math.pow(1 + i, -meses));

      result.textContent = euros.format(cuota) + " / mes";
    }

    Object.values(inputs).forEach((el) => el.addEventListener("input", update));
    update();
  });
})();
