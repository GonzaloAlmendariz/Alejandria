"""Rehace los números de los conceptos parecidos en un mismo caso: contenido/parecidos.json."""
import json
import re
from math import exp, lgamma, log, sqrt

from comun import RAIZ, Phi, cerca

G = {g["id"]: g for g in json.loads((RAIZ / "contenido" / "parecidos.json").read_text(encoding="utf8"))}


def fila(grupo, i, esperado, tol):
    """Compara los extremos dibujados y el valor escrito con lo recalculado: (desde, hasta, valores)."""
    f = G[grupo]["filas"][i]
    for k, (de, a, valores) in enumerate(esperado):
        cerca(f["de"][k], de, tol), cerca(f["a"][k], a, tol)
        escritos = re.findall(r"\d+(?:\.\d+)?", f["valores"][k])
        assert len(escritos) == len(valores), f["valores"][k]
        for e, v in zip(escritos, valores):
            decimales = len(e.partition(".")[2])
            assert abs(float(e) - v) <= 0.5 * 10**-decimales + 1e-9, f"{grupo}, {f['nombre']}: dice {e} y sale {v}"


# Desviación, error y margen: promedio 50 y desviación 10.
ee = [10 / sqrt(n) for n in (25, 100, 400)]
fila("errores", 0, [(40, 60, [10])] * 3, 1e-9)
fila("errores", 1, [(50 - e, 50 + e, [e]) for e in ee], 1e-9)
fila("errores", 2, [(50 - 1.96 * e, 50 + 1.96 * e, [1.96 * e]) for e in ee], 1e-9)

# Valor p y poder: 200 y 200 hogares, desviación 10, efecto de diseño 3.
e = 10 * sqrt(2 / 200)
p = [200 * (1 - Phi(d / e)) for d in (1, 2, 3)]
poder = 100 * (Phi(3 / e - 1.96) + Phi(-3 / e - 1.96))
fila("pruebas", 0, [(0, x, [x]) for x in p], .05)
fila("pruebas", 1, [(0, poder, [poder])] * 3, .05)


# Confianza y credibilidad: 12 de 20, con una previa plana y un estudio anterior de 40 %.
def cuantil(a, b, q, m=200000):
    c, s = lgamma(a + b) - lgamma(a) - lgamma(b), 0.0
    for i in range(m):
        x = (i + .5) / m
        s += exp(c + (a - 1) * log(x) + (b - 1) * log(1 - x)) / m
        if s >= q:
            return 100 * x


m = 196 * sqrt(.6 * .4 / 20)
fila("intervalos", 0, [(60 - m, 60 + m, [60 - m, 60 + m])] * 3, .05)
cre = [(cuantil(1 + 12 + s, 1 + 8 + n - s, .025), cuantil(1 + 12 + s, 1 + 8 + n - s, .975)) for n, s in ((0, 0), (20, 8), (100, 40))]
fila("intervalos", 1, [(a, b, [a, b]) for a, b in cre], .06)

# Estratos y conglomerados: varianza 100, repartida entre manzanas y dentro. Correlación de 0, 0.1 y 0.3.
ro = (0, .1, .3)
fila("grupos", 0, [(0, 1, [1])] * 3, 1e-9)
fila("grupos", 1, [(0, v, [v]) for v in (sqrt(100 * (1 - r) / 100) for r in ro)], .0006)
fila("grupos", 2, [(0, v, [v]) for v in (sqrt((1 - 10 / 100) * 100 * r / 10 + 100 * (1 - r) / 100) for r in ro)], .0006)

# Ponderar y calibrar: urbano 52 y 72, rural 22 y 42 (mayores y jóvenes).
U, R = (52, 72), (22, 42)
prom = lambda z, q: z[0] * (1 - q) + z[1] * q
cerca(.8 * prom(U, .4) + .2 * prom(R, .4), 54)
q = (.4, .25, .1)
sin = [(prom(U, x) + prom(R, x)) / 2 for x in q]
pon = [.8 * prom(U, x) + .2 * prom(R, x) for x in q]
for i, v in enumerate((sin, pon, [54] * 3)):
    fila("pesos", i, [(x, x, [x]) for x in v], 1e-9)
# Razón de riesgos y de momios: el programa multiplica la proporción por 1.5.
momios = [(1.5 * x / (1 - 1.5 * x)) / (x / (1 - x)) for x in (.05, .2, .5)]
fila("momios", 0, [(1, 1.5, [1.5])] * 3, 1e-9)
fila("momios", 1, [(1, m, [m]) for m in momios], .005)

# Confianza y predicción: promedio 64 y desviación conocida de 8.
for i, extra in enumerate((0, 1)):
    m = [1.96 * 8 * sqrt(extra + 1 / n) for n in (25, 100, 400)]
    fila("prediccion", i, [(64 - x, 64 + x, [64 - x, 64 + x]) for x in m], .005)

# Tasa cruda y ajustada: 2 y 20 por mil, con 20, 40 y 60 % de mayores.
cruda = [2 * (1 - q) + 20 * q for q in (.2, .4, .6)]
fila("tasas", 0, [(0, x, [x]) for x in cruda], 1e-9)
fila("tasas", 1, [(0, 2 * .7 + 20 * .3, [7.4])] * 3, 1e-9)

print("Conceptos parecidos: ocho casos, sin diferencias.")
