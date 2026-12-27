"""Brasa Verde — restaurante ficticio de práctica.

Aplicación Flask original creada como escaparate de diseño web.
Sin datos reales: platos, precios, testimonios y contacto son inventados.
"""
from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

# Reservas guardadas solo en memoria (práctica, sin base de datos)
reservas = []

PLATOS = [
    {"nombre": "Ensalada de huerta templada", "descripcion": "Verduras asadas, hojas verdes, queso suave y vinagreta de hierbas.", "precio": "11,50 €", "categoria": "entrantes", "etiqueta": "De temporada"},
    {"nombre": "Croquetas de boletus", "descripcion": "Cremosas por dentro, doradas por fuera, con alioli ligero de ajo asado.", "precio": "10,00 €", "categoria": "entrantes", "etiqueta": "Favorito"},
    {"nombre": "Sopa de calabaza y jengibre", "descripcion": "Calabaza asada, jengibre fresco y semillas tostadas.", "precio": "9,50 €", "categoria": "entrantes", "etiqueta": "Vegano"},
    {"nombre": "Berenjena a la brasa", "descripcion": "Berenjena ahumada, yogur especiado, granada y pan crujiente.", "precio": "13,00 €", "categoria": "principales", "etiqueta": "Firma de la casa"},
    {"nombre": "Arroz meloso de verduras", "descripcion": "Arroz cremoso con verduras de mercado y aceite de hierbas.", "precio": "16,50 €", "categoria": "principales", "etiqueta": "Para compartir"},
    {"nombre": "Pollo de corral al carbón", "descripcion": "Marinado en limón y romero, con patatas rústicas y jugo de asado.", "precio": "18,00 €", "categoria": "principales", "etiqueta": "A la brasa"},
    {"nombre": "Pescado del día a la parrilla", "descripcion": "Según mercado, con verduras salteadas y salsa verde.", "precio": "21,00 €", "categoria": "principales", "etiqueta": "Del día"},
    {"nombre": "Tarta de queso al horno", "descripcion": "Textura cremosa, base de galleta y compota de fruta de temporada.", "precio": "7,50 €", "categoria": "postres", "etiqueta": "Casero"},
    {"nombre": "Chocolate, aceite y sal", "descripcion": "Ganache de chocolate negro, aceite de oliva suave y escamas de sal.", "precio": "8,00 €", "categoria": "postres", "etiqueta": "Intenso"},
    {"nombre": "Fruta asada con helado", "descripcion": "Fruta de temporada a la brasa con helado artesano de vainilla.", "precio": "7,00 €", "categoria": "postres", "etiqueta": "Ligero"},
]

TESTIMONIOS = [
    {"texto": "Un sitio precioso y una cocina que sabe a huerta y a fuego lento. Volveremos seguro.", "autor": "Lucía M.", "detalle": "Cena de aniversario"},
    {"texto": "La berenjena a la brasa es de otro nivel. Servicio cercano sin ser pesado.", "autor": "Diego R.", "detalle": "Comida con amigos"},
    {"texto": "Reservé para el equipo y todo fue fácil: mesa lista, carta clara y postres increíbles.", "autor": "Carmen S.", "detalle": "Reserva de grupo"},
]


@app.route("/")
def inicio():
    destacados = [p for p in PLATOS if p["etiqueta"] in ("Firma de la casa", "A la brasa", "Casero")]
    return render_template("index.html", destacados=destacados, testimonios=TESTIMONIOS)


@app.route("/carta")
def carta():
    return render_template("carta.html", platos=PLATOS)


@app.route("/nosotros")
def nosotros():
    return render_template("nosotros.html", testimonios=TESTIMONIOS)


@app.route("/reserva", methods=["GET", "POST"])
def reserva():
    confirmacion = None
    errores = []
    if request.method == "POST":
        nombre = request.form.get("nombre", "").strip()
        fecha = request.form.get("fecha", "").strip()
        hora = request.form.get("hora", "").strip()
        personas = request.form.get("personas", "").strip()
        notas = request.form.get("notas", "").strip()
        if not nombre:
            errores.append("Indica tu nombre.")
        if not fecha:
            errores.append("Elige una fecha.")
        if not hora:
            errores.append("Elige una hora.")
        if not personas or not personas.isdigit() or not (1 <= int(personas) <= 12):
            errores.append("El número de personas debe estar entre 1 y 12.")
        if not errores:
            nueva = {"nombre": nombre, "fecha": fecha, "hora": hora,
                     "personas": int(personas), "notas": notas,
                     "codigo": f"BV-{len(reservas) + 1:04d}"}
            reservas.append(nueva)
            confirmacion = nueva
    return render_template("reserva.html", confirmacion=confirmacion, errores=errores)


@app.route("/contacto")
def contacto():
    return render_template("contacto.html")


@app.errorhandler(404)
def no_encontrado(error):
    return render_template("404.html"), 404


if __name__ == "__main__":
    app.run(debug=True, port=5000)
