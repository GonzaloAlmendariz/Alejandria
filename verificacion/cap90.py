"""Capítulo 90: más pruebas estadísticas."""
from fractions import Fraction as F
from itertools import combinations, permutations
from math import comb, erfc, exp, log, pi, sqrt

from comun import *  # noqa: F403

prom = lambda v: sum(v) / F(len(v))  # noqa: E731
dos = lambda z: erfc(abs(z) / sqrt(2))  # noqa: E731


def ji(t):
    N, R, C = sum(map(sum, t)), [sum(f) for f in t], [sum(c) for c in zip(*t)]
    return sum(F(t[i][j] * N - R[i] * C[j]) ** 2 / (N * R[i] * C[j]) for i in range(len(R)) for j in range(len(C)))


# Elegir: solo cuentas de la tabla de edades
comprueba("que-prueba")

# Pruebas como regresiones
g, y = [0, 0, 1, 1], [F(2), F(4), F(6), F(8)]
sg = sum((a - prom(g)) ** 2 for a in g)
b = sum((a - prom(g)) * c for a, c in zip(g, y)) / sg
a0 = prom(y) - b * prom(g)
res = sum((c - a0 - b * a) ** 2 for a, c in zip(g, y))
assert (a0, b, sg, res) == (3, 4, 1, 4) and b * b / (res / 2 / sg) == 8
cerca(sqrt(8), 2.83, .002), cerca(sqrt(2), 1.41, .005)
for n0, n1 in ((3, 7), (10, 4)):
    m = F(n1, n0 + n1)
    assert n1 * (1 - m) ** 2 + n0 * m * m == F(n0 * n1, n0 + n1)
comprueba("pruebas-modelo", 58 - 52, sqrt(6.25))

# McNemar
n, sg, b, c = 400, 120, 64, 36
assert n - sg - b - c == 180 and 100 * F(sg + c, n) == 39 and 100 * F(sg + b, n) == 46 and F((b - c) ** 2, b + c) == F(784, 100)
ee = sqrt(b + c - F((b - c) ** 2, n)) / n
d = [1] * b + [-1] * c + [0] * (n - b - c)
cerca(ee, sqrt(sum((v - prom(d)) ** 2 for v in d) / n / n), 1e-12), cerca(100 * ee, 2.48, .005)
cerca(7 - 196 * ee, 2.1, .06), cerca(7 + 196 * ee, 11.9, .06), cerca(64 / 36, 1.78, .003)
e2 = sqrt(.39 * .61 / 400 + .46 * .54 / 400)
cerca(100 * e2, 3.5, .02), cerca(7 - 196 * e2, .2, .04), cerca(7 + 196 * e2, 13.8, .04), cerca(dos(2.8), .005, .0002)
cerca(2 * sum(comb(100, k) for k in range(64, 101)) / 2**100, .0066, .0001)
assert 2 * F(1, 2**5) > F(5, 100) > 2 * F(1, 2**6)
comprueba("mcnemar", F(16 ** 2, 64), 100 * F(90 - 60, 500))

# Signos
sig = lambda k, n: 2 * F(sum(comb(n, j) for j in range(k, n + 1)), 2**n)  # noqa: E731
assert comb(12, 10) == 66 and sig(10, 12) == F(79 * 2, 4096)
cerca(sig(10, 12), .039, .0005), cerca(sig(9, 12), .146, .0005), cerca(sig(11, 15), .118, .0005), cerca(sig(11, 15), .12, .002), cerca(sig(5, 5), .0625, 1e-9), cerca(sig(6, 6), .031, .0003)
cerca(pi / 2, 1.57, .001)
comprueba("prueba-signos", sig(7, 7), next(k for k in range(1, 20) if sig(k, k) < F(5, 100)))

# Residuos ajustados
t = [[120, 50, 30], [40, 30, 30], [40, 40, 20]]
N, R, C = 400, [sum(f) for f in t], [sum(c) for c in zip(*t)]
assert C == [200, 120, 80] and R == [200, 100, 100] and ji(t) == F(41, 2)
dice = [[4, -2.18, -2.5], [-2.31, 0, 2.89], [-2.31, 2.52, 0]]
for i in range(3):
    for j in range(3):
        E = F(R[i] * C[j], N)
        r = (t[i][j] - E) / sqrt(E * (1 - F(R[i], N)) * (1 - F(C[j], N)))
        p1, p2, p = F(t[i][j], R[i]), F(C[j] - t[i][j], N - R[i]), F(C[j], N)
        cerca(r, dice[i][j], .006), cerca(r, (p1 - p2) / sqrt(p * (1 - p) * (F(1, R[i]) + F(1, N - R[i]))), 1e-9)
        cerca(r * r, ji([[t[i][j], R[i] - t[i][j]], [C[j] - t[i][j], N - R[i] - C[j] + t[i][j]]]), 1e-9)
cerca(dos(2.773), .05 / 9, 2e-5), cerca(100 * F(50, 300), 17, .4), cerca(sqrt(12), 3.46, .005)
comprueba("residuos-ajustados", F(75 - 60, 6), sqrt(50 * .75 * .5))

# V de Cramér
v = lambda x, n, k: sqrt(x / (n * (k - 1)))  # noqa: E731
vc = lambda x, n, k: sqrt(max(0, x / n - (k - 1) ** 2 / (n - 1)) / (k - 1 - (k - 1) ** 2 / (n - 1)))  # noqa: E731
cerca(v(20.5, 400, 3), .16, .001), cerca(v(205, 4000, 3), .16, .001), cerca(vc(20.5, 400, 3), .144, .0005), cerca(vc(2.05, 40, 3), 0, 1e-12)
comprueba("v-cramer", v(20, 500, 2), 6 * F(1200, 300))

# Gamma y tau-b
t = [[30, 20, 10], [20, 20, 20], [10, 20, 30]]
gente = [(i, j) for i in range(3) for j in range(3) for _ in range(t[i][j])]
A = D = Ti = Tj = 0
for (a, b), (c, d) in combinations(gente, 2):
    s = (a - c) * (b - d)
    A, D, Ti, Tj = A + (s > 0), D + (s < 0), Ti + (a == c), Tj + (b == d)
P = comb(180, 2)
assert (A, D, P) == (5300, 2100, 16110) and 2 * (A + D) < P
cerca(F(A - D, A + D), .43, .003), cerca((A - D) / sqrt((P - Ti) * (P - Tj)), .30, .004), cerca(100 * F(A, A + D), 72, .5), cerca(F(1000, 1400), .71, .005)
comprueba("gamma-ordinal", F(400, 800), 40 * 30)

# Tendencia
s, p = [30, 39, 45], F(38, 100)
sce = sum(100 * (F(k, 100) - p) ** 2 for k in s)
tot = sce / (p * (1 - p))
b = F(45 - 30, 200)
rec = b * b * 200 / (p * (1 - p))
assert tot == ji([[k, 100 - k] for k in s]) and sce == F(114, 100) and b == F(75, 1000)
assert tot - rec == sum(100 * (F(k, 100) - p - b * (x - 1)) ** 2 for x, k in enumerate(s)) / (p * (1 - p))
cerca(tot, 4.84, .005), cerca(rec, 4.78, .006), cerca(tot - rec, .06, .005), cerca(sqrt(rec), 2.19, .006), cerca(dos(sqrt(rec)), .03, .002), cerca(exp(-tot / 2), .09, .002)
em = sqrt(p * (1 - p) / 200)
cerca(7.5 - 196 * em, .8, .05), cerca(7.5 + 196 * em, 14.2, .05)
comprueba("tendencia-proporcion", 14.2 - 9.1, F(38 - 20, 2))

# Rangos: Kruskal y Friedman
H = F(12, 90) * (F(49, 3) + F(196, 3) + F(576, 3)) - 30
cerca(H, 6.49, .002), cerca(exp(-H / 2), .04, .002)
dias = [[2, 3, 5], [4, 7, 8], [9, 10, 30]]
orden = sorted(sum(dias, []))
assert [sum(orden.index(k) + 1 for k in f) for f in dias] == [7, 14, 24]
cerca(-2 * log(.05), 5.99, .002)
comprueba("kruskal", prom([1, 3, 4, 8]), prom(range(1, 51)))
filas = [(1, 2, 3)] * 5 + [(1, 3, 2)] * 2 + [(2, 1, 3)] * 2 + [(3, 2, 1)]
S = [sum(c) for c in zip(*filas)]
Q = F(12, 10 * 3 * 4) * sum(k * k for k in S) - 120
assert S == [14, 20, 26] and Q == F(72, 10) and Q / 20 == F(36, 100)
cerca(exp(-3.6), .03, .003)
comprueba("friedman", 12 * 3, F(24, 60))

# Comparar grupos: Holm, con todas las ordenaciones de seis valores
def holm(p, a=F(5, 100)):
    m, sale = len(p), set()
    for k, i in enumerate(sorted(range(m), key=lambda i: p[i])):
        if p[i] > a / (m - k):
            break
        sale.add(i)
    return sale


p = [F(k, 1000) for k in (4, 9, 12, 30, 200, 600)]
assert holm(p) == {0, 1, 2} and sum(k <= F(5, 600) for k in p) == 1 and sum(k < F(5, 100) for k in p) == 4
for q in permutations(p):
    assert {i for i in range(6) if q[i] <= F(5, 600)} <= holm(q)
assert holm([F(10, 1000), F(30, 1000), F(40, 1000)]) == {0} and comb(10, 2) == 45
cerca(3.698 * 10 / 5, 7.4, .01), cerca(1.985 * 10 * sqrt(2 / 25), 5.6, .02), cerca(2.694 * 10 * sqrt(2 / 25), 7.6, .03)
comprueba("comparar-grupos", comb(5, 2), F(5, 900))

# Welch: el valor esperado de la F común, y la simulación en R de la ficha
arriba = sum(s * s * (1 - n / 100) for n, s in ((60, 5), (30, 10), (10, 20))) / 2
abajo = sum((n - 1) * s * s for n, s in ((60, 5), (30, 10), (10, 20))) / 97
assert arriba / abajo > 2.5
cerca(5 / sqrt(60), .65, .005), cerca(29 / 5, 6, .3)
comprueba("varianzas-distintas", 200 * F(29 - 5, 100), 20 / sqrt(10))

# Kolmogorov
Ph = lambda z: erfc(-z / sqrt(2)) / 2  # noqa: E731
for x, a, b in ((10, 16, 2), (20, 31, 16), (30, 50, 50), (40, 69, 84), (50, 84, 98)):
    cerca(100 * Ph((x - 30) / 20), a, .5), cerca(100 * Ph((x - 30) / 10), b, .5)
cerca(100 * max(Ph((x / 10 - 30) / 20) - Ph((x / 10 - 30) / 10) for x in range(600)), 16.5, .45)
cerca(1.36 * sqrt(400 / 40000), .136, 1e-9)
comprueba("kolmogorov", max(42 - 35, 70 - 58, 88 - 85), 1.36 * sqrt(.02))

# Normalidad
for n, z, m in ((20, .9, .11), (50, 1.4, .07), (200, 2.9, .04), (1000, 6.5, .02)):
    cerca(.5 / sqrt(6 / n), z, .06), cerca(.5 / sqrt(n), m, .005)
comprueba("probar-normalidad", .6 / sqrt(6 / 150), .6 / 12)

# Medidas repetidas
t = [[4, 6, 8], [6, 7, 11], [2, 5, 8], [8, 10, 9]]
G = prom(sum(t, []))
tot = sum((v - G) ** 2 for f in t for v in f)
mo, pe = 4 * sum((prom(c) - G) ** 2 for c in zip(*t)), 3 * sum((prom(f) - G) ** 2 for f in t)
assert (G, tot, mo, pe) == (7, 72, 32, 30) and F(mo, 2) / F(tot - mo - pe, 6) == F(96, 10) and F(mo, 2) / F(tot - mo, 9) == F(36, 10)
comprueba("medidas-repetidas", 200 - 60 - 110, 14 * 3)
