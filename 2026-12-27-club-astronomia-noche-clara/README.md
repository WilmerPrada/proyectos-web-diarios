# Noche Clara — Club de astronomía

Proyecto de práctica creado el 27 de diciembre de 2026 (reto libre de domingo).

Sitio web ficticio y completo para un club de astronomía, con varias páginas
enlazadas entre sí mediante navegación común y enlaces internos:

- `index.html` — Inicio con campo de estrellas animado, servicios y testimonios
- `actividades.html` — Programa con filtro por tipo (observaciones, talleres, salidas)
- `galeria.html` — Escenas del cielo dibujadas solo con CSS y ventana modal
- `articulo.html` — Guía del cielo de diciembre con índice interno
- `contacto.html` — Formulario de reserva con validación en JavaScript

## Estructura

```
2026-12-27-club-astronomia-noche-clara/
├── index.html
├── actividades.html
├── galeria.html
├── articulo.html
├── contacto.html
├── css/
│   └── estilos.css
├── js/
│   └── app.js
└── README.md
```

## Tecnologías

- HTML5 semántico con accesibilidad básica (salto al contenido, foco visible,
  `aria-current`, modal con cierre por teclado)
- CSS responsive con variables, grid y escenas ilustradas con gradientes
- JavaScript sin dependencias: menú móvil, estrellas en `canvas`, filtro de
  actividades, modal de galería y validación del formulario

## Cómo verlo

Abre `index.html` en el navegador y navega entre páginas con el menú.
No necesita servidor ni instalación.
