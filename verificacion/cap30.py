"""Capítulo 30: pruebas, escalas y perfiles."""
from itertools import product
from math import exp
from random import Random
from statistics import NormalDist

from comun import *  # noqa: F403

N01 = NormalDist()

# Puntajes
cerca(N01.cdf(.4), .66, .005), cerca(100 * sqrt(1 - .84), 40, 1e-6)
assert [500 + 10 * (x - 20) for x in (12, 18, 20, 24, 26)] == [420, 480, 500, 540, 560]
cerca(540 - 1.96 * 40, 460, 2), cerca(540 + 1.96 * 40, 620, 2)
q = N01.inv_cdf
cerca(q(.55) - q(.5), .13, .005), cerca(q(.99) - q(.94), .77, .005), cerca((q(.99) - q(.94)) / (q(.55) - q(.5)), 6, .2)
comprueba("puntajes", 500 + 100 * F(25 - 30, 5))

# Análisis de preguntas
assert F(40 + 62 + 84, 300) == F(62, 100) and [sum(c) for c in ((20, 40, 38, 2), (12, 62, 25, 1), (5, 84, 11, 0))] == [100] * 3
k = (F(60, 100) - F(1, 4)) / F(3, 4)
assert k + (1 - k) / 4 == F(6, 10)
comprueba("analisis-items", F(90 - 65, 100), k)

# Respuesta al ítem
b = [-1.5, -.5, 0, .5, 1.5]


def p(t, d=0):
    return 1 / (1 + exp(d - t))


for u, v in zip([p(0, d) for d in b], (.82, .62, .5, .38, .18)):
    cerca(u, v, .005)
info = lambda t: sum(p(t, d) * (1 - p(t, d)) for d in b)  # noqa: E731
cerca(info(0), 1.02, .005), cerca(1 / sqrt(info(0)), .99, .005), cerca(info(.5), .98, .006)
for R, t, e in ((1, -1.66, 1.20), (2, -.5, 1.01), (3, .5, 1.01), (4, 1.66, 1.20)):
    lo, hi = -9, 9
    for _ in range(60):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if sum(p(m, d) for d in b) < R else (lo, m)
    cerca(lo, t, .006), cerca(1 / sqrt(info(lo)), e, .006)
cerca(.5 - 1.96 * 1.01, -1.5, .05), cerca(.5 + 1.96 * 1.01, 2.5, .05)


def patron(x, t):
    r = 1
    for xj, d in zip(x, b):
        r *= p(t, d) if xj else 1 - p(t, d)
    return r


def dado(x, t):  # probabilidad del patrón, dado el total
    return patron(x, t) / sum(patron(y, t) for y in product((0, 1), repeat=5) if sum(y) == sum(x))


for x in product((0, 1), repeat=5):
    cerca(dado(x, -1), dado(x, 2), 1e-12)
cerca(p(0, 0) * (1 - p(0, 1)) / (p(0, 0) * (1 - p(0, 1)) + p(0, 1) * (1 - p(0, 0))), .73, .002)
comprueba("respuesta-item", p(1), 1 / sqrt(20 * .25))

# Preguntas que perjudican a un grupo
assert F(1, 4) * F(3, 10) + F(3, 4) * F(8, 10) == F(675, 1000) and F(3, 4) * F(3, 10) + F(1, 4) * F(8, 10) == F(425, 1000)
arriba, abajo = F(50 * 210, 400) + F(270 * 20, 400), F(50 * 90, 400) + F(30 * 80, 400)
assert (arriba, abajo) == (F(3975, 100), F(1725, 100))
cerca(arriba / abajo, 2.30, .005)
comprueba("item-sesgado", (20 + 70) / 2 - (.8 * 20 + .2 * 70), F(6, 4) / 1)

# Análisis factorial
l = [F(8, 10), F(7, 10), F(6, 10)]
assert [l[0] * l[1], l[0] * l[2], l[1] * l[2]] == [F(56, 100), F(48, 100), F(42, 100)] and F(56, 100) * F(48, 100) / F(42, 100) == F(64, 100)
cerca(sum(v * v for v in l) / 3, .5, .005)
S = [[1, .56, .48], [.56, 1, .42], [.48, .42, 1]]
v = [1, 1, 1]
for _ in range(200):  # potencias: el primer valor propio
    w = [sum(a * c for a, c in zip(f, v)) for f in S]
    g = sqrt(sum(a * a for a in w))
    v = [a / g for a in w]
cerca(g / 3, .66, .003)
cerca(.6 * sqrt(2), .85, .002), cerca(.6 ** 2 * 2, .72, 1e-9)
comprueba("factorial", .9 * .5, .6 ** 2 + .4 ** 2, sqrt(.3 * .4 / .24))


# K medias
def dentro(gr):
    return sum(sum((F(x) - media([F(u) for u in g])) ** 2 for x in g) for g in gr)


def lloyd(X, cen):
    W = []
    while True:
        gr = [[x for x in X if min(range(len(cen)), key=lambda j: abs(x - cen[j])) == i] for i in range(len(cen))]
        W.append(sum(min((x - c) ** 2 for c in cen) for x in X))
        nuevo = [media([F(u) for u in g]) for g in gr]
        if nuevo == cen:
            return W, [sorted(g) for g in gr]
        cen = nuevo


casas = [1, 3, 2, 6]
assert dentro([casas]) == 14 and dentro([[1, 3, 2], [6]]) == 2 and 3 * 1 + 1 * 9 == 12
W, gr = lloyd(casas, [F(3), F(6)])
assert W == [5, 2] and gr == [[1, 2, 3], [6]]
cerca((5 - 1.5) / 5, .70, 1e-9)
barrios = [8, 9, 10, 20, 21, 22, 40, 42]
W, gr = lloyd(barrios, [F(8), F(9), F(10)])
assert W[-1] == F(9690, 20) and gr == [[8], [9, 10], [20, 21, 22, 40, 42]]


def mejor(X, k):
    if k == 1:
        return dentro([X])
    return min(dentro([X[:i]]) + mejor(X[i:], k - 1) for i in range(1, len(X) - k + 2))


Ws = [mejor(barrios, k) for k in (1, 2, 3, 4)]
assert Ws == [1236, 222, 6, 4]
for u, w in zip(Ws, (0, .82, .995, .997)):
    cerca(1 - u / 1236, w, .0006 if w > .9 else .005)
for k, dentro_ in ((2, .25), (3, .11), (4, .06)):
    cerca(1 / k ** 2, dentro_, .003)
comprueba("k-medias", 1 - F(150, 500), F(4 - 3, 4))

# Árboles
imp = lambda x: 2 * x * (1 - x)  # noqa: E731
assert imp(F(3, 10)) == F(42, 100) and imp(F(1, 2)) == F(1, 2) and 200 + 100 == 300
cerca(imp(F(1, 6)), .278, .0005), cerca(imp(.3) - .4 * .5 - .6 * imp(1 / 6), .053, .0005)
comprueba("arboles", imp(F(2, 10)), F(50, 100) - F(32 + 42, 200))

# Correspondencias
t = [[120, 60, 20], [60, 70, 70], [60, 20, 120]]
f, k = [sum(r) for r in t], [sum(c) for c in zip(*t)]
assert f == [200] * 3 and [F(c, 600) for c in k] == [F(40, 100), F(25, 100), F(35, 100)]
ji = sum((F(t[i][j]) - F(f[i] * k[j], 600)) ** 2 / F(f[i] * k[j], 600) for i in range(3) for j in range(3))
cerca(ji, 129.4, .05), cerca(ji / 600, .216, .0005)
Z = [[(t[i][j] / 600 - f[i] * k[j] / 360000) / sqrt(f[i] * k[j] / 360000) for j in range(3)] for i in range(3)]
M = [[sum(a * c for a, c in zip(x, y)) for y in Z] for x in Z]
u = [1, .3, -.8]
for _ in range(300):
    w = [sum(a * c for a, c in zip(r, u)) for r in M]
    g = sqrt(sum(a * a for a in w))
    u = [a / g for a in w]
cerca(g, .183, .0005), cerca(ji / 600 - g, .032, .0006), cerca(g / float(ji / 600), .85, .002)
fila = [a * sqrt(g) / sqrt(1 / 3) for a in u]
cerca(abs(fila[0]), .52, .002), cerca(abs(fila[2]), .53, .003), cerca(abs(fila[1]), .006, .001)
radio = sum((t[i][2] / k[2]) * fila[i] for i in range(3)) / sqrt(g)
cerca(abs(radio), .58, .004)
assert radio * fila[2] > 0
comprueba("correspondencias", F(60, 1500), 100 * F(35, 40))

# Un reparto parejo cortado en dos: la simulación da tres cuartos
r = Random(6)
z = sorted(r.random() for _ in range(4000))
def suelta(a):  # noqa: E302
    m = sum(a) / len(a)
    return sum((x - m) ** 2 for x in a)


cerca(1 - (suelta(z[:2000]) + suelta(z[2000:])) / suelta(z), .75, .01)
print("Capítulo 30: puntajes, ítems, factores, grupos y mapas, sin diferencias.")
