"""Datos ficticios en memoria para la inmobiliaria Horizonte.

Todas las viviendas, precios y barrios son inventados con fines de práctica.
No contienen direcciones reales exactas ni datos personales.
"""

VIVIENDAS = [
    {
        "id": 1,
        "titulo": "Piso luminoso con terraza",
        "tipo": "piso",
        "precio": 245000,
        "habitaciones": 3,
        "banos": 2,
        "metros": 92,
        "barrio": "Barrio del Mirador",
        "descripcion": "Salón amplio con salida a terraza, cocina equipada y dormitorio principal con armario empotrado. Ideal para quien busca luz natural y una zona tranquila.",
        "caracteristicas": ["Terraza", "Ascensor", "Calefacción central", "Armarios empotrados"],
        "destacada": True,
        "tono": "azul",
    },
    {
        "id": 2,
        "titulo": "Ático con vistas abiertas",
        "tipo": "atico",
        "precio": 389000,
        "habitaciones": 3,
        "banos": 2,
        "metros": 110,
        "barrio": "Zona Alta Serena",
        "descripcion": "Ático con gran terraza, vistas despejadas y distribución en dos ambientes. Perfecto para disfrutar del exterior sin salir de casa.",
        "caracteristicas": ["Gran terraza", "Vistas abiertas", "Plaza de garaje", "Trastero"],
        "destacada": True,
        "tono": "gris",
    },
    {
        "id": 3,
        "titulo": "Casa adosada con jardín",
        "tipo": "casa",
        "precio": 425000,
        "habitaciones": 4,
        "banos": 3,
        "metros": 158,
        "barrio": "Residencial Los Álamos",
        "descripcion": "Vivienda en dos plantas con jardín privado, porche y espacio extra para despacho o sala de juegos.",
        "caracteristicas": ["Jardín privado", "Porche", "Garaje doble", "Despacho"],
        "destacada": True,
        "tono": "celeste",
    },
    {
        "id": 4,
        "titulo": "Estudio funcional junto al parque",
        "tipo": "estudio",
        "precio": 118000,
        "habitaciones": 1,
        "banos": 1,
        "metros": 42,
        "barrio": "Barrio del Parque Norte",
        "descripcion": "Estudio práctico y bien aprovechado, pensado como primera vivienda o inversión de alquiler de larga estancia.",
        "caracteristicas": ["Amueblado", "Cocina abierta", "Muy luminoso"],
        "destacada": False,
        "tono": "gris",
    },
    {
        "id": 5,
        "titulo": "Piso familiar cerca de servicios",
        "tipo": "piso",
        "precio": 198000,
        "habitaciones": 3,
        "banos": 1,
        "metros": 84,
        "barrio": "Barrio de la Estación Vieja",
        "descripcion": "Distribución clásica con pasillo distribuidor, cocina con tendedero y salón-comedor para reuniones familiares.",
        "caracteristicas": ["Tendedero", "Ascensor", "Zona de servicios"],
        "destacada": False,
        "tono": "azul",
    },
    {
        "id": 6,
        "titulo": "Dúplex moderno con patio interior",
        "tipo": "duplex",
        "precio": 312000,
        "habitaciones": 3,
        "banos": 2,
        "metros": 121,
        "barrio": "Barrio Nuevo Horizonte",
        "descripcion": "Dúplex de líneas actuales con patio interior que aporta luz a toda la vivienda y separa zona de día y de noche.",
        "caracteristicas": ["Patio interior", "Dos plantas", "Aire acondicionado"],
        "destacada": False,
        "tono": "celeste",
    },
    {
        "id": 7,
        "titulo": "Casa independiente con huerto",
        "tipo": "casa",
        "precio": 365000,
        "habitaciones": 4,
        "banos": 2,
        "metros": 175,
        "barrio": "Entorno Rural de la Vega",
        "descripcion": "Casa con parcela, pequeño huerto y porche orientado al atardecer. Para quien prioriza espacio y calma.",
        "caracteristicas": ["Parcela", "Huerto", "Porche", "Chimenea"],
        "destacada": False,
        "tono": "gris",
    },
    {
        "id": 8,
        "titulo": "Piso reformado de dos dormitorios",
        "tipo": "piso",
        "precio": 176500,
        "habitaciones": 2,
        "banos": 1,
        "metros": 68,
        "barrio": "Barrio del Mercado Central",
        "descripcion": "Reforma reciente en cocina y baño, suelos nuevos y ventanas de doble acristalamiento. Listo para entrar a vivir.",
        "caracteristicas": ["Reformado", "Doble acristalamiento", "Listo para entrar"],
        "destacada": False,
        "tono": "azul",
    },
    {
        "id": 9,
        "titulo": "Ático dúplex con solárium",
        "tipo": "atico",
        "precio": 498000,
        "habitaciones": 4,
        "banos": 3,
        "metros": 142,
        "barrio": "Mirador de la Colina",
        "descripcion": "Vivienda singular con solárium privado, suite principal y cocina abierta al salón. Un capricho con mucho espacio exterior.",
        "caracteristicas": ["Solárium", "Suite principal", "Cocina abierta", "Garaje"],
        "destacada": False,
        "tono": "celeste",
    },
]

TIPOS = {
    "piso": "Piso",
    "atico": "Ático",
    "casa": "Casa",
    "estudio": "Estudio",
    "duplex": "Dúplex",
}


def obtener_vivienda(vivienda_id: int):
    """Devuelve la vivienda con ese id o None si no existe."""
    for vivienda in VIVIENDAS:
        if vivienda["id"] == vivienda_id:
            return vivienda
    return None


def filtrar_viviendas(tipo: str | None = None, precio_max: int | None = None, habitaciones_min: int | None = None):
    """Filtra por tipo, precio máximo y habitaciones mínimas."""
    resultado = VIVIENDAS
    if tipo:
        resultado = [v for v in resultado if v["tipo"] == tipo]
    if precio_max:
        resultado = [v for v in resultado if v["precio"] <= precio_max]
    if habitaciones_min:
        resultado = [v for v in resultado if v["habitaciones"] >= habitaciones_min]
    return resultado
