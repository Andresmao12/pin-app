"""
PIN Numérico Sin Repetición — Flask Backend
"""

from flask import Flask, render_template, request, jsonify
from itertools import permutations
import math

app = Flask(__name__)


def calcular_teorico():
    total = math.perm(10, 4)
    pines_par = 5 * math.perm(9, 3)
    con_7 = total - math.perm(9, 4)
    return {
        "total": total,
        "pines_par": pines_par,
        "con_7": con_7,
    }


def generar_pines(digitos_str, filtro=None, valor_filtro=None):

    # Limpiamos y ordenamos
    digitos = sorted(set(digitos_str))

    # Validamos cantidad de valores
    if len(digitos) < 4:
        return {"error": f"Se necesitan al menos 4 dígitos distintos. Ingresaste {len(digitos)}."}

    pines = ["".join(p) for p in permutations(digitos, 4)]

    # Aplicar filtro
    if filtro == "empieza" and valor_filtro:
        pines = [p for p in pines if p[0] == valor_filtro]
    elif filtro == "contiene" and valor_filtro:
        pines = [p for p in pines if valor_filtro in p]
    elif filtro == "termina" and valor_filtro:
        pines = [p for p in pines if p[-1] == valor_filtro]

    return {
        "pines": pines,
        "total": len(pines),
        "digitos": digitos,
    }


@app.route("/")
def index():
    teorico = calcular_teorico()
    return render_template("index.html", teorico=teorico)


@app.route("/api/generar", methods=["POST"])
def api_generar():
    data = request.get_json()
#    {
#      "digitos": "123456",
#      "filtro": "empieza",
#      "valor_filtro": "1"
#   }

    digitos_str = data.get("digitos", "")
    filtro = data.get("filtro", None)
    valor_filtro = data.get("valor_filtro", None)

    if not digitos_str:
        return jsonify({"error": "Debes ingresar al menos 4 dígitos."}), 400

    result = generar_pines(list(digitos_str), filtro, valor_filtro)

    if "error" in result:
        return jsonify(result), 400

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)