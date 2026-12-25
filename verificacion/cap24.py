"""Capítulo 24: sorteo por estratos, ajuste, versiones, grupos, cotas de Lee y número de análisis."""
import random
from fractions import Fraction as F
from itertools import combinations, product
from math import sqrt

from comun import cerca, comprueba, media

random.seed(24)
varp = lambda a: sum((x - media(a)) ** 2 for x in a) / len(a)

# Sorteo por estratos: las cuatro casas, con todos los sorteos posibles.
y0 = [F(2), F(4), F(6), F(8)]
dif = lambda con: media([y0[i] + 3 for i in con]) - media([y0[i] for i in range(4) if i not in con])
simple = [dif(c) for c in combinations(range(4), 2)]
estr = [dif(c) for c in product((0, 1), (2, 3))]
assert sorted(simple) == [-1, 1, 3, 3, 5, 7] and sorted(estr) == [1, 3, 3, 5]
assert media(simple) == media(estr) == 3 and varp(simple) == F(40, 6) and varp(estr) == 2
assert varp([F(1), F(5)]) == 4 and varp(estr) / varp(simple) == F(3, 10)
dentro = media([varp(y0[:2]), varp(y0[2:])]); entre = varp([media(y0[:2]), media(y0[2:])])
assert (dentro, entre, varp(y0)) == (1, 4, 5)
# (c), con pesos y varianzas cualesquiera.
for _ in range(50):
    w = [F(random.randint(1, 9)) for _ in range(4)]; w = [x / sum(w) for x in w]
    s = [F(random.randint(1, 30)) for _ in w]; m = [F(random.randint(0, 9)) for _ in w]
    P, n = F(random.randint(1, 9), 10), 100
    d = sum(a * b for a, b in zip(w, s)); mu = sum(a * b for a, b in zip(w, m)); e = sum(a * (b - mu) ** 2 for a, b in zip(w, m))
    ve = sum(a ** 2 * (b / (P * a * n) + b / ((1 - P) * a * n)) for a, b in zip(w, s))
    assert ve == d / (P * (1 - P) * n) and ve / ((d + e) / (P * (1 - P) * n)) == 1 - e / (d + e)
cerca(sqrt(81 / 225), .6), cerca(sqrt(36 / 225), .4)
cerca(.6 * 1 + .4 * 2.5, 1.6), cerca(sqrt(9 / 100), .3), cerca(sqrt(6 / 100), .24, .006), cerca(9 / (.25 * 600), 6 / 100)

# Ajuste por la medición inicial.
for _ in range(50):
    b, p = F(random.randint(-20, 20), 10), F(random.randint(-9, 9), 10)
    assert 1 - 2 * b * p + b * b == (b - p) ** 2 + 1 - p * p
    assert 2 * (1 - p) / (1 - p * p) == 2 / (1 + p)
cerca(100 - 2 * .6 * 60 + .36 * 100, 64), cerca(1 - 2 * .6 + 1, .8), cerca(2 / 1.25, 1.6), cerca(2 * .7, 1.4), cerca(2 * .2, .4)
cerca(sqrt(2 * 900 / 200), 3), cerca(3 * sqrt(1 - .25), 2.6, .005), cerca((118 - 113) - .5 * (100 - 104), 7)
cerca(1 / .36, 2.8, .03), cerca((1 + .2) / 2, .6), cerca((1 + .8) / 2, .9), cerca(1 - .2 ** 2, .96)

# Reparto entre versiones: ningún otro es mejor.
for k in range(1, 9):
    v = lambda n0: 1 / n0 + k / (1200 - n0)
    n0 = 1200 * sqrt(k) / (k + sqrt(k))
    assert all(v(n0) <= v(x) + 1e-12 for x in range(50, 1150, 5))
cerca(2.5 * sqrt(2), 3.54, .005), cerca(3 / (2.5 * sqrt(2)), .85, .002), cerca(1 - .95 ** 14, .51, .003), cerca(1 - .95 ** 12, .46, .001), cerca(1 - .95 ** 20, .64, .002)
cerca(8 / 3, 2.7, .04), cerca(sqrt(8), 2.8, .03)

A, B = [4, 5, 6, 6, 7, 7, 8, 9, 10, 12], [5, 5, 6, 6, 6, 7, 7, 8]
cerca(sum(A) / 10, 7.4), cerca(sum(B) / 8, 6.25), cerca((10 / 12 - 8 / 12) / (10 / 12), .2)
assert sum(A[:8]) == 52 and sum(A[2:]) == 65
cerca(52 / 8 - 6.25, .25), cerca(65 / 8 - 6.25, 1.875), cerca(1 - 162 / 180, .1)

comprueba("sorteo-estratos", .75 * 4 + .25 * 12, sqrt(1 - .36))
comprueba("balance", (9.2 - 8.6) / 4, 1 - .95 ** 10)
comprueba("ancova", sqrt(1 - .8 ** 2), (62 - 60) - .6 * (50 - 54), .5)
comprueba("varias-versiones", 1200 * 2 / (4 + 2), 300 * 4)
comprueba("efectos-grupo", 6 / 5, 1 - .95 ** 6)
comprueba("cotas-lee", 100 * (90 - 81) / 90, sum([3, 5, 6, 8]) / 4 - 22 / 4)
comprueba("plan-analisis", 1 - .95 ** 20)
print("Capítulo 24: sorteos por estratos, ajuste, versiones, grupos y cotas, sin diferencias.")
