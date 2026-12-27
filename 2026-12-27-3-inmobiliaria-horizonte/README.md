# Horizonte · Inmobiliaria ficticia

Sitio web completo de práctica, original y ficticio, creado como escaparate de
diseño y desarrollo web. La inmobiliaria «Horizonte», sus viviendas, precios,
barrios, cifras y testimonios son inventados: no hay datos personales, correos,
teléfonos reales, marcas ni direcciones exactas.

## Descripción visual del diseño

Sin imágenes externas: toda la parte visual se construye con CSS.

- **Paleta:** azul marino profundo (`#0b2545`) y azul medio (`#1766a6`) como
  colores principales, celeste (`#5aa9d6`) de acento, gris azulado para textos
  secundarios y fondos, y un toque cálido dorado en el «sol» de las
  ilustraciones. Transmite confianza, calma y profesionalidad.
- **Tipografía:** pila de fuentes del sistema (rápida y legible), titulares
  grandes con tracking ajustado y etiquetas en mayúsculas con tracking amplio.
- **Portada:** hero a pantalla con degradado azul, composición CSS de edificios
  con ventanas iluminadas y sol, tarjeta flotante de vivienda destacada,
  buscador visual en tarjeta blanca (tipo, precio, habitaciones) y cifras.
- **Secciones:** viviendas destacadas, servicios en 4 tarjetas numeradas,
  calculadora de hipoteca interactiva, testimonios ficticios sobre fondo
  oscuro, banda de llamada a la acción y pie completo con 4 columnas.
- **Tarjetas de vivienda:** cabecera ilustrada con degradado y skyline CSS
  (tres tonos: azul, gris y celeste), distintivo de tipo, barrio, precio
  destacado y especificaciones (habitaciones, baños, m²), con elevación al
  pasar el ratón.
- **Páginas interiores pulidas:** cabeceras con degradado, barra de filtros
  flotante en el catálogo, ficha de detalle con galería CSS, panel lateral
  fijo con precio y calculadora, viviendas relacionadas, página «Nosotros»
  con cifras y valores, contacto con formulario validado y página 404 propia.
- **Responsive y accesibilidad:** menú móvil con botón hamburguesa, rejillas
  que se adaptan a móvil, enlace «saltar al contenido», focos visibles,
  etiquetas ARIA y respeto a `prefers-reduced-motion`.

## Tecnologías

- Python con **FastAPI** (rutas y servidor)
- **Jinja2** (plantillas HTML con herencia)
- CSS propio responsive (sin frameworks ni imágenes externas)
- JavaScript vanilla (menú móvil y calculadora de hipoteca)

## Estructura

```
2026-12-27-3-inmobiliaria-horizonte/
├── main.py               # Aplicación FastAPI: rutas HTML y formulario
├── datos.py              # Viviendas ficticias en memoria y filtros
├── requirements.txt      # Dependencias
├── templates/
│   ├── base.html         # Cabecera, navegación y pie comunes
│   ├── index.html        # Inicio: hero, buscador, destacadas, servicios…
│   ├── viviendas.html    # Catálogo con filtros
│   ├── detalle.html      # Ficha de vivienda + calculadora
│   ├── nosotros.html     # Historia ficticia, cifras y valores
│   ├── contacto.html     # Formulario con confirmación
│   ├── 404.html          # Página no encontrada
│   └── _tarjeta.html     # Tarjeta de vivienda reutilizable
└── static/
    ├── css/styles.css    # Diseño completo
    └── js/main.js        # Menú móvil y calculadora de hipoteca
```

## Cómo ejecutarlo

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

Después abre <http://127.0.0.1:8000> en el navegador.

## Páginas y rutas

| Ruta | Descripción |
| --- | --- |
| `GET /` | Inicio con hero, buscador, destacadas, servicios, calculadora y testimonios |
| `GET /viviendas` | Catálogo completo (9 viviendas ficticias) |
| `GET /viviendas?tipo=piso&precio_max=250000&habitaciones_min=3` | Catálogo filtrado por tipo, precio máximo y habitaciones |
| `GET /viviendas/{id}` | Ficha de detalle con características, calculadora y relacionadas |
| `GET /nosotros` | Historia ficticia, cifras y valores |
| `GET /contacto` | Formulario de contacto |
| `POST /contacto` | Valida y guarda el mensaje en memoria; muestra confirmación |

Los mensajes de contacto se guardan solo en memoria y se pierden al reiniciar
el servidor. La calculadora es orientativa y no constituye una oferta
financiera.
