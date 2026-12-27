# Brasa Verde — Restaurante ficticio (Flask)

Sitio web completo de práctica, original y ficticio, creado como **escaparate de diseño web**: una portada cuidada y páginas interiores con el mismo acabado profesional, sin imágenes externas (todo el impacto visual se logra con CSS).

> Platos, precios, testimonios, dirección y horario son inventados. No contiene datos personales, correos, teléfonos reales, marcas ni secretos.

## Diseño visual

- **Paleta cálida verde/crema:** verde bosque (`#17301f`) y verde salvia como base, crema (`#faf3e3`) para fondos suaves, terracota (`#c96f3b`) para llamadas a la acción y dorado (`#d9a441`) como acento.
- **Portada (hero):** degradado verde con halos radiales dorado/salvia, titular fuerte («Donde la huerta se encuentra con la brasa»), doble llamada a la acción (reservar / ver carta), puntos de confianza y tarjeta de plato firma con plato ilustrado en CSS y leve rotación al pasar el ratón.
- **Secciones completas:** banda de cifras, platos destacados en tarjetas con insignia y precio, bloque «nuestra forma de cocinar», testimonios ficticios con estrellas, banda CTA de reserva y pie completo con navegación, horario y dirección ficticios.
- **Páginas interiores pulidas:** cada página abre con su propio hero verde con degradado, titular y entradilla; carta con tarjetas y filtros, nosotros con historia/valores/cifras, reserva con formulario en tarjeta y confirmación, contacto con tarjetas, mapa ilustrativo en CSS y preguntas frecuentes desplegables.
- **Tipografía:** titulares en sans geométrica del sistema (Trebuchet MS / Segoe UI) y cuerpo en serif (Georgia), sin fuentes externas.
- **Responsive y accesibilidad:** menú móvil con botón hamburguesa accesible (`aria-expanded`), rejillas que se adaptan a móvil, enlace «saltar al contenido», foco visible dorado, `aria-current` en la navegación, estados `aria-pressed` en filtros y respeto a `prefers-reduced-motion`.

## Páginas incluidas

| Ruta | Página | Qué contiene |
|---|---|---|
| `/` | Inicio | Hero, cifras, destacados, filosofía, testimonios y CTA |
| `/carta` | Carta | 10 platos ficticios con precios y filtro por categoría (entrantes, principales, postres) |
| `/nosotros` | Nosotros | Historia, valores, cifras y testimonios |
| `/reserva` | Reserva | Formulario funcional (GET y POST): guarda la reserva en memoria y muestra confirmación con código |
| `/contacto` | Contacto | Dirección/horario ficticios, mapa ilustrativo CSS y preguntas frecuentes |

Además incluye página 404 personalizada con la misma identidad visual.

## Tecnologías

- **Python 3 + Flask** (rutas, plantillas Jinja2 con herencia desde `base.html`, `url_for` en toda la navegación)
- **HTML5 semántico**, **CSS3** (variables, degradados, grid/flex, media queries) y **JavaScript vanilla** (menú móvil, filtro de carta, validación del formulario)

## Estructura

```
2026-12-27-2-restaurante-brasa-verde/
├── app.py                  # Aplicación Flask: rutas, datos ficticios y reservas en memoria
├── requirements.txt        # Dependencia: Flask
├── README.md
├── templates/
│   ├── base.html           # Cabecera, navegación común y pie completo
│   ├── index.html          # Inicio
│   ├── carta.html          # Carta con filtros
│   ├── nosotros.html       # Nosotros
│   ├── reserva.html        # Formulario + confirmación
│   ├── contacto.html       # Contacto y FAQ
│   └── 404.html            # Página no encontrada
└── static/
    ├── css/styles.css      # Diseño completo responsive
    └── js/main.js          # Menú móvil, filtro de carta y validación
```

## Cómo ejecutarlo

```bash
pip install -r requirements.txt
python app.py
```

Después abre `http://127.0.0.1:5000/` en el navegador.

Las reservas se guardan solo en memoria mientras el servidor está encendido (sin base de datos), como corresponde a una práctica.
