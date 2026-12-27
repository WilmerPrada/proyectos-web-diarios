# Pulso — Gimnasio ficticio

Sitio web completo de práctica en español para un gimnasio inventado llamado **Pulso**. Es un escaparate de diseño y maquetación: todo el contenido (entrenadores, precios, testimonios, horario y dirección) es ficticio y original. No contiene datos personales, correos ni teléfonos reales, marcas ni código copiado.

## Descripción visual del diseño

Sin imágenes externas: todo el impacto visual se consigue con CSS (degradados, sombras y composición).

- **Paleta oscura y energética:** fondo azul casi negro (`#0b0f14`), superficies azul grisáceo (`#151e2b`), texto blanco suave, acento principal lima eléctrico (`#c8f542`) y acento secundario cian (`#22d3ee`). El lima se usa en llamadas a la acción, precios destacados, iconos y estados activos.
- **Hero impactante:** degradado diagonal oscuro con dos resplandores radiales (lima y cian), titular grande en negrita con una frase en lima, etiqueta superior («eyebrow»), doble llamada a la acción y tarjeta lateral con línea de pulso en CSS y contadores animados de cifras.
- **Tipografía:** pila del sistema (Inter / system-ui) con titulares grandes, interletraje ajustado y jerarquía clara de tamaños.
- **Componentes:** cabecera fija con desenfoque, logo con degradado lima→cian, tarjetas con borde, sombra y elevación al pasar el ratón, plan destacado con borde lima y distintivo «Más elegido», avatares de entrenadores como bloques con degradados de colores e iniciales, tablas con cabecera destacada y desplazamiento horizontal en móvil, y banda de llamada a la acción con degradado suave.
- **Secciones:** hero, clases destacadas, planes, testimonios ficticios, cifras animadas, horario filtrable, equipo, filosofía, comparativa de planes, calculadora de IMC, preguntas frecuentes, formulario de contacto y pie completo con navegación.
- **Responsive y accesibilidad:** rejillas que pasan de 3 a 2 y 1 columna, menú móvil desplegable, enlace «Saltar al contenido», foco visible, etiquetas ARIA, mensajes de estado con `aria-live` y respeto a `prefers-reduced-motion`.

## Páginas incluidas

| Página | Contenido |
| --- | --- |
| `index.html` | Inicio: hero, cifras animadas, clases destacadas, planes y testimonios ficticios |
| `clases.html` | Horario de clases con filtro por tipo en JavaScript |
| `entrenadores.html` | Equipo ficticio (6 perfiles) y filosofía del gimnasio |
| `precios.html` | Planes, tabla comparativa, calculadora de IMC y preguntas frecuentes |
| `contacto.html` | Formulario con validación en JavaScript y mensaje de confirmación en cliente (demo, no envía datos) |

Todas las páginas comparten navegación común y pie, con enlaces internos relativos.

## Estructura

```text
2026-12-27-4-gimnasio-pulso/
├── index.html
├── clases.html
├── entrenadores.html
├── precios.html
├── contacto.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── README.md
```

## Tecnologías

- HTML5 semántico
- CSS3 (variables, rejillas, flexbox, degradados, media queries)
- JavaScript sin dependencias: menú móvil, contadores animados, filtro de clases, calculadora de IMC y validación de formulario

## Cómo verlo

Opción 1: abre `index.html` directamente en el navegador.

Opción 2: sirve la carpeta con un servidor local:

```bash
cd 2026-12-27-4-gimnasio-pulso
python3 -m http.server 8000
```

Después visita `http://localhost:8000` en el navegador.
