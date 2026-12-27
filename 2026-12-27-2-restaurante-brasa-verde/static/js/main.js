// Brasa Verde — interacciones de práctica: menú móvil, filtro de carta y validación.
(function () {
  "use strict";

  // 1) Menú móvil accesible
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-principal");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var abierto = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(abierto));
      toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2) Filtro de la carta por categoría
  var botones = document.querySelectorAll(".filter-btn");
  var platos = document.querySelectorAll("#lista-platos .dish-card");
  var estado = document.querySelector(".filter-status");
  if (botones.length && platos.length) {
    botones.forEach(function (boton) {
      boton.addEventListener("click", function () {
        var filtro = boton.getAttribute("data-filter");
        botones.forEach(function (b) {
          b.classList.toggle("is-active", b === boton);
          b.setAttribute("aria-pressed", String(b === boton));
        });
        var visibles = 0;
        platos.forEach(function (plato) {
          var mostrar = filtro === "todos" || plato.getAttribute("data-categoria") === filtro;
          plato.hidden = !mostrar;
          if (mostrar) visibles += 1;
        });
        if (estado) {
          estado.textContent = "Mostrando " + visibles + " plato" + (visibles === 1 ? "" : "s") +
            (filtro === "todos" ? " de toda la carta." : " de " + filtro + ".");
        }
      });
    });
  }

  // 3) Validación amable del formulario de reserva (el servidor también valida)
  var form = document.getElementById("form-reserva");
  if (form) {
    var fecha = document.getElementById("fecha");
    if (fecha) {
      var hoy = new Date();
      fecha.min = hoy.toISOString().slice(0, 10);
    }
    form.addEventListener("submit", function (e) {
      var error = form.querySelector(".form-error");
      var nombre = document.getElementById("nombre").value.trim();
      var hora = document.getElementById("hora").value;
      var personas = parseInt(document.getElementById("personas").value, 10);
      var mensaje = "";
      if (!nombre) mensaje = "Cuéntanos tu nombre para guardar la mesa.";
      else if (!fecha.value) mensaje = "Elige una fecha para tu reserva.";
      else if (!hora) mensaje = "Elige una hora de las disponibles.";
      else if (isNaN(personas) || personas < 1 || personas > 12) mensaje = "El número de personas debe estar entre 1 y 12.";
      if (mensaje) {
        e.preventDefault();
        if (error) error.textContent = mensaje;
      } else if (error) {
        error.textContent = "";
      }
    });
  }
})();
