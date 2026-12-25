"""Capítulo 208: modelos multinivel en la práctica."""
from fractions import Fraction as F
from itertools import product
from math import erfc, exp, log, pi, sqrt
from random import Random
from statistics import NormalDist, variance

from comun import *  # noqa: F403

Z = NormalDist().inv_cdf(0.75)

# Reparto entre niveles
A = [[10, 12, 14], [13, 15, 17], [11, 13, 15], [18, 20, 22]]
m = [F(sum(a), 3) for a in A]
vp, vd = variance(m), F(sum(variance(a) for a in A), 4)
assert m == [12, 15, 13, 20] and vp == F(38, 3) and vd == 4 and vp - vd / 3 == F(34, 3)
cerca((vp - vd / 3) / (vp - vd / 3 + vd), 0.74, 0.005)
# el teorema, con todas las muestras posibles: dos aulas al azar de dos valores y dos alumnos de dos valores
nivel, propio = (F(-3), F(3)), (F(-2), F(2))
vals = []
for t1, t2 in product(nivel, repeat=2):
    for e in product(propio, repeat=4):
        a, b = [t1 + e[0], t1 + e[1]], [t2 + e[2], t2 + e[3]]
        vals.append((variance([sum(a) / 2, sum(b) / 2]), (variance(a) + variance(b)) / 2))
assert sum(v for v, _ in vals) / len(vals) == 9 + F(4, 2) and sum(d for _, d in vals) / len(vals) == 4
cerca(sqrt(36 - 400 / 16), 3.3, 0.05)
cerca(11 / 411, 0.027, 0.0005)
comprueba("reparto-niveles", 9 - F(40, 10), 100 * F(5, 45), 12 / sqrt(16))


# Pendientes por grupo
def entre(x, a=100, c=-8, b=4):
    return a + 2 * c * x + b * x * x


assert [entre(x) for x in (0, 2, 6)] == [100, 84, 148] and min(range(7), key=entre) == 2
u = [(F(a), F(b)) for a, b in ((-3, 1), (0, 2), (1, -2), (2, -1))]  # cuatro escuelas, para rehacer (a) y el cambio del cero


def cov(p, q):
    mp, mq = sum(p) / len(p), sum(q) / len(q)
    return sum((a - mp) * (b - mq) for a, b in zip(p, q)) / len(p)


p0, p1 = zip(*u)
for x in (F(-2), F(1, 2), F(3)):
    en = [a + b * x for a, b in u]
    assert cov(en, en) == cov(p0, p0) + 2 * x * cov(p0, p1) + x * x * cov(p1, p1)
    assert cov(en, p1) == cov(p0, p1) + x * cov(p1, p1)
assert sqrt(9 / 25) == 0.6 and sqrt(4 / 25) == 0.4
cerca(3 - 1.96 * 2, -0.9, 0.05)
cerca(3 + 1.96 * 2, 6.9, 0.05)
cerca(3 - 1.96 * 0.6, 1.8, 0.05)
cerca(3 + 1.96 * 0.6, 4.2, 0.05)
cerca(Phi(-1.5), 0.067, 0.0005)
comprueba("pendientes-grupo", entre(5), F(6, 2), 100 * Phi(-1.6))


# Razón de momios mediana
def rmm(t2):
    return exp(Z * sqrt(2 * t2))


cerca(rmm(0.5), 1.96, 0.005)
cerca(Phi(2 * 0) - 0.5, 0)
cerca(Phi(Z) - Phi(-Z), 0.5, 1e-9)
cerca(Phi(-log(1.5)), 0.34, 0.005)
cerca(log(1.5), 0.405, 0.0006)
cerca(0.5 / (0.5 + pi**2 / 3), 0.13, 0.005)
cerca(rmm(4 * 0.3), rmm(0.3)**2, 1e-9)
az = Random(208)  # comprobación por simulación de la fórmula
d = sorted(exp(abs(az.gauss(0, sqrt(0.5)) - az.gauss(0, sqrt(0.5)))) for _ in range(200001))
cerca(d[100000], 1.96, 0.02)
comprueba("momios-mediana", rmm(0.32), (log(2) / Z)**2 / 2, 100 * Phi(-0.4))


# Centrado
def minimos(filas, y):  # mínimos cuadrados con fracciones
    k = len(filas[0])
    M = [[sum(F(f[i]) * f[j] for f in filas) for j in range(k)] + [sum(F(f[i]) * v for f, v in zip(filas, y))] for i in range(k)]
    for i in range(k):
        q = M[i][i]
        M[i] = [v / q for v in M[i]]
        for r in range(k):
            if r != i:
                M[r] = [a - M[r][i] * b for a, b in zip(M[r], M[i])]
    return [f[-1] for f in M]


x, xm, y = [3, 5, 5, 7, 7, 9], [4, 4, 6, 6, 8, 8], [38, 42, 48, 52, 58, 62]
cerca(minimos([[1, a] for a in x], y)[1], 4.18, 0.005)
assert minimos([[1, a - b, b] for a, b in zip(x, xm)], y)[1:] == [2, 5]
assert minimos([[1, a, b] for a, b in zip(x, xm)], y) == [20, 2, 3]
comprueba("centrar-variable", 4 - 1.5, 20 + 2 * 6 + 3 * 6)


# Variable del grupo
def ee(J, n, t2, s2):
    return sqrt(2 / J * (t2 + s2 / n))


for a, b in ((ee(20, 25, 16, 100), 1.41), (ee(20, 100, 16, 100), 1.30), (ee(40, 25, 16, 100), 1), (sqrt(2 * 116 / 500), 0.68)):
    cerca(a, b, 0.005)
comprueba("variable-del-grupo", ee(10, 16, 9, 64), ee(10, 1e12, 9, 64))


# Pocos grupos: la t con 6 grados tiene área exacta
def dentro_t6(t):  # área entre -t y t, por Simpson
    from math import gamma
    k, n = gamma(3.5) / (sqrt(6 * pi) * gamma(3)), 2000
    g = lambda s: k * (1 + s * s / 6)**-3.5  # noqa: E731
    h = t / n
    return 2 * h / 3 * (g(0) + g(t) + sum((4 if i % 2 else 2) * g(i * h) for i in range(1, n)))


cerca(dentro_t6(2.447), 0.95, 0.0001)
for a, b in ((6 - 2.447 * 2.7, -0.6), (6 + 2.447 * 2.7, 12.6), (6 - 1.96 * 2.7, 0.7), (6 + 1.96 * 2.7, 11.3)):
    cerca(a, b, 0.05)
comprueba("pocos-grupos", 12 - 2 - 1, 2.447 * 3)

# Salida (las cifras de la tabla vienen de R, en la ficha)
cerca(10.89 / (10.89 + 68.44), 0.137, 0.0005)
cerca(sqrt(10.89), 3.30, 0.005)
cerca(sqrt(68.44), 8.27, 0.005)
for a, b in ((50.56 - 1.96 * 3.3, 44.1), (50.56 + 1.96 * 3.3, 57.0), (2.01 - 1.96 * 0.31, 1.4), (2.01 + 1.96 * 0.31, 2.6), (2.0107 / 0.311, 6.5)):
    cerca(a, b, 0.05)
comprueba("tabla-multinivel", 100 * F(12, 60), 60 - 1.96 * 5)

# Variación explicada
assert 1 - F(8, 20) == F(3, 5) and 1 - F(60, 80) == F(1, 4) and 1 - F(68, 100) == F(8, 25) and F(32 + 8, 100) == F(2, 5)
assert 1 - F(7, 5) == F(-2, 5)
comprueba("varianza-explicada", 100 * (1 - F(9, 12)), 15 - F(40, 5))

# Tres niveles
for a, b in ((4 / 30 + 12 / 60 + 64 / 1200, 0.387), (sqrt(4 / 30 + 12 / 60 + 64 / 1200), 0.62), (sqrt(16 / 60 + 64 / 1200), 0.57), (sqrt(80 / 1200), 0.26)):
    cerca(a, b, 0.005)
comprueba("nivel-omitido", F(16, 100), sqrt(5 / 20 + 15 / 60 + 60 / 600))
comprueba("niveles-cruzados", F(4, 80), 100 * F(9, 50))

# Puestos
P, E = [71, 68, 66, 65, 64, 62, 60, 57], 3
lim = 1.96 * sqrt(2) * E
cerca(lim, 8.3, 0.05)
assert sum(a - b > lim for i, a in enumerate(P) for b in P[i + 1:]) == 5
az, M = Random(1), 40000
rangos = [[] for _ in P]
for _ in range(M):
    v = [az.gauss(p, E) for p in P]
    for i, a in enumerate(v):
        rangos[i].append(1 + sum(b > a for b in v))
r = [(sorted(q)[int(0.025 * M)], sorted(q)[int(0.975 * M)]) for q in rangos]
assert r == [(1, 4), (1, 6), (1, 7), (1, 7), (2, 7), (2, 8), (3, 8), (5, 8)]
comprueba("puestos-inciertos", 1.96 * sqrt(2) * 2.5, 1.96 * sqrt(2) * 4 / 2)

# Varianza cero
p = erfc(sqrt(2.9 / 2))
cerca(2 * (-1202.85 + 1204.30), 2.9, 1e-9)
cerca(p, 0.089, 0.0005)
cerca(p / 2, 0.044, 0.0005)
cerca(erfc(sqrt(3.2 / 2)), 0.074, 0.0005)
comprueba("varianza-cero", erfc(sqrt(3.2 / 2)) / 2, NormalDist().inv_cdf(0.95)**2)

# Pesos por nivel
w = [2, 2, 4, 8]
B = [F(t * sum(w), sum(q * q for q in w)) for t in w]
assert [F(t * 4, 16) for t in w] == [F(1, 2), F(1, 2), 1, 2]
for a, b in zip(B + [sum(B)], (0.36, 0.36, 0.73, 1.45, 2.91)):
    cerca(a, b, 0.0051)
w = [1, 3, 4, 4]
comprueba("pesos-niveles", F(3 * 4, 12), F(sum(w)**2, sum(q * q for q in w)))
