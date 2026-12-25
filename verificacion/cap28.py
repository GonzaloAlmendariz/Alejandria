"""Capítulo 28: modelos en la práctica."""
from math import log
from random import Random
from statistics import NormalDist

from comun import *  # noqa: F403

N01 = NormalDist()


def mco(X, y):
    """Mínimos cuadrados con fracciones. X ya lleva la columna de unos."""
    k = len(X[0])
    A = [[sum(F(f[a]) * F(f[b]) for f in X) for b in range(k)] + [sum(F(f[a]) * F(v) for f, v in zip(X, y))] for a in range(k)]
    for c in range(k):
        p = next(r for r in range(c, k) if A[r][c] != 0)
        A[c], A[p] = A[p], A[c]
        A[c] = [v / A[c][c] for v in A[c]]
        for r in range(k):
            if r != c:
                A[r] = [u - A[r][c] * v for u, v in zip(A[r], A[c])]
    return [f[-1] for f in A]


def r2(X, y):
    b = mco(X, y)
    m = media(y)
    return 1 - sum((v - sum(p * q for p, q in zip(f, b))) ** 2 for f, v in zip(X, y)) / sum((v - m) ** 2 for v in y)


x, y = [1, 3, 2, 6], [2, 4, 6, 8]
X = [[1, v] for v in x]
a, b = mco(X, y)
e = [v - a - b * u for u, v in zip(x, y)]
assert (a, b) == (2, 1) and e == [-1, -1, 2, 0]

# R cuadrado
assert r2(X, y) == F(7, 10) and 1 - F(3, 10) * F(3, 2) == F(55, 100)
cerca(sqrt(6 / 2), 1.7, .05), cerca(30 - 1.96 * 8, 14, .4), cerca(30 + 1.96 * 8, 46, .4)
comprueba("r-cuadrado", 1 - F(300, 400), 1 - F(8, 10) * F(60, 50))

# Diagnóstico
comprueba("diagnostico", 12 / (5 * sqrt(1 - .36)), F(400 * 5, 100))

# Influencia
h = [F(1, 4) + F((v - 3) ** 2, 14) for v in x]
for u, v in zip(h, (.54, .25, .32, .89)):
    cerca(u, v, .005)
assert sum(h) == 2 and mco(X[:3], y[:3])[1] == 1
cerca(mco(X, [2, 4, 6, 2])[1], -.29, .005)
# la fórmula de Cook contra la definición: cuánto se mueven todas las predicciones al quitar el caso
for i in range(4):
    R = [j for j in range(4) if j != i]
    ai, bi = mco([X[j] for j in R], [y[j] for j in R])
    d1 = sum((a + b * v - ai - bi * v) ** 2 for v in x) / (2 * F(3))
    ri2 = e[i] ** 2 / (3 * (1 - h[i]))
    assert d1 == ri2 / 2 * h[i] / (1 - h[i])
    assert y[i] - ai - bi * x[i] == e[i] / (1 - h[i])  # dejar uno fuera
comprueba("influencia", F(1, 10) + F(36, 90), F(4, 2) * 1)

# Colinealidad
q = [1, 2, 2, 5]
R = r2([[1, v] for v in q], x)
assert R == F(121, 126)
cerca(R, .96, .001), cerca(1 / (1 - R), 25.2, .001), cerca(14 * (1 - R), .56, .005), cerca(sqrt(1 / (1 - R)), 5, .03), cerca(sqrt(R), .98, .001)
cerca(1 / (1 - .81), 5.26, .005), cerca(.045 * sqrt(1 / .19), .103, .0005), cerca(500 / .19, 2630, 3), cerca(2 / 1.9, 1.05, .005)
for r in (F(1, 2), F(9, 10), F(-3, 10)):  # inversa de [[1, r], [r, 1]]
    v, c = 1 / (1 - r * r), -r / (1 - r * r)
    assert v * 1 + c * r == 1 and v * r + c == 0
    assert 2 * v + 2 * c == 2 / (1 + r) and 2 * v - 2 * c == 2 / (1 - r)
comprueba("colinealidad", 1 / F(1, 4), sqrt(1 / .36))

# Categóricas
yy, D = [60, 64, 53, 57, 48, 52], [[1, 0, 0]] * 2 + [[1, 1, 0]] * 2 + [[1, 0, 1]] * 2
assert mco(D, yy) == [62, -7, -12]
assert mco([[1, 1, 0]] * 2 + [[1, 0, 1]] * 2 + [[1, 0, 0]] * 2, yy) == [50, 12, 5]
g = [62, 55, 50]
cerca(2 * S2(g) / F(8 + 8 + 8, 3), 9.08, .005)
comprueba("categoricas", F(40 + 6 + 15), F(4 + 3))

# Curvas
f = lambda v: 200 + 80 * v - F(8, 10) * v * v
assert f(50) == 2200 and f(30) == 1880 and max(range(20, 80), key=f) == 50 and 80 - F(16, 10) * 30 == 32 and 80 - F(16, 10) * 60 == -16 and f(105) < 0
r, uu, vv = Random(2), [], []
cerca(1 - 2 / 3.14159265, .36, .005)
n, sx = 200000, 0
for _ in range(n):  # correlación con la variable partida: raíz de 2/pi de la original
    z = r.gauss(0, 1)
    sx += abs(z)
cerca((sx / n) ** 2, .64, .01)
comprueba("curvas", F(120, 3), F(120 - 3 * 30))

# Predicción
cerca(sqrt(3 / 4), .87, .005), cerca(sqrt(3 * float(h[3])), 1.64, .005), cerca(3 * h[3], 2.68, .005)
cerca(sqrt(3.75), 1.94, .005), cerca(3 + 3 * h[3], 5.68, .005), cerca(sqrt(3 + 3 * h[3]), 2.38, .005)
k = sqrt(1 / 100 + 4 / 400)
t98 = 1.98447
cerca(k, .141, .0005), cerca(8 * k, 1.13, .005), cerca(sqrt(1 + k * k), 1.010, .0005), cerca(8 * sqrt(1 + k * k), 8.08, .005)
cerca(64 - t98 * 8 * k, 61.8, .05), cerca(64 + t98 * 8 * k, 66.2, .05), cerca(64 - t98 * 8 * sqrt(1 + k * k), 48, .05), cerca(64 + t98 * 8 * sqrt(1 + k * k), 80, .05)
cerca(64 - 1.96 * 8, 48.3, .05), cerca(64 + 1.96 * 8, 79.7, .05)
m = t98 * 8 * sqrt(1.01 + 900 / 400)
cerca(120 - m, 91, .5), cerca(120 + m, 149, .5)
cerca(5 - 4.30265 * sqrt(.75), 1.27, .005), cerca(5 + 4.30265 * sqrt(3.75), 13.33, .005)
comprueba("prediccion", 10 / sqrt(25), sqrt(104))

# Sobreajuste
assert 100 * (1 - F(11, 40)) == F(725, 10) and 100 * (1 + F(11, 40)) == F(1275, 10)
cerca(sqrt(72.5), 8.5, .05), cerca(sqrt(127.5), 11.3, .05), cerca(sqrt(100 * (1 - 11 / 400)), 9.9, .05), cerca(sqrt(100 * (1 + 11 / 400)), 10.1, .05)
H = [[F(1, 4) + F((u - 3) * (v - 3), 14) for v in x] for u in x]  # la traza es p, y de ahí salen los dos errores
assert sum(H[i][i] for i in range(4)) == 2 and all(sum(H[i][j] * H[j][l] for j in range(4)) == H[i][l] for i in range(4) for l in range(4))
comprueba("sobreajuste", F(120), F(45, 15))

# Validación cruzada
l = [u / (1 - v) for u, v in zip(e, h)]
for u, v in zip(l, (-2.15, -1.33, 2.95, 0)):
    cerca(u, v, .005)
cerca(1 - h[0], .464, .0005), cerca(1 - h[2], .679, .0005)
cv = sqrt(sum(v * v for v in l) / 4)
cerca(cv, 1.94, .005), cerca(sqrt(6 / 4), 1.22, .006), cerca(cv / sqrt(1.5), 1.59, .005)
comprueba("validacion-cruzada", sqrt(12), F(4) / F(8, 10))

# Criterios
for c, p in ((2, .157), (log(100), .032), (log(500), .013)):
    cerca(2 * (1 - N01.cdf(sqrt(c))), p, .0005)
for dev, p, aic, bic in ((620, 2, 624, 632.4), (604, 3, 610, 622.6), (598, 7, 612, 641.5)):
    assert dev + 2 * p == aic
    cerca(dev + p * log(500), bic, .05)
cerca(log(100), 4.6, .01), cerca(log(500), 6.2, .02), cerca(log(1000), 6.9, .01), cerca(4 * log(500), 24.9, .05)
comprueba("criterios", F(428), 420 + 4 * log(100))

# Ridge y lasso
cx, cy = [-2, 0, -1, 3], [-3, -1, 1, 3]
S = sum(v * v for v in cx)
assert S == 14 and F(sum(u * v for u, v in zip(cx, cy)), S) == 1
malla = [F(i, 1000) for i in range(-500, 2001)]
sc = lambda k: sum((v - k * u) ** 2 for u, v in zip(cx, cy))
assert min(malla, key=lambda k: sc(k) + 14 * k * k) == F(1, 2) and min(malla, key=lambda k: sc(k) + 14 * abs(k)) == F(1, 2) and min(malla, key=lambda k: sc(k) + 28 * abs(k)) == 0
cerca(min(malla, key=lambda k: sc(k) + 28 * k * k), .33, .005)
for be, v in ((F(2), F(4)), (F(2), F(1)), (F(1, 3), F(5))):
    err = lambda c: c * c * v + (1 - c) ** 2 * be * be
    c = be * be / (be * be + v)
    assert err(c) == c * v and err(c) < min(err(c + F(1, 50)), err(c - F(1, 50)), err(1))
assert F(4, 8) * 4 == 2
for bb, ri, la in ((2, 1, 1.5), (.8, .4, .3), (.3, .15, 0), (-.2, -.1, 0), (.05, .025, 0)):
    cerca(bb * 100 / 200, ri), cerca((1 if bb > 0 else -1) * max(abs(bb) - .5, 0), la)
comprueba("contraccion", F(4 * 50, 80), 4 - F(30, 100), F(4, 5))
print("Capítulo 28: modelos en la práctica, sin diferencias.")
