"""Capítulo 63: desigualdad y concentración."""
from math import log

from comun import *  # noqa: F403


def gini(x):
    return F(sum(abs(a - b) for a in x for b in x), 2 * len(x) * sum(x))


# Cocientes
D = [2, 3, 4, 5, 7, 8, 10, 13, 17, 31]
assert sum(D) == 100 and sum(D[:4]) == 14 and sum(D[4:9]) == 55 and F(sum(D[8:]), sum(D[:2])) == F(96, 10)
cerca(F(31, 14), 2.2, .02), cerca(F(4 * 31, 14), 8.86, .01)
comprueba("cocientes-ingreso", F(36, 12), F(51, 4))


# Theil: las dos escrituras, las dos partes y el tope
def theil(x):
    m = sum(x) / len(x)
    return sum(v / m * log(v / m) for v in x if v) / len(x)


def entre(gr):
    T, n = sum(map(sum, gr)), sum(map(len, gr))
    return sum(sum(g) / T * log(sum(g) / len(g) / (T / n)) for g in gr)


campo, ciudad, casas = [2, 4], [6, 8], [2, 4, 6, 8]
partes = [v / 20 for v in casas]
dentro = .3 * theil(campo) + .7 * theil(ciudad)
cerca(theil(casas), .106, .0005), cerca(sum(s * log(4 * s) for s in partes), theil(casas), 1e-12)
cerca(entre([campo, ciudad]), .082, .0005), cerca(dentro, .024, .0005), cerca(entre([campo, ciudad]) + dentro, theil(casas), 1e-12)
cerca(theil(campo), .0566, .0001), cerca(theil(ciudad), .0102, .0001), cerca(entre([campo, ciudad]) / theil(casas), .77, .005)
cerca(theil([0, 0, 0, 5]), log(4), 1e-12), cerca(theil(casas * 2), theil(casas), 1e-12), cerca(theil([3 * v for v in casas]), theil(casas), 1e-12)
cerca(entre([[v] for v in casas]), theil(casas), 1e-12), cerca(sum(log(5 / v) for v in casas) / 4, .122, .0005)
assert F(8, 7) * F(7, 5) == F(8, 5)
comprueba("theil", theil([1, 3]), 100 * (.40 - .28) / .40, entre([[800], [1200]]))

# Atkinson
geo, arm = 384 ** .25, 4 / sum(1 / v for v in casas)
cerca(geo, 4.43, .005), cerca(1 - geo / 5, .115, .0005), cerca(arm, 3.84, 1e-9), cerca(1 - arm / 5, .232, 1e-9)
cerca(1 - (sum(sqrt(v) for v in casas) / 4) ** 2 / 5, .056, .0005)
# Quitar una moneda a quien tiene el doble vale lo mismo que dar 1/2^e al otro
for e, llega in ((0, 1), (1, .5), (2, .25)):
    cerca(2 ** -e, llega, 1e-12)
comprueba("atkinson", 1 - 6 / 6.5, 1200 * F(3, 4))

# Crecimiento por grupo
a, b = [200, 400, 650, 1000, 2250], [230, 448, 702, 1030, 2290]
g = [100 * (F(y, x) - 1) for x, y in zip(a, b)]
assert E([F(v) for v in a]) == 900 and E([F(v) for v in b]) == 940 and g[:4] == [15, 12, 8, 3] and (g[0] + g[1]) / 2 == F(27, 2)
cerca(g[4], 1.8, .03), cerca(100 * (940 / 900 - 1), 4.4, .05)
comprueba("incidencia-crecimiento", 100 * (376 / 1.10 / 320 - 1), F(1 + 2, 2))


# Crecimiento y reparto
def shapley(h0, crece, reparte, h1):
    return F((crece - h0) + (h1 - reparte), 2), F((reparte - h0) + (h1 - crece), 2)


assert shapley(40, 31, 36, 25) == (-10, -5)
x, y, k = [1, 2, 3, 4, 5, 6, 8, 10, 13, 18], [F(v) for v in ("2", "4", "5", "6", "6.8", "7.5", "9", "11", "13.5", "19.2")], F(6, 5)
pobres = lambda v: 10 * sum(q < 5.5 for q in v)  # noqa: E731
assert sum(y) == k * sum(x) and [pobres(x), pobres([v * k for v in x]), pobres([v / k for v in y]), pobres(y)] == [50, 40, 40, 30]
comprueba("crecimiento-reparto", -shapley(50, 44, 47, 40)[0], F(900, 12))


# Curva de concentración, con trapecios
def conc(p):
    area = ac = F(0)
    for v in p:
        area += (ac + ac + v) / 2 / len(p)
        ac += v
    return 1 - 2 * area / ac


for p, v in (([5, 9, 14, 22, 50], .41), ([35, 28, 20, 12, 5], -.30), ([8, 13, 18, 24, 37], .28), ([2, 5, 10, 20, 63], .55)):
    assert sum(p) == 100
    cerca(conc(p), v, .005)
assert conc([70, 30]) == F(-1, 5)
comprueba("curva-concentracion", conc([70, 30]), F(800, 50))

# Movilidad
M = [[62, 28, 10], [27, 46, 27], [11, 26, 63]]
assert [sum(f) for f in M] == [100] * 3 == [sum(c) for c in zip(*M)] and F(62 + 46 + 63, 300) == F(57, 100)
cerca(F(100 * (27 + 11 + 26), 300), 21.3, .05)
comprueba("matriz-transicion", F(100 * (28 + 10 + 27), 300), F(100 * (200 - 80 + 40), 1000))


# Ricos que faltan: la fórmula se comprueba con casas
def corrige(G, p, s):
    return (1 - p) * (1 - s) * G + s - p


assert gini([2, 4, 6, 8, 20]) == corrige(gini([2, 4, 6, 8]), F(1, 5), F(1, 2)) == F(2, 5)
cerca(corrige(.40, .01, .15), .48, .005)
comprueba("ricos-encuesta", corrige(.42, .02, .20), F(99 * 1500 + 40000, 100))

# Tamaño del hogar
cerca(3000 / 2.1, 1429, .5)
comprueba("tamano-hogar", 3200 / sqrt(4), F(600, 10), 2760 / (1 + .5 + .5 + .3))

# Concentración de un mercado
ihh = lambda *c: sum(v * v for v in c)  # noqa: E731
assert ihh(40, 25, 20, 15) == 2850 and ihh(40, 25, 35) == 3450 == 2850 + 2 * 20 * 15
cerca(F(10000, 2850), 3.5, .01), cerca(F(10000, 3800), 2.6, .04)
comprueba("concentracion-mercado", ihh(50, 30, 20), ihh(20) - ihh(12, 8), F(10000, ihh(70, 10, 10, 10)))
