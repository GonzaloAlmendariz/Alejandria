"""Capítulo 97: estudios resueltos."""
from fractions import Fraction as F
from math import sqrt

from comun import *  # noqa: F403

# Base recién llegada
quita = (12, 18, 20, 40)
assert 1250 - sum(quita) == 1160 and F(475, 1250) == F(38, 100) and F(406, 1160) == F(35, 100)
assert 475 - 406 <= sum(quita)
comprueba("caso-base", 900 - 10 - 25 - 65, 30 + 20 - 8)

# Satisfacción por agencias
s = [22, 19, 15, 23, 18, 20, 14, 19, 24, 16, 20, 18]
p = [F(v, 25) for v in s]
m = sum(p) / 12
de = sqrt(sum((v - m) ** 2 for v in p) / 11)
assert sum(s) == 228 and m == F(76, 100) and min(p) == F(56, 100) and max(p) == F(96, 100)
cerca(100 * de, 12.3, 0.05), cerca(100 * de / sqrt(12), 3.6, 0.06), cerca(76 - 2.201 * 100 * de / sqrt(12), 68, 0.5), cerca(76 + 2.201 * 100 * de / sqrt(12), 84, 0.5)
simple = 196 * sqrt(0.76 * 0.24 / 300)
cerca(76 - simple, 71, 0.5), cerca(76 + simple, 81, 0.5), cerca((2 * 100 * de / 4) ** 2, 38, 0.5)
assert 1.4 < 2.201 * 100 * de / sqrt(12) / simple < 1.7
cerca(56 - 196 * sqrt(0.56 * 0.44 / 25), 37, 0.6), cerca(56 + 196 * sqrt(0.56 * 0.44 / 25), 75, 0.6)
comprueba("caso-satisfaccion", 10 / sqrt(25), (12 / 2) ** 2)

# Dos estudios
assert F(900 * 47 + 300 * 27, 1200) == 42
cerca(100 * sqrt(0.47 * 0.53 / 900 + 0.48 * 0.52 / 800), 2.4, 0.05)
comprueba("caso-dos-cifras", 43 - 30, F(600 * 50 + 200 * 30, 800))

# Precio
P, Q = (20, 25, 30, 35), [F(v, 200) for v in (120, 96, 72, 40)]
assert [a * b for a, b in zip(P, Q)] == [12, 12, F(108, 10), 7] and [(a - 10) * b for a, b in zip(P, Q)] == [6, F(72, 10), F(72, 10), 5]
pm, qm = F(sum(P), 4), sum(Q) / 4
b1 = sum((a - pm) * (b - qm) for a, b in zip(P, Q)) / sum((a - pm) ** 2 for a in P)
cero = pm - qm / b1
cerca(-100 * b1, 2.6, 0.05), cerca((10 + cero) / 2, 26.5, 0.05), cerca(cero, 43, 0.1)
ee = [(a - 10) * sqrt(b * (1 - b) / 200) for a, b in zip(P, Q)]
cerca((ee[1] + ee[2]) / 2, 0.6, 0.05), cerca(1.96 * sqrt(ee[1] ** 2 + ee[2] ** 2), 1.7, 0.05)
comprueba("caso-precio", (40 - 16) * F(1, 4), 100 * F(12 * 6, 10) / 18)


# Factores: el sistema de tres correlaciones
def resuelve(A, c):
    M = [[F(v) for v in f] + [F(x)] for f, x in zip(A, c)]
    k = len(M)
    for i in range(k):
        M[i] = [v / M[i][i] for v in M[i]]
        for j in range(k):
            if j != i:
                M[j] = [a - M[j][i] * d for a, d in zip(M[j], M[i])]
    return [f[-1] for f in M]


R, r = ((1, F(1, 2), F(3, 5)), (F(1, 2), 1, F(2, 5)), (F(3, 5), F(2, 5), 1)), (F(60, 100), F(55, 100), F(50, 100))
be = resuelve(R, r)
R2 = sum(a * b for a, b in zip(be, r))
for v, w in zip(be, (0.34, 0.31, 0.17)):
    cerca(v, w, 0.005)
cerca(R2, 0.46, 0.005), cerca(0.34 * 0.6 + 0.31 * 0.55 + 0.17 * 0.5, 0.46, 0.005)
for i in range(3):
    inv = resuelve(R, [int(i == j) for j in range(3)])[i]
    cerca(sqrt((1 - R2) * inv / 396), 0.045, 0.005)
comprueba("caso-factores", 0.5 * 0.6 + 0.2 * 0.4, 0.30 * 0.5)

# Escala
alfa = lambda k, total: F(k, k - 1) * (1 - k / F(total))  # noqa: E731
sin, con = 5 + 12 * F(1, 2) - 8 * F(2, 5), 5 + 12 * F(1, 2) + 8 * F(2, 5)
assert sin == F(78, 10) and con == F(142, 10)
cerca(alfa(5, sin), 0.45, 0.005), cerca(alfa(5, con), 0.81, 0.005), cerca(alfa(4, 10), 0.80, 0.0001), cerca(0.3 / 0.75, 0.4, 0.001)
cerca(sqrt(con) / 5, 0.75, 0.005)
comprueba("caso-escala", 8 - 6, alfa(4, 8))

# Abandono
n, van = (500, 250, 150, 100), (26, 36, 46, 58)
assert [round(100 * a / b) for a, b in zip(van, n)] == [5, 14, 31, 58] and sum(n) == 1000 and round(1000 / sum(van)) == 6
queda = [40 * a - 10 * b for a, b in zip(van, n)]
assert sum(queda[2:]) == 1660 and sum(queda[1:]) == 600 and sum(queda) == -3360 and 10 / 40 == 0.25
assert [round(0.2 * sum(van[i:]), 1) for i in (2, 1, 0)] == [20.8, 28.0, 33.2]
comprueba("caso-abandono", F(100 * 6, 30), 10 * 120 - 100 * 5)

# Trimestres
assert F(420, 400) == F(462, 440) == F(105, 100) and 520 * 105 == 54600 and 480 * 105 == 50400
cerca(100 * (468 / 546 - 1), -14, 0.5), cerca(100 * (432 / 504 - 1), -14, 0.5)
assert 546 + 504 - 468 - 432 == 150 and 468 + 90 == 558
comprueba("caso-mensual", 800 * F(11, 10), 100 * (F(200, 250) - 1))

# Brecha
h, mu, sh, sm = (F(4, 10), F(6, 10)), (F(2, 10), F(8, 10)), (3300, 1800), (3000, 1750)
suma2 = lambda a, b: sum(x * y for x, y in zip(a, b))  # noqa: E731
assert suma2(h, sh) == 2400 and suma2(mu, sm) == 2000 and suma2(mu, sh) == 2100
assert suma2(h, sh) - suma2(h, sm) == 150 and suma2(h, sm) - suma2(mu, sm) == 250 and round(100 * 400 / 2400) == 17
comprueba("caso-brecha", F(3, 10) * 4000 + F(7, 10) * 2000, 2500 - 2300)
