"""Capítulo 93: duraciones, llegadas y pronósticos."""
import random
from fractions import Fraction as F
from math import comb, erfc, exp, factorial, log, pi, sqrt

from comun import *  # noqa: F403

prom = lambda v: sum(v) / F(len(v))  # noqa: E731
CON, SIN = [(4, 1), (8, 1), (9, 0), (12, 0), (12, 0)], [(2, 1), (3, 1), (5, 1), (6, 1), (12, 0)]


def curva(g, desde=None):
    """Kaplan-Meier: lista de (mes, parte que sigue). Con `desde`, cada caso cuenta solo tras entrar."""
    e, s, r = desde or [0] * len(g), F(1), []
    for t in sorted({t for t, d in g if d}):
        n = sum(a < t <= b for a, (b, _) in zip(e, g))
        s *= 1 - F(sum(1 for b, d in g if b == t and d), n)
        r.append((t, s))
    return r


def area(g, plazo):
    a, t0, s = F(0), 0, F(1)
    for t, v in curva(g):
        if t >= plazo:
            break
        a, t0, s = a + (t - t0) * s, t, v
    return a + (plazo - t0) * s


# Comparación de curvas
esp = var = F(0)
for t, a, b, e in ((2, 5, 5, .5), (3, 5, 4, .56), (4, 5, 3, .63), (5, 4, 3, .57), (6, 4, 2, .67), (8, 4, 1, .8)):
    assert (sum(x >= t for x, _ in CON), sum(x >= t for x, _ in SIN)) == (a, b)
    cerca(a / (a + b), e, .0051)
    esp, var = esp + F(a, a + b), var + F(a * b, (a + b) ** 2)
cerca(float(esp), 3.72, .005), cerca(6 - float(esp), 2.28, .005)
z2 = float((2 - esp) ** 2)
cerca(z2 / float(esp) + z2 / (6 - float(esp)), 2.1, .05), cerca(z2 / float(var), 2.2, .05), cerca(erfc(sqrt(z2 / float(var) / 2)), .14, .005)
assert curva(CON)[-1][1] == F(3, 5) and curva(SIN)[-1][1] == F(1, 5)
comprueba("comparar-curvas", 5 * 12 / 30, 36 / 20 + 36 / 20)

# Tiempo dentro de un plazo
assert area(CON, 12) == F(96, 10) and area(SIN, 12) == F(56, 10) and area(CON, 6) == F(56, 10) and area(SIN, 6) == F(44, 10)
comprueba("tiempo-restringido", 2 + 4 * .7 + 4 * .5, (24 - 18) / (24 - 15))

# Duración por años
n, s, fuera = 200, F(1), 0
for quedan, dejan, mudan in ((200, 20, 10), (170, 17, 13), (140, 21, 9), (110, 11, 9), (90, 9, 0)):
    assert n == quedan
    s, n, fuera = s * (1 - F(dejan, quedan)), n - dejan - mudan, fuera + mudan
assert n == 81 and fuera == 41 and 200 - 81 - 41 == 78
cerca(float(s), .558, .0005), cerca(81 / 200, .41, .006), cerca(1 - 78 / 200, .61), cerca((.15 / .85) / (.1 / .9), 1.59, .005)
comprueba("duracion-periodos", 2 + 5 + 3, 100 * .8 * .9)

# Hechos que se repiten
D = [([2, 5, 9], 12), ([], 12), ([4], 6), ([5, 8], 10), ([3], 12)]
mcf = sum(F(1, sum(f >= e for _, f in D)) for d, _ in D for e in d)
assert mcf == F(3, 2) and sum(len(d) for d, _ in D) == 7 and F(7, 5) == F(14, 10) and sum(bool(d) for d, _ in D) == 4
comprueba("hecho-repetido", .6 + 2 / 8, 30 / (15 + 5))

# Entrada tardía
G, E = [(2, 1), (7, 1), (5, 1), (10, 0), (10, 0), (8, 1)], [0, 0, 3, 4, 0, 6]
assert curva(G, E)[-1][1] == F(1, 4) and curva(G)[-1][1] == F(1, 3) and F(60, 100) * F(30, 60) == F(3, 10)
comprueba("entrada-tardia", 100 * 90 / 200, sum(a < 6 <= b for a, b in ((0, 6), (2, 9), (5, 12), (7, 10))))

# Llegadas
poi = lambda k, m: exp(-m) * m ** k / factorial(k)  # noqa: E731
cerca(100 * (1 - exp(-.2)), 18, .2), cerca(100 * exp(-3), 5, .05), cerca(100 * exp(-1.5), 22, .4)
for g in range(5):
    for l in range(5):
        cerca(poi(g + l, 6) * comb(g + l, g) * .25 ** g * .75 ** l, poi(g, 1.5) * poi(l, 4.5), 1e-12)
cerca(poi(1, 6 * 2) * exp(-6 * 6) / poi(1, 6 * 8), 2 / 8, 1e-12)
tres = 1 - sum(poi(k, 12 / 52) for k in range(3))
cerca(100 * tres, .17, .005), cerca(5200 * tres, 9, .1), cerca(3 * 52, 156)
comprueba("llegadas", 100 * exp(-2), 100 * exp(-1))

# Lo que ve quien llega
for x, m, v, e in (([2, 14], 8, 12.5, 6.25), ([5, 15], 10, 12.5, 6.25), ([10], 10, 10, 5)):
    mu = prom(x)
    s2 = prom([(i - mu) ** 2 for i in x])
    visto = sum(F(i) * i for i in x) / sum(x)
    assert mu == m and visto == F(v) == mu + s2 / mu and visto / 2 == F(e) == mu / 2 + s2 / (2 * mu)
    assert sum(F(1, i) * F(i, sum(x)) for i in x) == 1 / mu
assert F(14, 16) == F(875, 1000) and (10 + 100 / 10) / 2 == 10
comprueba("inspeccion", 20 / 2 + 100 / 40, 3 / (1 / 2 + 1 / 10 + 1 / 10))

# Periodo de retorno
riesgo = lambda t, n: 100 * (1 - (1 - 1 / t) ** n)  # noqa: E731
for t, r in ((10, 96), (50, 45), (100, 26), (500, 6)):
    cerca(riesgo(t, 30), r, .5)
cerca(1 / (1 - .9 ** (1 / 30)), 285, .5), cerca(riesgo(20, 20), 64, .2), cerca(25 / 5, 5)
comprueba("periodo-retorno", riesgo(50, 25), 1 / (1 - .9 ** (1 / 20)))

# Máximos
K = lambda t: -sqrt(6) / pi * (.5772157 + log(-log(1 - 1 / t)))  # noqa: E731
for t, k in ((2, -.16), (10, 1.305), (50, 2.59), (100, 3.14)):
    cerca(K(t), k, .005)
b = 20 * sqrt(6) / pi
u = 80 - .5772157 * b
cerca(80 + 20 * K(50), 132, .2), cerca(80 + 2.054 * 20, 121, .1), cerca(1 / (1 - exp(-exp(-(121.1 - u) / b))), 25, .5), cerca(90 + 10 * K(10), 103, .1)
comprueba("maximos-anuales", 60 + K(10) * 10, 50 + K(100) * 15)

# Promedio de pronósticos
f, y = [F(90), F(100), F(125)], 110
m2 = prom(f)
assert m2 == 105 and (m2 - y) ** 2 == 25 == prom([(i - y) ** 2 for i in f]) - prom([(i - m2) ** 2 for i in f])
cerca(float(prom([(i - y) ** 2 for i in f])), 241.7, .05), cerca(float(prom([(i - m2) ** 2 for i in f])), 216.7, .05), cerca(float(prom([abs(i - y) for i in f])), 15), cerca(1 - sqrt(.75), .13, .005)
A, B, Y = (100, 130, 105), (120, 110, 121), (112, 118, 109)
err = lambda p: [abs(i - j) for i, j in zip(p, Y)]  # noqa: E731
assert err(A) == [12, 12, 4] and err(B) == [8, 8, 12] and err([F(i + j, 2) for i, j in zip(A, B)]) == [2, 2, 4]
comprueba("combinar-pronosticos", (200 + 240) / 2 - 210, 10 * sqrt(.75))

# Pronósticos que suman
d, v = [40, 35, 30], [4, 9, 12]
a = [F(i) + F(15 * j, 50) for i, j in zip(d, v)]
assert sum(v) + 25 == 50 and a == [F(412, 10), F(377, 10), F(336, 10)] and sum(a) == 120 - F(15 * 25, 50) == F(1125, 10)
for i, j in zip(d, (45.7, 40, 34.3)):
    cerca(120 * i / 105, j, .05)
comprueba("pronosticos-suman", 60 * 30 / 50, 10 * 6 / (2 + 6 + 2))

# Pedidos con ceros
y = [0, 0, 4, 0, 0, 0, 6, 0, 5, 0, 0, 0]
for f, a, c in ((0, 1.25, 6.42), (1.25, 1.88, 4.85)):
    cerca(sum(abs(i - f) for i in y) / 12, a, .0051), cerca(sum((i - f) ** 2 for i in y) / 12, c, .005)
assert prom([4, 6, 5]) == 5 and prom([3, 4, 2]) == 3
comprueba("demanda-intermitente", 8 / 4, (.8 * 5 + .2 * 10) / (.8 * 4 + .2 * 2))

# Efecto repartido
assert [sum((40, 60, 30, 0)[:i + 1]) for i in range(4)] == [40, 100, 130, 130]
comprueba("efecto-repartido", 3 * (2 + 5 + 1), 1300 / (40 + 90))

# Búsqueda de un quiebre: series sin cambio, con el mejor corte
cerca(6 / (8 * sqrt(1 / 10)), 2.4, .03)
random.seed(1)
mx = []
for _ in range(2000):
    x, S = [random.gauss(0, 1) for _ in range(40)], [0]
    for e in x:
        S.append(S[-1] + e)
    Q, mejor = sum(e * e for e in x), 0
    for k in range(6, 35):
        p, q = S[k] / k, (S[40] - S[k]) / (40 - k)
        mejor = max(mejor, abs(p - q) / sqrt((Q - k * p * p - (40 - k) * q * q) / 38 * (1 / k + 1 / (40 - k))))
    mx.append(mejor)
cerca(sum(e > 2.024 for e in mx) / 2000, .33, .03), cerca(sorted(mx)[1900], 3, .1)
comprueba("quiebre-serie", 5 / (10 * sqrt(2 / 30)), 200 * .33)
