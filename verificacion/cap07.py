"""Capítulo 7: conglomerado último, réplicas, Rao-Scott, subgrupos y márgenes."""
import random
from itertools import product

from comun import *  # noqa: F403

random.seed(7)
var = lambda v: E([(x - media(v)) ** 2 for x in v])
fl = lambda a: sum(a) / len(a)


def t_fuera(q, v):
    a, b, n = 0, math.atan(q / sqrt(v)), 4000
    f = lambda x: math.cos(x) ** (v - 1)
    S = lambda a, b: (b - a) / n / 3 * (f(a) + f(b) + sum((4 if i % 2 else 2) * f(a + i * (b - a) / n) for i in range(1, n)))
    return 1 - S(0, b) / S(0, math.pi / 2)


def corte(v):
    a, b = 0, 50
    for _ in range(50):
        m = (a + b) / 2
        a, b = (m, b) if t_fuera(m, v) > .05 else (a, m)
    return a


# Conglomerado último con reposición: 16 muestras de dos z entre 2, 4, 6 y 8.
z = [F(v) for v in (2, 4, 6, 8)]
pares = list(product(z, z))
assert var([media(p) for p in pares]) == F(5, 2) == media([S2(p) / 2 for p in pares])
assert S2([F(3), F(7)]) == 8 and S2([F(2), F(8)]) == 18
for _ in range(15):
    v = [F(random.randint(0, 9)) for _ in range(4)]
    for c in (2, 3):
        m = list(product(v, repeat=c))
        assert var([media(x) for x in m]) == media([S2(x) / c for x in m])

# Sin reposición y con segunda etapa: el exceso es S_b²/C.
for _ in range(8):
    C, c = 4, 2
    G = [[F(random.randint(0, 9)) for _ in range(3)] for _ in range(C)]
    sub = [[media([g[i] for i in s]) for s in muestras(3, 2)] for g in G]
    est = [zz for s in muestras(C, c) for zz in product(*(sub[g] for g in s))]
    V, vg = var([media(x) for x in est]), media([var(s) for s in sub])
    sb = S2([media(g) for g in G])
    assert V == (1 - F(c, C)) * sb / c + vg / c
    assert media([S2(x) / c for x in est]) - V == sb / C

d = [F(v) for v in (18, 25, 21, 30, 26)]
assert media(d) == 24 and S2(d) / 5 == F(43, 10)
cerca(sqrt(4.3), 2.07, .005), cerca(corte(4), 2.78, .005)
cerca(24 - corte(4) * sqrt(4.3), 18.2, .06), cerca(24 + corte(4) * sqrt(4.3), 29.8, .06)
cerca(sqrt(404 / 12), 5.8, .01), cerca(sqrt(S2([31, 51]) / 2), 10)

# Réplicas.
for _ in range(20):
    c = random.randint(2, 7)
    v = [F(random.randint(-9, 20)) for _ in range(c)]
    j = [media(v[:g] + v[g + 1:]) for g in range(c)]
    assert F(c - 1, c) * sum((x - media(v)) ** 2 for x in j) == S2(v) / c
    assert var(v) / (c - 1) == S2(v) / c
    H = random.randint(1, 4)
    p = [[F(random.randint(0, 9)), F(random.randint(0, 9))] for _ in range(H)]
    th = sum(media(x) for x in p)
    r = [(sum(x) - th) ** 2 for x in product(*p)]
    assert media(r) == sum(S2(x) / 2 for x in p)
cuatro = [(1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1)]
assert all(sum(x[a] * x[b] for x in cuatro) == 0 for a, b in ((0, 1), (0, 2), (1, 2)))
assert media(d[1:]) == F(51, 2)
n, s = [20, 30, 20, 30], [14, 15, 8, 23]
r = [(60 - a) / (100 - b) for a, b in zip(s, n)]
for a, b, m in zip(r, (.575, .643, .650, .529), (-.025, .043, .050, -.071)):
    cerca(a, b, .0005), cerca(a - .6, m, .0006)
q = sum((x - .6) ** 2 for x in r)
cerca(q, .0101, .00005), cerca(.75 * q, .0075, .00005), cerca(sqrt(.75 * q), .087, .0005)
cerca(sqrt(4 / 3 * sum((a - .6 * b) ** 2 for a, b in zip(s, n))) / 100, .085, .0005), cerca(sqrt(.24 / 100), .049, .0005)

# Rao-Scott.
for _ in range(40):
    n1, n2 = random.randint(5, 30), random.randint(5, 30)
    a, b = random.randint(1, n1 - 1), random.randint(1, n2 - 1)
    p = F(a + b, n1 + n2)
    X2 = sum((o - e) ** 2 / e for o, e in ((a, n1 * p), (n1 - a, n1 * (1 - p)), (b, n2 * p), (n2 - b, n2 * (1 - p))))
    assert X2 == (F(a, n1) - F(b, n2)) ** 2 / (p * (1 - p) * (F(1, n1) + F(1, n2)))
for b, rho in ((4, F(1, 5)), (6, F(1, 10)), (20, F(1, 3))):
    w = [1 if i < b // 2 else -1 for i in range(b)]
    v = sum(w[i] * w[j] * (1 if i == j else rho) for i in range(b) for j in range(b)) * F(2, b) ** 2
    assert v / F(4, b) == 1 - rho
S, M = [16, 8, 12, 15, 9, 12, 4, 8, 11, 5], [9, 4, 8, 9, 5, 8, 3, 4, 8, 2]
p = [F(v, 20) for v in S]
assert S2(p[:5]) == S2(p[5:]) == F(1, 32) and sum(S[:5]) == sum(M) == 60 and sum(S) == 100
suelta = F(48, 10000)
dt = (S2(p[:5]) + S2(p[5:])) / 5 / suelta
ds = S2([F(m, 10) - F(x - m, 10) for m, x in zip(M, S)]) / 10 / suelta
for a, b, t in ((dt, 2.604, .0005), (ds, .833, .0005), (8 / dt, 3.07, .005), (8 / ds, 9.60, 1e-9), (t_fuera(sqrt(8 / dt), 8), .118, .0005), (t_fuera(sqrt(8 / ds), 9), .013, .0005), (2 * Phi(-sqrt(8)), .005, .0005), (corte(8) ** 2, 5.32, .005)):
    cerca(a, b, t)
cerca(.5042 / 19, .026, .001)

# Subgrupos.
z5 = [F(v) for v in (40, 0, 60, 0, 50)]
assert 5 * S2(z5) == 4000 and 3 * S2([v for v in z5 if v]) == 300
cerca(sqrt(4000), 63.2, .05), cerca(sqrt(300), 17.3, .05)

# Coeficiente de variación y márgenes.
e = sqrt(.05 * .95 / 400)
cerca(e, .0109, .00005), cerca(e / .05, .218, .0005), cerca(e / .95, .011, .0006), cerca(5 - 196 * e, 2.9, .05), cerca(5 + 196 * e, 7.1, .05)
cerca(98 / sqrt(1535), 2.5, .005), cerca(2.5 * sqrt(1.5), 3.1, .05), cerca(98 / sqrt(2400), 2, .005), cerca(98 / sqrt(200) / (98 / sqrt(1000)), 2.236, .001)
cerca(1200 / 1.72, 698, .5), cerca(98 / sqrt(1200) * sqrt(1.72), 3.7, .02)

comprueba("ultimo", sqrt(12), 24, 1 / .9)
comprueba("replicas", (15 * 40 - 68) / 14, sqrt(7 / 8 * .0032), sqrt(36 / 25))
comprueba("rao-scott", 200 * Phi(-1.96 / 2), 8 / 5.32, 0)
comprueba("subgrupos", sqrt(4 / 3 * 900))
comprueba("publicable", 140 / 8, 2 * .9 / (.1 * .15 ** 2))
comprueba("ficha-tecnica", 3.1 * sqrt(1.72))

# Lo que dicen las notas a mano y los bocetos
assert media([F(v) for v in (18, 25, 21, 30, 26)]) == 24 and F(36 + 1 + 9 + 36 + 4, 5 * 4) == F(43, 10)
assert round(98 / sqrt(200), 1) == 6.9 and F(2, 50) == F(4, 100) and round(100 * 2 / 3) == 67
assert round(100 * 1.5 / 0.1) == 1500 and round(1 + 19 * 0.08, 2) == 2.52
print("Capítulo 7: varianza estimada, réplicas, Rao-Scott y márgenes, sin diferencias.")
