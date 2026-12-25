"""Capítulo 64: índices y medidas de lo que no se ve."""
from itertools import product
from math import prod
from statistics import NormalDist

from comun import *  # noqa: F403

# Construcción de un índice
esc = lambda x, a, b: F(x - a) / (b - a)  # noqa: E731
A, B = (esc(94, 40, 100), esc(F("2.4"), 2, 6)), (esc(70, 40, 100), esc(4, 2, 6))
assert A == (F(9, 10), F(1, 10)) and B == (F(1, 2), F(1, 2)) and E(list(A)) == E(list(B)) == F(1, 2)
cerca(sqrt(A[0] * A[1]), .3, 1e-9)
assert esc(70, 40, 80) == F(3, 4) and esc(70, 40, 90) == F(3, 5)
comprueba("indice-compuesto", esc(55, 40, 100), sqrt(.4 * .9))

# Pesos
assert F(9, 400) + F(1, 400) == F(25, 1000) and F(9, 400) / F(25, 1000) == F(9, 10)
comprueba("pesos-indice", F(100 * 64, 64 + 16), F(6, 2))

# Firmeza del orden
Z = {"A": (F(9, 10), F(1, 10)), "B": (F(1, 2), F(1, 2)), "C": (F(3, 10), F(8, 10)), "D": (F(6, 10), F(3, 10))}
ind = lambda w: {k: w * a + (1 - w) * b for k, (a, b) in Z.items()}  # noqa: E731
assert [float(v) for v in ind(F(3, 10)).values()] == [.34, .5, .65, .39] and [float(v) for v in ind(F(1, 2)).values()] == [.5, .5, .55, .45] and [float(v) for v in ind(F(7, 10)).values()] == [.66, .5, .45, .51]
w = F(7, 13)
assert ind(w)["A"] == ind(w)["C"]
cerca(w, .54, .002)
comprueba("orden-indice", F(3, 7), F(100 * 380, 1000))

# Escala o índice
alfa = lambda k, r: k * r / (1 + (k - 1) * r)  # noqa: E731
cerca(alfa(10, .4), .870, .0005)
comprueba("indice-escala", alfa(9, .4))

# Acuerdo entre dos medidas
a, b = [2, 4, 6, 8], [3, 4, 8, 9]
d = [y - x for x, y in zip(a, b)]
s = sqrt(sum((v - 1) ** 2 for v in d) / 3)


def corr(x, y):
    mx, my = sum(x) / len(x), sum(y) / len(y)
    return sum((p - mx) * (q - my) for p, q in zip(x, y)) / sqrt(sum((p - mx) ** 2 for p in x) * sum((q - my) ** 2 for q in y))


assert d == [1, 0, 2, 1] and sum(d) == 4
cerca(s, .82, .005), cerca(1 - 1.96 * s, -.6, .001), cerca(1 + 1.96 * s, 2.6, .001), cerca(corr(a, b), .96, .006)
cerca(corr(a, [v + 100 for v in b]), corr(a, b), 1e-12), cerca(corr(a, [2 * v for v in a]), 1, 1e-12)
cerca(1 + 1.96 ** 2 / 2, 2.92, .002), cerca(s * sqrt(2.92 / 4), .70, .005)
assert -120 - 1.96 * 150 == -414 and -120 + 1.96 * 150 == 174
cerca(150 * sqrt(.0292), 26, .5), cerca(sqrt(.0292), .17, .002)
comprueba("limites-acuerdo", 4 + 19.6, 292)

# Menor cambio que se puede creer
N = NormalDist()
cerca(10 * sqrt(.16), 4, 1e-9), cerca(1.96 * sqrt(2) * 4, 11.1, .02), cerca(sqrt(2) * 4 / 10, .57, .005)
cerca(1 - N.cdf(1 / (sqrt(2) * 4)), .43, .001), cerca(1.96 * sqrt(2) * 32.72, 91, .5)
comprueba("cambio-detectable", 15 * sqrt(.09), 1.96 * sqrt(2) * 3)

# Punto de corte
fuera, dentro = (30, 75, 150), (280, 140, 42)
assert [f * 300 + g * 100 for f, g in zip(fuera, dentro)] == [37000, 36500, 49200] and [f * 1000 + g * 100 for f, g in zip(fuera, dentro)][:2] == [58000, 89000]
assert [2 - F(f, 300) - F(g, 700) for f, g in zip(fuera, dentro)] == [F(3, 2), F(155, 100), F(144, 100)] and F(100, 400) == F(1, 4)
assert F(60, 40) == F(3, 2) and F(95, 5) == 19 and dentro[0] - dentro[1] == 140
comprueba("punto-corte", F(100 * 50, 250), 40 * 300 + 120 * 100)

# Confirmatorio
assert 6 * 7 // 2 - 13 == 8
cerca(sqrt(12 / 3200), .061, .0003), cerca(.8 * .5 * .7, .28, 1e-9)
comprueba("confirmatorio", 15 - 10, sqrt(30 / 6000))

# Invarianza
cerca(.25 - .1, .15, 1e-9), cerca(.1 / .25, .40, 1e-9), cerca(100 * F(156, 269), 58, .1)
comprueba("invarianza", F(6, 50))

# Ecuaciones estructurales
cerca(.1 + .5 * .4, .3, 1e-9)
comprueba("modelo-estructural", .6 * .3 + .1, .5 * .6 * .4)

# Clases latentes
tam, P = (F(4, 10), F(6, 10)), ((F(9, 10), F(8, 10), F(7, 10)), (F(2, 10), F(1, 10), F(3, 10)))


def junta(k, y):
    return tam[k] * prod(p if v else 1 - p for p, v in zip(P[k], y))


def digital(y):
    return junta(0, y) / (junta(0, y) + junta(1, y))


for y, v in (((1, 1, 1), .98), ((1, 1, 0), .91), ((1, 0, 0), .22), ((0, 0, 0), .01)):
    cerca(digital(y), v, .005)
assert junta(0, (1, 1, 0)) == F(864, 10000) and junta(1, (1, 1, 0)) == F(84, 10000) and junta(0, (1, 0, 0)) == F(216, 10000) and junta(1, (1, 0, 0)) == F(756, 10000)
casosy = list(product((0, 1), repeat=3))
total = {y: junta(0, y) + junta(1, y) for y in casosy}
assert sum(total.values()) == 1
m = [sum(q for y, q in total.items() if y[j]) for j in range(3)]
for i, j in ((0, 1), (0, 2), (1, 2)):
    c = sum(q for y, q in total.items() if y[i] and y[j]) - m[i] * m[j]
    assert c == tam[0] * tam[1] * (P[0][i] - P[1][i]) * (P[0][j] - P[1][j])
assert m[:2] == [F(48, 100), F(38, 100)] and tam[0] * tam[1] * F(49, 100) == F(1176, 10000)
assert 1 + 2 * 3 == 2 ** 3 - 1 and 1 + 2 * 4 == 9 and 2 ** 4 - 1 == 15 and 2 ** 6 - 1 == 63
comprueba("clases-latentes", digital((0, 0, 1)), 2 + 3 * 6, F(1, 4) * F(6, 10) * F(4, 10))
