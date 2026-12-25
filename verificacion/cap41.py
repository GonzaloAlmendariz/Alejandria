"""Capítulo 41: precios, series y pronósticos."""
from random import Random

from comun import *  # noqa: F403

# Índices de precios: arroz y pollo
p0, p1, q0, q1 = (F(4), F(10)), (F(6), F(11)), (F(10), F(6)), (F(5), F(8))
por = lambda a, b: sum(x * y for x, y in zip(a, b))


def las(a, b, q, r):
    return por(b, q) / por(a, q)


def paa(a, b, q, r):
    return por(b, r) / por(a, r)


L, P = las(p0, p1, q0, q1), paa(p0, p1, q0, q1)
assert (L, P) == (F(126, 100), F(118, 100))
cerca(sqrt(L * P), 1.22, .005)
s = [a * b / por(p0, q0) for a, b in zip(p0, q0)]
r, g = [b / a for a, b in zip(p0, p1)], [b / a for a, b in zip(q0, q1)]
assert s == [F(4, 10), F(6, 10)] and r == [F(3, 2), F(11, 10)] and por(s, r) == L
Q = por(s, g)
cov = sum(w * (a - L) * (b - Q) for w, a, b in zip(s, r, g))
assert Q == 1 and cov == F(-8, 100) and P - L == cov / Q
assert las(p1, p0, q1, q0) == 1 / P and paa(p1, p0, q1, q0) == 1 / L
cerca(L / P, 1.068, .0005)
rnd = Random(3)
for _ in range(200):
    a, b, c, d = ([F(rnd.randint(1, 30)) for _ in range(4)] for _ in range(4))
    w = [x * y / por(a, c) for x, y in zip(a, c)]
    R, G = [y / x for x, y in zip(a, b)], [y / x for x, y in zip(c, d)]
    l, k = por(w, R), por(w, G)
    assert l == las(a, b, c, d) and paa(a, b, c, d) - l == sum(x * (y - l) * (z - k) for x, y, z in zip(w, R, G)) / k
    assert las(a, [3 * x for x in a], c, d) == paa(a, [3 * x for x in a], c, d) == 3
assert F(25 * 12 + 35 * 4 + 40 * 3, 100) == F(56, 10) and F(50 * 12 + 30 * 4 + 20 * 3, 100) == F(78, 10)
comprueba("numeros-indice", F(30 * 20 + 70 * 5, 100), F(3 * 10 + F(11, 2) * 8) / F(2 * 10 + 5 * 8))

# Soles de un mismo año
cerca(1.10 / 1.08 - 1, .0185, .00005), cerca(F(588, 600), .98, 1e-9), cerca(F(560 * 120, 115), 584, .5), cerca(2 / 1.8 - 1, .11, .002)
comprueba("deflactar", 200 * F(114, 95), 100 * (F(112, 105) - 1))

# Empalme
assert F(108) * F(140, 100) == F(1512, 10) and F(1116, 10) * F(14, 10) == F(15624, 100)
cerca(F(15624, 13200), 1.184, .0005)
comprueba("cambio-base", F(110 * 125, 100), F(80, 120) * 100)

# Variaciones
m = 102 / 100.5
cerca(m, 1.0149, .00005), cerca(102 / 96, 1.0625, 1e-9), cerca(m ** 12, 1.195, .0005), cerca(1.02 ** 12, 1.268, .0005)
comprueba("variaciones", 100 * (F(102, 100) ** 3 - 1), 100 * (F(8, 10) * F(12, 10) - 1))

# Partes de una serie
y = [16, 24, 22, 30, 24, 32, 30, 38]
T = [F(y[t - 2] + y[t + 2], 2) / 4 + F(sum(y[t - 1:t + 2]), 4) for t in range(2, 6)]
assert T == [24, 26, 28, 30] and [y[t] - T[t - 2] for t in range(2, 6)] == [-2, 4, -4, 2]
est = [-4, 2, -2, 4]
assert [v - est[t % 4] for t, v in enumerate(y)] == [20, 22, 24, 26, 28, 30, 32, 34]
comprueba("descomposicion-serie", (F(10 + 18, 2) + 14 + 18 + 14) / 4, 540 / F(135, 100))

# Pronósticos de referencia
assert F(sum(y), 8) == 27 and y[-4] == 24 and 36 + est[0] == 32
cerca(38 + F(38 - 16, 7), 41.1, .05)
comprueba("pronostico-simple", 60 + 3 * F(60 - 40, 10), 1.96 * 5 * 2)

# Suavizamiento
d, a, l, niveles = [1, 3, 4, 8], F(1, 2), F(1), []
for v in d:
    l += a * (v - l)
    niveles.append(l)
assert niveles == [1, 2, 3, F(11, 2)]
pesos = [a * (1 - a) ** k for k in range(4)]
assert por(pesos, d[::-1]) + (1 - a) ** 4 == F(11, 2) and sum(pesos) + (1 - a) ** 4 == 1 and 1 + 4 * a * a == 2
cerca(5 * sqrt(1 + 11 * .09), 7.05, .005), cerca(1.96 * 7.05, 13.8, .05), cerca(.9 ** 10, .35, .005)
for al in (.2, .5):
    cerca(sum(k * al * (1 - al) ** k for k in range(500)), (1 - al) / al, 1e-6)
x = Random(5)
err = []
for _ in range(30000):  # Varianza a cinco pasos con alfa 0.5: el doble.
    n, z = 0.0, 0.0
    for _ in range(5):
        e = x.gauss(0, 1)
        z, n = n + e, n + .5 * e
    err.append(z * z)
cerca(sum(err) / len(err), 2, .06)
comprueba("suavizamiento", 200 + F(2, 10) * 50, F(4, 10) * F(6, 10) ** 2, 4 * sqrt(1 + 8 * F(1, 4)))

# ARIMA
f, v = F(7, 10), F(60)
sal = []
for _ in range(12):
    v = 12 + f * v
    sal.append(v)
assert sal[:2] == [54, F(498, 10)] and sal[2] == 40 + f ** 3 * 20
cerca(sal[2], 46.9, .05), cerca(sal[11], 40.3, .05)
comprueba("arima", F(10) / (1 - F(8, 10)), 100 + F(1, 4) * 40)

# Error de un pronóstico
real, pron = (100, 110, 90, 120), (104, 105, 98, 110)
e = [a - b for a, b in zip(real, pron)]
assert e == [-4, 5, -8, 10] and F(sum(map(abs, e)), 4) == F(675, 100) and F(675, 900) == F(3, 4)
cerca(sqrt(sum(k * k for k in e) / 4), 7.16, .005), cerca(sum(100 * abs(k) / z for k, z in zip(e, real)) / 4, 6.4, .05)
comprueba("error-pronostico", F(12, 8), F(3 + 5 + 1 + 7, 4))

# Total de un año
cerca(15 * sqrt(12), 52, .5), cerca(1.2816 * 15 * sqrt(12), 66.6, .1), cerca(1.2816 * 180, 230.7, .1), cerca(sqrt(144 * 100 + 12 * 125), 126, .5), cerca(1.2816 * 126, 161, .6)
cerca(Phi(1.28) - Phi(-1.28), .8, .001)
comprueba("abanico", 1.96 * sqrt(4 * 100), 1.28 * 25)
print("Capítulo 41: índices, series y pronósticos, sin diferencias.")
