"use strict";

// Menú móvil
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

// Año automático en el pie
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

// Contadores animados (inicio)
const counters = document.querySelectorAll("[data-count]");
if (counters.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach((c) => io.observe(c));
}

// Filtro de clases por tipo (clases.html)
const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
const rows = document.querySelectorAll("tbody tr[data-type]");
const filterStatus = document.getElementById("filter-status");
if (filterBtns.length && rows.length) {
  filterBtns.forEach((btn) => btn.addEventListener("click", () => {
    filterBtns.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    const f = btn.dataset.filter;
    let visible = 0;
    rows.forEach((row) => {
      const show = f === "todas" || row.dataset.type === f;
      row.hidden = !show;
      if (show) visible++;
    });
    if (filterStatus) filterStatus.textContent = `Mostrando ${visible} clase${visible === 1 ? "" : "s"}${f === "todas" ? "" : " de tipo " + f}.`;
  }));
}

// Calculadora de IMC sencilla (precios.html)
const imcForm = document.getElementById("imc-form");
if (imcForm) {
  imcForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const peso = parseFloat(document.getElementById("peso").value);
    const alturaCm = parseFloat(document.getElementById("altura").value);
    const out = document.getElementById("imc-result");
    if (!peso || !alturaCm || peso < 30 || peso > 300 || alturaCm < 100 || alturaCm > 250) {
      out.textContent = "Introduce un peso (30–300 kg) y una altura (100–250 cm) válidos.";
      return;
    }
    const imc = peso / Math.pow(alturaCm / 100, 2);
    let rango = "obesidad";
    if (imc < 18.5) rango = "bajo peso";
    else if (imc < 25) rango = "peso saludable";
    else if (imc < 30) rango = "sobrepeso";
    out.innerHTML = `Tu IMC estimado es <strong>${imc.toFixed(1)}</strong> (${rango}). Es solo una referencia general, no un diagnóstico.`;
  });
}

// Validación del formulario de contacto (contacto.html)
const form = document.getElementById("contact-form");
if (form) {
  const fields = {
    nombre: { el: document.getElementById("nombre"), test: (v) => v.trim().length >= 2, msg: "Escribe tu nombre (mínimo 2 caracteres)." },
    email: { el: document.getElementById("email"), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: "Escribe un correo válido, por ejemplo nombre@ejemplo.com." },
    objetivo: { el: document.getElementById("objetivo"), test: (v) => v !== "", msg: "Elige un objetivo." },
    mensaje: { el: document.getElementById("mensaje"), test: (v) => v.trim().length >= 10, msg: "Cuéntanos un poco más (mínimo 10 caracteres)." },
  };
  const showError = (key, show) => {
    const { el, msg } = fields[key];
    const err = document.getElementById("error-" + key);
    if (err) err.textContent = show ? msg : "";
    el.setAttribute("aria-invalid", String(show));
  };
  Object.entries(fields).forEach(([key, f]) => {
    f.el.addEventListener("blur", () => showError(key, !f.test(f.el.value)));
    f.el.addEventListener("input", () => showError(key, false));
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstBad = null;
    Object.entries(fields).forEach(([key, f]) => {
      const ok = f.test(f.el.value);
      showError(key, !ok);
      if (!ok && !firstBad) firstBad = f.el;
    });
    const success = document.getElementById("form-success");
    if (firstBad) { success.classList.remove("show"); firstBad.focus(); return; }
    const nombre = fields.nombre.el.value.trim().split(" ")[0];
    success.textContent = `¡Gracias, ${nombre}! Tu mensaje de práctica se ha validado correctamente. Esto es una demo: no se ha enviado ni guardado ningún dato.`;
    success.classList.add("show");
    form.reset();
    success.focus();
  });
}
