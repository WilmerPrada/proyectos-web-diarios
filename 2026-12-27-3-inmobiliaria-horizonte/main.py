"""Inmobiliaria Horizonte — sitio web de práctica con FastAPI + Jinja2.

Proyecto ficticio y original. No contiene datos personales ni reales.
Ejecución local:
    pip install -r requirements.txt
    uvicorn main:app --reload
"""

from pathlib import Path

from fastapi import FastAPI, Form, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from datos import TIPOS, VIVIENDAS, filtrar_viviendas, obtener_vivienda

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="Inmobiliaria Horizonte",
    description="Sitio de práctica ficticio creado con FastAPI y Jinja2.",
)

app.mount("/static", StaticFiles(directory=BASE_DIR / "static"), name="static")
templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))

# Mensajes del formulario de contacto guardados solo en memoria.
# Se pierden al reiniciar el servidor: es intencionado en este ejercicio.
MENSAJES: list[dict] = []


def formato_precio(valor: int) -> str:
    """Formatea un precio en euros con separador de miles en español."""
    return f"{valor:,.0f} €".replace(",", ".")


templates.env.filters["precio"] = formato_precio
templates.env.globals["tipos"] = TIPOS


@app.get("/", response_class=HTMLResponse)
async def inicio(request: Request):
    destacadas = [v for v in VIVIENDAS if v["destacada"]]
    return templates.TemplateResponse(
        request,
        "index.html",
        {"destacadas": destacadas, "total": len(VIVIENDAS), "pagina": "inicio"},
    )


@app.get("/viviendas", response_class=HTMLResponse)
async def viviendas(
    request: Request,
    tipo: str | None = None,
    precio_max: int | None = None,
    habitaciones_min: int | None = None,
):
    # Solo aceptamos tipos conocidos; cualquier otro valor se ignora.
    tipo_valido = tipo if tipo in TIPOS else None
    resultados = filtrar_viviendas(tipo_valido, precio_max, habitaciones_min)
    return templates.TemplateResponse(
        request,
        "viviendas.html",
        {
            "viviendas": resultados,
            "tipo": tipo_valido or "",
            "precio_max": precio_max or "",
            "habitaciones_min": habitaciones_min or "",
            "pagina": "viviendas",
        },
    )


@app.get("/viviendas/{vivienda_id}", response_class=HTMLResponse)
async def detalle_vivienda(request: Request, vivienda_id: int):
    vivienda = obtener_vivienda(vivienda_id)
    if vivienda is None:
        return templates.TemplateResponse(
            request,
            "404.html",
            {"pagina": "viviendas"},
            status_code=404,
        )
    relacionadas = [
        v for v in VIVIENDAS if v["tipo"] == vivienda["tipo"] and v["id"] != vivienda_id
    ][:3]
    return templates.TemplateResponse(
        request,
        "detalle.html",
        {"vivienda": vivienda, "relacionadas": relacionadas, "pagina": "viviendas"},
    )


@app.get("/nosotros", response_class=HTMLResponse)
async def nosotros(request: Request):
    return templates.TemplateResponse(request, "nosotros.html", {"pagina": "nosotros"})


@app.get("/contacto", response_class=HTMLResponse)
async def contacto(request: Request):
    return templates.TemplateResponse(
        request,
        "contacto.html",
        {"pagina": "contacto", "enviado": False, "errores": []},
    )


@app.post("/contacto", response_class=HTMLResponse)
async def enviar_contacto(
    request: Request,
    nombre: str = Form(...),
    email: str = Form(...),
    asunto: str = Form("Consulta general"),
    mensaje: str = Form(...),
):
    errores = []
    if len(nombre.strip()) < 2:
        errores.append("Escribe tu nombre (mínimo 2 caracteres).")
    if "@" not in email or "." not in email.split("@")[-1]:
        errores.append("Escribe un correo electrónico válido.")
    if len(mensaje.strip()) < 10:
        errores.append("El mensaje debe tener al menos 10 caracteres.")

    if errores:
        return templates.TemplateResponse(
            request,
            "contacto.html",
            {
                "pagina": "contacto",
                "enviado": False,
                "errores": errores,
                "datos": {"nombre": nombre, "email": email, "asunto": asunto, "mensaje": mensaje},
            },
            status_code=422,
        )

    MENSAJES.append(
        {
            "nombre": nombre.strip(),
            "email": email.strip(),
            "asunto": asunto.strip(),
            "mensaje": mensaje.strip(),
        }
    )
    return templates.TemplateResponse(
        request,
        "contacto.html",
        {"pagina": "contacto", "enviado": True, "errores": [], "nombre": nombre.strip()},
    )


@app.exception_handler(404)
async def no_encontrado(request: Request, exc):
    return templates.TemplateResponse(
        request, "404.html", {"pagina": ""}, status_code=404
    )
