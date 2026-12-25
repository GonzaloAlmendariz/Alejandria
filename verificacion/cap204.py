"""Capítulo 204: cifras de la economía."""
from fractions import Fraction as F
from math import log, sqrt
from random import Random

from comun import *  # noqa: F403

# Producto
assert sum((20, 50, 90)) - sum((0, 20, 50)) == 90 and sum((20, 50, 90)) == 160
cerca(100 * (1.08 / (1.03 * 1.01) - 1), 3.8, 0.05)
comprueba("producto-interno", F(500 - 320), 100 * (1.10 / (1.04 * 1.015) - 1))

# Aportes: con un total de 1000, sumando los montos de cada sector
w, g = (600, 150, 120, 130), (3, -2, 10, 1)
antes, despues = sum(w), sum(F(a * (100 + b), 100) for a, b in zip(w, g))
assert 100 * (despues / antes - 1) == F(283, 100) == sum(F(a * b, 1000) for a, b in zip(w, g))
comprueba("aporte-crecimiento", F(8 * 15, 100), F(15, 10) / F(1, 10))

# Arrastre
x = [100, 102, 104, 106]
m = F(sum(x), 4)
cerca(100 * (106 / m - 1), 2.9, 0.05)
cerca(100 * (F(108 + 110 + 112 + 114, 4) / m - 1), 7.8, 0.05)
comprueba("arrastre", 100 * (F(206, 200) - 1), F(96 + 97 + 98 + 99, 4) - 100)

# Revisiones
p, f = [31, 20, 12, 26, 4, 19], [24, 25, 9, 30, -2, 26]
r = [b - a for a, b in zip(p, f)]
assert r == [-7, 5, -3, 4, -6, 7] and sum(r) == 0 and sum(map(abs, r)) == 32
cerca(3.2 / 6, 0.53, 0.005)
cerca(Phi(1.645), 0.95, 0.0005)
comprueba("revision-cifras", F(4 + 6 + 2 + 8, 40), 1.5 - 1.645 * 0.8)

# Paridad
assert F(300, 150) == 2 and 3000 / 3.75 == 800 and F(3000, 2) == 1500
cerca(2 / 3.75, 0.53, 0.005)
comprueba("paridad-compra", F(90, 50), 5400 / F(9, 5))

# Tipo de cambio real
cerca(3.85 / 3.50, 1.10, 1e-9)
cerca(100 * (1.10 * 1.02 / 1.04 - 1), 7.9, 0.05)
cerca(100 * (1.10 * 1.02 - 1), 12.2, 0.05)
cerca(1.40 / 1.45, 0.97, 0.005)
comprueba("tipo-cambio-real", 100 * (1.06 * 1.05 / 1.02 - 1), 5.5 * 3.75 / 16.5)

# Productividad por sectores
s0, s1, p0, p1 = (F(1, 2), F(1, 2)), (F(2, 5), F(3, 5)), (10, 30), (12, 30)
dentro = sum(a * (c - b) for a, b, c in zip(s0, p0, p1))
entre = sum((b - a) * c for a, b, c in zip(s0, s1, p0))
ambos = sum((b - a) * (d - c) for a, b, c, d in zip(s0, s1, p0, p1))
total = sum(a * b for a, b in zip(s1, p1)) - sum(a * b for a, b in zip(s0, p0))
assert (dentro, entre, ambos) == (1, 2, F(-1, 5)) and total == dentro + entre + ambos == F(14, 5)
cerca(float(entre / total), 0.7, 0.05)
comprueba("productividad-sectores", F(3, 10) * 5, F(1, 10) * (20 - 8))

# Fuentes del crecimiento
cerca(5 - 0.4 * 6 - 0.6 * 2, 1.4, 1e-9)
cerca(5 - 0.5 * 6 - 0.5 * 2, 1, 1e-9)
assert [round(100 * v / 5) for v in (2.4, 1.2, 1.4)] == [48, 24, 28]
comprueba("fuentes-crecimiento", 4 - 0.4 * 3 - 0.6 * 1.5, 100 * (2 - 0.4 * 3) / 2)

# Insumo-producto, con fracciones
A = [[F(1, 5), F(3, 10)], [F(2, 5), F(1, 10)]]


def por(a, b):
    return [[sum(a[i][k] * b[k][j] for k in range(len(b))) for j in range(len(b[0]))] for i in range(len(a))]


def inversa(a):
    (p, q), (r, s) = a
    d = p * s - q * r
    return [[s / d, -q / d], [-r / d, p / d]]


def leon(a):
    return inversa([[(i == j) - a[i][j] for j in range(2)] for i in range(2)])


L = leon(A)
assert L == [[F(3, 2), F(1, 2)], [F(2, 3), F(4, 3)]]
fd = [[F(60)], [F(30)]]
x = por(L, fd)
assert x == [[105], [80]]
v = [1 - A[0][j] - A[1][j] for j in range(2)]
assert v == [F(2, 5), F(3, 5)] and v[0] * 105 + v[1] * 80 == 90
u1 = por(A, fd)
u2 = por(A, u1)
assert u1 == [[21], [27]] and sum(a[0] for a in u1) == 48 and u2 == [[F(123, 10)], [F(111, 10)]]
cerca(90 + 48 + 23.4, 161.4, 1e-9)
cerca(L[0][0] + L[1][0], 2.17, 0.005)
assert v[0] * L[0][0] + v[1] * L[1][0] == 1
M = leon([[F(7, 10) * c for c in fila] for fila in A])
cerca(M[0][0] + M[1][0], 1.63, 0.005)
comprueba("insumo-producto", 1 / (1 - 0.4), F(5, 4) * 100 + F(1, 2) * 40, 1 + F(1, 2) + F(1, 4))

# Rezagos
e = [2 * 0.6**i for i in range(200)]
for i, (a, b) in enumerate(((2, 2), (1.2, 3.2), (0.72, 3.92), (0.43, 4.35), (0.26, 4.61))):
    cerca(e[i], a, 0.005)
    cerca(sum(e[:i + 1]), b, 0.005)
cerca(sum(e), 5, 1e-9)
cerca(sum(e[:5]) / 5, 0.92, 0.005)
cerca(1 / (1 - 0.95), 20, 1e-9)
comprueba("rezagos", sum(3 * F(1, 4) ** i for i in range(40)), 100 * (1 - F(1, 2) ** 3))

# Paseo al azar: las falsas alarmas se simulan
z = Random(3)


def paseo(n):
    s, o = 0, []
    for _ in range(n):
        s += z.gauss(0, 1)
        o.append(s)
    return o


def alarma(a, b):
    n = len(a)
    p, q = sum(a) / n, sum(b) / n
    r = sum((s - p) * (t - q) for s, t in zip(a, b)) / sqrt(sum((s - p) ** 2 for s in a) * sum((t - q) ** 2 for t in b))
    return abs(r) * sqrt((n - 2) / (1 - r * r)) > 1.96


for n, veces, parte in ((20, 1500, 0.49), (50, 1500, 0.67), (200, 1000, 0.84)):
    cerca(sum(alarma(paseo(n), paseo(n)) for _ in range(veces)) / veces, parte, 0.05)
cambios = [alarma([z.gauss(0, 1) for _ in range(199)], [z.gauss(0, 1) for _ in range(199)]) for _ in range(1000)]
cerca(sum(cambios) / 1000, 0.05, 0.03)
comprueba("paseo-azar", 3 * sqrt(16), F(53), sqrt(F(36, 100)))

# Cointegración
for m, q in ((1, 70), (2, 49), (3, 34), (6, 12)):
    cerca(100 * 0.7**m, q, 0.5)
cerca(log(0.5) / log(0.7), 1.9, 0.05)
comprueba("cointegracion", 20 * F(3, 4) ** 2, log(0.5) / log(0.9))

# Precedencia
cerca(((120 - 90) / 2) / (90 / 35), 5.8, 0.05)
cerca(sqrt(120 / 37), 1.80, 0.005)
cerca(sqrt(90 / 35), 1.60, 0.005)
cerca(1 - sqrt(90 / 35) / sqrt(120 / 37), 0.11, 0.005)
comprueba("precede-granger", F(80 - 64, 1) / F(64, 32), F(50 - 1 - 3 - 3))
