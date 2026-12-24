"""Rehace por otro camino lo que calculan las guías con datos propios.

Escribe en JSON los datos de cada caso, las cifras que debe mostrar la guía y partes que deben estar en su texto.
pruebas/guiasDatos.test.ts los compara con los modelos de src/guias/. Un modelo sin caso hace fallar la prueba.
"""
import json
from fractions import Fraction as F
from math import ceil, sqrt
from statistics import NormalDist

NORMAL = NormalDist()
Z = NORMAL.inv_cdf(0.975)
CASOS = {}


def caso(guia, cifras, dice=(), calla=(), avisos=0, **datos):
    CASOS.setdefault(guia, []).append({"datos": {k: str(v) for k, v in datos.items()}, "cifras": cifras, "dice": list(dice), "calla": list(calla), "avisos": avisos})


# Tamaño de la muestra. Se busca, de uno en uno, el primer tamaño cuyo error cabe en el margen.
def error(n, p, deff, N=None, c=0.95):
    z = NORMAL.inv_cdf((1 + c) / 2)
    return 100 * z * sqrt(p * (1 - p) * deff / n * ((N - n) / (N - 1) if N else 1))


def primero(cabe):
    n = 1
    while not cabe(n):
        n += 1
    return n


def desde_margen(e, p, deff):
    simple = primero(lambda n: error(n, p, 1) <= e)
    return ceil(F(simple) * F(str(deff)))


CASOS_TAMANO = [
    (dict(), 559, "±5", 860),
    (dict(e=3), 1549, "±3", 2384),
    (dict(e=3, b=1), 1068, "±3", 1644),
    (dict(t="50 %"), 559, "±5", 1118),
]
for datos, n, m, v in CASOS_TAMANO:
    e, b = datos.get("e", 5), datos.get("b", 10)
    assert desde_margen(e, 0.5, F(100 + 5 * (b - 1), 100)) == n
    assert ceil(F(n * 100, 50 if "t" in datos else 65)) == v
    caso("cuanta-gente", [n, m, v], [f"{n} entrevistas, con", f"{v} viviendas"], ["regiones"], **datos)

# Con una población de 1200 se corrige el tamaño ya multiplicado por el efecto de diseño.
corregido = primero(lambda n: n * (1 + (558.25 - 1) / 1200) >= 558.25)
caso("cuanta-gente", [corregido, "±5", ceil(corregido / 0.65)], ["en una población de 1200"], N="1,200")
assert corregido == 382

# Desde el presupuesto, con tres regiones.
n = 30000 // 60
n, d = 30000 // 60, 1 + 9 * 0.049
caso("cuanta-gente", [n, f"±{error(n, 0.5, d):.1f}", f"±{error(n // 3, 0.5, d):.1f}", ceil(n / 0.65)], ["3 regiones", "[encuesta de origen]"], ["temas generales"], fijo="presupuesto", k=3, r="0.049")
caso("cuanta-gente", [800, f"±{error(800, 0.5, 1.45):.1f}", 1231], ["el valor más alto del rango de referencia para temas generales del hogar"], ["[encuesta"], fijo="entrevistas", n=800)
# Los valores publicados. El efecto de diseño es el cuadrado del EDIS.
for variable, edis in dict(anemia=1.345, vacunas=1.598, secundaria=1.757, parto=2.109, moderno=2.137, unida=2.243).items():
    d = round(edis**2, 1)
    n = desde_margen(5, 0.5, d)
    caso("cuanta-gente", [n, "±5", ceil(n / 0.65)], [f"efecto de diseño de {d:g}", "ENDES 2018"], ["correlación"], origen="publicado", variable=variable)
# Un margen de 5 no sirve para una proporción de 5 %.
n = desde_margen(5, 0.05, F("1.45"))
caso("cuanta-gente", [n, "±5", ceil(n / 0.65)], avisos=1, p=5)

# El cuadro del INEI: su error estándar sale del EDIS, la proporción y los casos sin ponderar.
for p, edis, n, ee in [(0.328, 1.345, 21421, 0.004), (0.763, 1.598, 13132, 0.006), (0.803, 1.757, 38777, 0.004), (0.937, 2.109, 23089, 0.003), (0.550, 2.137, 23196, 0.007), (0.555, 2.243, 34996, 0.006)]:
    assert abs(edis * sqrt(p * (1 - p) / n) - ee) <= 0.00051, (p, edis)

if __name__ == "__main__":
    print(json.dumps(CASOS, ensure_ascii=False))
