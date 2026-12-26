"""Capítulo 206: confidencialidad de los datos."""
from fractions import Fraction as F
from itertools import product
from math import exp, log, sqrt

from comun import *  # noqa: F403


# Riesgo de una base
def grupos(t):
    return [f for f in t for _ in range(f)]


f = grupos([5, 3, 2, 1, 1])
assert len(f) == 12 and sum(F(1, x) for x in f) == 5 and sum(F(1, x) for x in grupos([3, 2, 3, 2, 1, 1])) == 6
cerca(5 / 12, 0.42, 0.005)
cerca(1 - 0.9 * 0.95 * 0.8, 0.316, 1e-9)
aporte = [F(a, b) for a, b in zip((5, 3, 2, 1, 1), (100, 60, 40, 20, 1))]
assert aporte == [F(1, 20)] * 4 + [1] and sum(aporte) == F(6, 5)
comprueba("riesgo-base", 100 * sum(F(1, x) for x in grupos([4, 4, 1, 1])) / 10, 100 * (1 - F(9, 10) * F(8, 10)), F(3, 30) + F(1, 2))


# Redondeo al azar, con las dos salidas posibles
def salidas(x, b=3):
    r = x % b
    return [(x - r + b, F(r, b)), (x - r, 1 - F(r, b))]


for b in (3, 5):
    for x in range(40):
        s = salidas(x, b)
        r = x % b
        assert sum(v * p for v, p in s) == x and sum((v - x) ** 2 * p for v, p in s) == r * (b - r)
assert [r * (5 - r) for r in range(5)] == [0, 4, 6, 6, 4]
cerca(sqrt(2), 1.41, 0.005)
cerca(sqrt(6), 2.45, 0.005)
assert 1 + 10 + 33 + 47 == 91 and 3 + 9 + 33 + 48 == 93
for x, y in ((1, 3), (10, 9), (33, 33), (47, 48), (91, 90)):
    assert any(v == y and p for v, p in salidas(x))
desde = [x for x in range(40) if any(v == 12 and p for v, p in salidas(x))]
assert desde == [10, 11, 12, 13, 14]
assert [x for x in range(40) if any(v == 3 and p for v, p in salidas(x))] == [1, 2, 3, 4, 5]
comprueba("redondeo-azar", dict(salidas(14))[15], sqrt(18 * 2), len(desde))

# Privacidad diferencial: el cociente se revisa punto por punto
for e in (0.2, 0.5, 0.7, 5):
    m = max(exp(-e * abs(y / 10)) / exp(-e * abs(y / 10 + 1)) for y in range(-300, 300))
    cerca(m, exp(e), 1e-6)
    paso = 0.001 / e
    var = sum(2 * (i * paso) ** 2 * (e / 2) * exp(-e * i * paso) * paso for i in range(40000))
    cerca(sqrt(var), sqrt(2) / e, 0.01 / e)
cerca(sqrt(2) / 0.5, 2.83, 0.005)
cerca(exp(0.5), 1.65, 0.005)
for e, p in ((0.5, 0.62), (1, 0.73), (5, 0.99)):
    cerca(exp(e) / (1 + exp(e)), p, 0.005)
cerca(log(20) / 0.5, 6, 0.01)
for x, p in ((4000, 0.15), (130, 4.6), (4, 150)):
    cerca(100 * 6 / x, p, 0.02)
comprueba("privacidad-diferencial", sqrt(2) / 0.2, 0.3 + 0.3 + 0.4, exp(0.7))

# Respuestas iguales
cerca(1 / 6, 0.17, 0.005)
assert (9 + 5, 1 + 5) == (14, 6)  # mujeres de 60 o más, distritos A y B
cerca(1 / 9, 0.11, 0.005)
cerca(6 / 14, 0.43, 0.005)
comprueba("respuestas-iguales", F(900, 12), len([x for x in (4, 1, 0) if x]))

# Celdas
t = [[2, 38], [15, 45]]
assert [sum(x) for x in t] == [40, 60] and [sum(x) for x in zip(*t)] == [17, 83]


def expuesta(ocultas, n=3):
    """¿Sale alguna celda oculta restando en una fila o columna?"""
    lineas = [[(i, j) for j in range(n)] for i in range(n)] + [[(i, j) for i in range(n)] for j in range(n)]
    return any(sum(c in ocultas for c in ln) == 1 for ln in lineas)


celdas = list(product(range(3), repeat=2))
minimo = min(bin(m).count("1") for m in range(1, 512) if m & 1 and not expuesta({c for k, c in enumerate(celdas) if m >> k & 1}))
comprueba("celda-pequena", 50 - 23 - 19 - 6, minimo)

# Datos que salen por resta
assert 20 * 2500 - 19 * 2200 == 8200 and 20 * 2450 - 19 * 2250 == 6250 and 20 * 2550 - 19 * 2150 == 10150
comprueba("dato-restado", 10 * 3000 - 9 * 2800, 34 - 33)


# Total dominado
def error(v):
    v = sorted(v, reverse=True)
    return F(100 * (sum(v) - v[0] - v[1]), v[0])


assert error((60, 25, 15)) == 25
cerca(error((70, 25, 5)), 7, 0.2)
comprueba("total-dominado", error((80, 12, 5, 3)), 80 + 12)

# Presupuesto de privacidad
for e, d in ((1, 1.4), (0.25, 5.7), (0.7, 2.0), (0.1, 14.1)):
    cerca(sqrt(2) / e, d, 0.05)
cerca(0.7 + 3 * 0.1, 1, 1e-9)
comprueba("gasto-privacidad", sqrt(2) / (2 / 5), 0.5)

# Mezcla de valores
i = [900, 1000, 1100, 2000, 2100, 2500, 4000, 5000, 12000]
nuevo = [m for k in range(0, 9, 3) for m in [F(sum(i[k:k + 3]), 3)] * 3]
assert nuevo == [1000] * 3 + [2200] * 3 + [7000] * 3


def desv(x):
    m = F(sum(x), len(x))
    return m, sqrt(sum((v - m) ** 2 for v in x) / len(x))


assert desv(i)[0] == desv(nuevo)[0] == 3400
cerca(desv(i)[1], 3311, 0.5)
cerca(desv(nuevo)[1], 2592, 0.5)
cerca(1 - desv(nuevo)[1] / desv(i)[1], 0.22, 0.005)
comprueba("mezclar-valores", F(800 + 950 + 1250, 3), sqrt(100 - 36))

# Datos sintéticos
cerca(100 * 1.96 * sqrt(0.25 / 500), 4.4, 0.05)
cerca((32 + 8) / 2, 20, 1e-9)
assert F(600, 500) == F(12, 10)
comprueba("datos-sinteticos", 100 * 1.96 * sqrt(0.25 / 400), F(3000, 2000))

# Citas
cerca(200 * 0.10 * 0.15, 3, 1e-9)
comprueba("citas-anonimas", F(40 * 3, 10) / 6)


# Utilidad
def pisa(a, b):
    c = min(a[1], b[1]) - max(a[0], b[0])
    return 100 * (c / (a[1] - a[0]) + c / (b[1] - b[0])) / 2


cerca(pisa((37, 43), (38.3, 44.7)), 76, 0.5)
comprueba("utilidad-base", pisa((20, 30), (25, 35)), F(9000, 1200))

# Acceso
cerca(100 * 0.01 * 0.30, 0.3, 1e-9)
cerca(100 * 0.20 * 0.30, 6, 1e-9)
comprueba("acceso-datos", 100 * 0.02 * 0.10)
