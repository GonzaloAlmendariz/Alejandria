"""Capítulo 9: error cuadrático medio, mapa de errores, fiabilidad y respuesta aleatorizada."""
import random
from itertools import product

from comun import *  # noqa: F403

random.seed(9)
Y = [F(v) for v in (2, 4, 6, 8)]
mx = [max(Y[i], Y[j]) for i, j in muestras(4, 2)]
var = lambda v, p=None: E([(x - E(v, p)) ** 2 for x in v], p)
assert mx == [4, 6, 8, 6, 8, 8] and E([(v - 5) ** 2 for v in mx]) == 5 == var(mx) + (media(mx) - 5) ** 2
cerca(media(mx), 6.67, .005), cerca(var(mx), 2.22, .005)
for _ in range(40):
    v = [F(random.randint(-9, 9)) for _ in range(6)]
    t = F(random.randint(-9, 9))
    assert E([(x - t) ** 2 for x in v]) == var(v) + (media(v) - t) ** 2
    m, V = media(v), var(v)
    if m and V:
        ecm = lambda k: E([(k * x - m) ** 2 for x in v])
        k = m * m / (V + m * m)
        assert k < 1 and ecm(k) == V * m * m / (V + m * m) < V and all(ecm(k + F(a, 7)) > ecm(k) for a in (-3, -1, 1, 3))
for n, e, t, c in ((600, 2.04, 5.40, 31), (1200, 1.44, 5.20, 7), (2400, 1.02, 5.10, .2)):
    s = 50 / sqrt(n)
    b = 5 / s
    cerca(s, e, .005), cerca(sqrt(s * s + 25), t, .005), cerca(100 * (Phi(1.96 - b) - Phi(-1.96 - b)), c, .5 if c > 1 else .05)
cerca(.312, Phi(1.96 - 5 / (50 / sqrt(600))), .0006)

# Mapa del error.
v = [60, 62, 61, 57, 54, 57]
assert [b - a for a, b in zip(v, v[1:])] == [2, -1, -4, -3, 3]
tot = lambda s, e: sqrt(sum(s) ** 2 + e * e)
for s, e, r in (((3, 2), 1.5, 5.22), ((3, 2), 1.5 / sqrt(2), 5.11), ((1, 2), 1.5, 3.35), ((3, .5), 1.5, 3.81), ((4, -3), 1, 1.41)):
    cerca(tot(s, e), r, .005)
cerca(1200 / (1 + 29 * .03), 642, .5)

# Fiabilidad: con distribuciones discretas exactas.
T, e1 = [F(-2), F(2)], [F(-1), F(1)]
cov = lambda P: E([a * b for a, b in P]) - E([a for a, _ in P]) * E([b for _, b in P])
P = [(t + a, t + b) for t, a, b in product(T, e1, e1)]
assert cov(P) / var([a for a, _ in P]) == F(4, 5) == var(T) / (var(T) + var(e1))
for k in (1, 2, 3, 4):
    r = F(4, 5)
    X = [t + media(e) for t in T for e in product(e1, repeat=k)]
    assert var(T) / var(X) == k * r / (1 + (k - 1) * r)
    q = F(2, 5)
    assert k == 1 or F(k, k - 1) * (1 - F(k) / (k + k * (k - 1) * q)) == k * q / (1 + (k - 1) * q)
par = [((tx + a), (ty + b), w) for tx, ty, w in ((-2, -2, 4), (-2, 2, 1), (2, -2, 1), (2, 2, 4)) for a in (-1, 1) for b in (-3, 3)]
W = sum(w for *_, w in par)
cx = sum(F(w * a * b, W) for a, b, w in par)
vx, vy = sum(F(w * a * a, W) for a, _, w in par), sum(F(w * b * b, W) for _, b, w in par)
cerca(cx / sqrt(vx * vy), .6 * sqrt(4 / 5 * 4 / 13))
assert F(cx, 1) / vx == F(3, 5) * F(4, 5)
cerca(1.6 / 2.2, .73, .005), cerca(4 / 3 * (1 - 4 / 8.8), 1.6 / 2.2), cerca(.6 * sqrt(.25), .3)
cerca(4 * .49 / (1 + 3 * .49), .79, .005), cerca(sqrt(.7935), .89, .001), cerca(sqrt(.81), .9)

# Encuestadores y preguntas sensibles.
cerca(1 + 39 * .03, 2.17), cerca(2000 / 2.17, 922, .5), cerca(1 + 19 * .03, 1.57), cerca(2000 / 1.57, 1274, .5), cerca(1500 / 2.341, 641, .5)
for pi in (F(0), F(1, 5), F(3, 4)):
    p = pi / 2 + F(1, 4)
    assert 2 * (p - F(1, 4)) == pi
cerca(2 * sqrt(.34 * .66 / 1000), .030, .0005), cerca(sqrt(.18 * .82 / 1000), .012, .0005), cerca(4 * .34 * .66 / (.18 * .82), 6, .1)
cerca(19 - 1.96 * 6.32, 7, .5), cerca(19 + 1.96 * 6.32, 31, .5)

# Los números de las notas a mano.
for v, r, d in ((1200 / 2.77, 433, .5), (1 + 59 * .03, 2.77, .001), (1 + 39 * .03, 2.17, .001), (2000 / 2.17, 922, .5), (1 + 149 * .009, 2.34, .005), (1500 / 2.341, 641, .5),
                (1.6 / 2.2, .73, .005), (sqrt(.56), .748, .0005), (.28 / sqrt(.56), .374, .0005), (sqrt(.79), .89, .005), (sqrt(10), 3.16, .005), (sqrt(8), 2.83, .005), (2 * (.34 - .25), .18, 1e-9),
                (sqrt(1 / 500 + 1 / 500), .0632, .0001)):
    cerca(v, r, d)
assert F(4, 3) == F(4, 4 - 1) and (F(3, 10) - F(1, 6)) * F(6, 4) == F(1, 5)

comprueba("sesgo-varianza", sqrt(8), 80, 3)
comprueba("error-total", 1200 / (1 + 59 * .03), sqrt(17))
comprueba("fiabilidad", F(3, 4), F(75, 100) * F(70, 100) / (F(30, 100) * F(25, 100)), .28 / sqrt(.56))
comprueba("validez", .7)
comprueba("modo", 1 + 149 * .009)
comprueba("sensible", 100 * (F(3, 10) - F(1, 6)) * F(6, 4), 100 * sqrt(2 / 500))
print("Capítulo 9: error total, fiabilidad y preguntas sensibles, sin diferencias.")
