"use strict";

// Año automático en el pie
document.querySelectorAll("[data-anio]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Menú móvil
const botonMenu = document.querySelector(".menu-boton");
const menu = document.getElementById("menu");
if (botonMenu && menu) {
  botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
  });
}

// Campo de estrellas animado en la portada
const lienzo = document.getElementById("estrellas");
if (lienzo && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = lienzo.getContext("2d");
  let estrellas = [];

  function dimensionar() {
    lienzo.width = lienzo.offsetWidth;
    lienzo.height = lienzo.offsetHeight;
    const cantidad = Math.min(220, Math.floor((lienzo.width * lienzo.height) / 9000));
    estrellas = Array.from({ length: cantidad }, () => ({
      x: Math.random() * lienzo.width,
      y: Math.random() * lienzo.height,
      r: Math.random() * 1.6 + 0.4,
      fase: Math.random() * Math.PI * 2,
      velocidad: 0.008 + Math.random() * 0.02,
    }));
  }

  function dibujar() {
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    for (const e of estrellas) {
      e.fase += e.velocidad;
      const brillo = 0.45 + Math.abs(Math.sin(e.fase)) * 0.55;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 248, 220, ${brillo})`;
      ctx.fill();
    }
    requestAnimationFrame(dibujar);
  }

  dimensionar();
  window.addEventListener("resize", dimensionar);
  dibujar();
}

// Filtro de actividades
const filtros = document.querySelectorAll(".filtro");
const actividades = document.querySelectorAll(".actividad");
const sinResultados = document.getElementById("sin-resultados");
filtros.forEach((filtro) => {
  filtro.addEventListener("click", () => {
    filtros.forEach((f) => f.classList.remove("activo"));
    filtro.classList.add("activo");
    const tipo = filtro.dataset.filtro;
    let visibles = 0;
    actividades.forEach((actividad) => {
      const mostrar = tipo === "todas" || actividad.dataset.tipo === tipo;
      actividad.hidden = !mostrar;
      if (mostrar) visibles += 1;
    });
    if (sinResultados) sinResultados.hidden = visibles > 0;
  });
});

// Galería: ventana modal con la escena en grande
const modal = document.getElementById("modal");
if (modal) {
  const escenaModal = document.getElementById("modal-escena");
  const tituloModal = document.getElementById("modal-titulo");
  const textoModal = document.getElementById("modal-texto");
  const botonCerrar = document.getElementById("modal-cerrar");
  let ultimoFoco = null;

  document.querySelectorAll(".escena").forEach((escena) => {
    escena.addEventListener("click", () => {
      ultimoFoco = escena;
      const claseEscena = [...escena.classList].find((c) => c.startsWith("escena-"));
      escenaModal.className = "modal-escena " + claseEscena;
      tituloModal.textContent = escena.dataset.titulo;
      textoModal.textContent = escena.dataset.texto;
      modal.hidden = false;
      botonCerrar.focus();
    });
  });

  function cerrarModal() {
    modal.hidden = true;
    if (ultimoFoco) ultimoFoco.focus();
  }
  botonCerrar.addEventListener("click", cerrarModal);
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) cerrarModal();
  });
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !modal.hidden) cerrarModal();
  });
}

// Formulario de reserva (práctica: no envía datos)
const formulario = document.getElementById("form-reserva");
if (formulario) {
  const mensaje = document.getElementById("form-mensaje");
  const campoFecha = document.getElementById("fecha");
  const campoActividad = document.getElementById("actividad");

  // La fecha mínima es hoy
  campoFecha.min = new Date().toISOString().split("T")[0];

  // Preselecciona la actividad si se llega desde actividades.html?actividad=...
  const actividadPedida = new URLSearchParams(window.location.search).get("actividad");
  if (actividadPedida && [...campoActividad.options].some((o) => o.value === actividadPedida)) {
    campoActividad.value = actividadPedida;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const datos = new FormData(formulario);
    const nombre = String(datos.get("nombre") || "").trim();
    const correo = String(datos.get("correo") || "").trim();
    const actividad = campoActividad.options[campoActividad.selectedIndex].text;
    const fecha = String(datos.get("fecha") || "");
    const personas = Number(datos.get("personas"));

    function fallar(texto) {
      mensaje.textContent = texto;
      mensaje.className = "form-mensaje error";
    }

    if (nombre.length < 2) return fallar("Escribe tu nombre para poder reservar.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return fallar("Revisa el correo electrónico: no parece válido.");
    if (!campoActividad.value) return fallar("Elige una actividad de la lista.");
    if (!fecha || fecha < campoFecha.min) return fallar("Elige una fecha a partir de hoy.");
    if (!Number.isInteger(personas) || personas < 1 || personas > 10) {
      return fallar("El número de personas debe estar entre 1 y 10.");
    }

    const fechaLegible = new Date(fecha + "T12:00:00").toLocaleDateString("es-ES", {
      weekday: "long", day: "numeric", month: "long",
    });
    mensaje.textContent = `¡Gracias, ${nombre}! Tu plaza para «${actividad}» el ${fechaLegible} (${personas} persona${personas > 1 ? "s" : ""}) queda registrada en esta práctica.`;
    mensaje.className = "form-mensaje ok";
    formulario.reset();
    campoFecha.min = new Date().toISOString().split("T")[0];
  });
}
