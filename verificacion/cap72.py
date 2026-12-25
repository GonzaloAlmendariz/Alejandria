"""Capítulo 72: riesgos de diseño, visitas, actores, acuerdo, gasto, trámites, normas y pago por resultados."""
import math
import random
from fractions import Fraction as F
from math import comb
from statistics import NormalDist

from comun import cerca, comprueba

random.seed(72)
Z = NormalDist()

# Diseño y visitas.
cerca((1 - .5) * .9, .45), cerca((1 - .6) * 1, .4), cerca((1 - .8) * .5, .1), cerca(.6 * .5 * .8, .24)
for p, d in ((.3, 97), (.1, 65), (.02, 18)):
    al_menos = sum(comb(10, k) * p ** k * (1 - p) ** (10 - k) for k in range(1, 11))
    cerca(100 * al_menos, d, .5)
cerca(.8 ** 10, .107, .0005), cerca(.8 ** 11, .086, .0005), cerca(.8 ** 5, 1 / 3, .01)


def exacto(k, n):
    """Intervalo exacto al 95 %, buscando las proporciones que harían raro lo observado."""
    cola = lambda p, r: sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in r)
    P = [i / 10000 for i in range(1, 10000)]
    return min(p for p in P if cola(p, range(k, n + 1)) >= .025), max(p for p in P if cola(p, range(k + 1)) >= .025)


for (k, a, b) in ((3, .07, .65), (6, .26, .88)):
    x, y = exacto(k, 10)
    cerca(x, a, .005), cerca(y, b, .005)

# Actores, acuerdo, gasto.
A = [(3, 2), (3, -2), (2, 1), (1, 1), (2, 0)]
assert sum(p * q for p, q in A) == 3 and sum(p * q for p, q in A) + 6 == 9
assert [round(100 * F(a, b) + F(1, 1000)) for a, b in ((16, 20), (14, 16), (9, 20), (5, 16), (12, 20), (12, 16))] == [80, 88, 45, 31, 60, 75]
region = 1000 * F(9, 10)
distrito = region * F(1, 2)
assert distrito == 450 and region - distrito == 450 and 1000 - distrito == 550
cerca(450 / 550, .82, .003)

# Trámite y norma.
fila = [(1, 0), (3, 20), (4, 140)]
costo = [(h * 15 + g) * 40000 for h, g in fila]
assert costo == [600000, 2600000, 8000000] and sum(costo) == 11200000 and sum(h for h, _ in fila) == 8 and sum(g for _, g in fila) == 160
cerca(8 / 11.2, .71, .005)
assert 200 * 4000 == 800000 and 8000000 - 800000 == 7200000 and 200000 * 3 == 600000
cerca(60 * .4 - 30, -6), cerca(60 * .7 - 30, 20 - 8)

# Pago por resultados: la fórmula del pago con piso contra la integral, y una simulación.
def con_piso(t, ee, pasos=40000):
    h = 16 * ee / pasos
    return sum(max(0, t - 8 * ee + (i + .5) * h) * Z.pdf(-8 + (i + .5) * h / ee) / ee * h for i in range(pasos))


for t, cobra, paga in ((0, 11, 1596), (5, 50, 5202), (10, 89, 10008)):
    cerca(100 * Z.cdf((t - 5) / 4), cobra, .5), cerca(1000 * con_piso(t, 4), paga, .6)
    cerca(con_piso(t, 4), t * Z.cdf(t / 4) + 4 * Z.pdf(t / 4), 1e-4)
cerca(Z.pdf(0), .4, .002), cerca(1000 * con_piso(0, 2), 1596 / 2, .6)
s = [random.gauss(0, 4) for _ in range(200000)]
cerca(sum(v >= 5 for v in s) / len(s), .106, .003), cerca(sum(max(v, 0) for v in s) / len(s), 1.596, .02)

comprueba("evaluacion-diseno", (1 - .7) * .8)
comprueba("evaluacion-rapida", sum(comb(4, k) for k in range(1, 5)) / 16, next(n for n in range(1, 99) if 1 - .8 ** n >= .9))
comprueba("evaluacion-desarrollo")
comprueba("sistematizacion")
comprueba("mapa-actores", sum(p * q for p, q in ((3, 1), (2, -2), (1, 2))))
comprueba("delphi", F(18, 24))
comprueba("rastreo-gasto", 100 * F(4, 5) * F(3, 5), F(9000, 240 * 50))
comprueba("costo-tramite", 5000 * 2 * 20 + 5000 * 10, 3000 * 60 * 4 - 3000 * 60)
comprueba("impacto-regulatorio", 80 * .6 - 35, F(20, 50))
comprueba("pago-resultados", 1 - Z.cdf(2), .4 * 500 * 10, round(Z.cdf(1), 2))
print("Capítulo 72: diseño, visitas, actores, gasto, trámites, normas y pago por resultados, sin diferencias.")
