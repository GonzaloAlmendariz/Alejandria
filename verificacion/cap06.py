"""Capítulo 6: conglomerados, correlación intraclase, efecto de diseño, dos etapas y cubo."""
import json
import random
from itertools import product

from comun import *  # noqa: F403

random.seed(6)


def icc_def(G):
    m = media([v for g in G for v in g])
    par = [(a - m) * (b - m) for g in G for i, a in enumerate(g) for j, b in enumerate(g) if i != j]
    return media(par) / media([(v - m) ** 2 for g in G for v in g])


def sumas(G):
    t = [v for g in G for v in g]
    d = sum((v - media(g)) ** 2 for g in G for v in g)
    return d, sum((v - media(t)) ** 2 for v in t)


def var(v, p=None):
    m = E(v, p)
    return E([(x - m) ** 2 for x in v], p)


# Conglomerados, ICC y efecto de diseño exacto, enumerando todas las muestras.
for _ in range(40):
    C, B = random.randint(2, 5), random.randint(2, 4)
    G = [[F(random.randint(0, 12)) for _ in range(B)] for _ in range(C)]
    d, t = sumas(G)
    if t == 0:
        continue
    todos, r, N = [v for g in G for v in g], icc_def(G), C * B
    assert r == 1 - F(B, B - 1) * d / t and F(-1, B - 1) <= r <= 1
    assert (t - d) / t == (1 + (B - 1) * r) / B
    sb = S2([media(g) for g in G])
    for c in range(1, C):
        v = var([media([x for i in s for x in G[i]]) for s in muestras(C, c)])
        assert v == (1 - F(c, C)) * sb / c
        assert v / ((1 - F(c, C)) * S2(todos) / (c * B)) == F(N - 1, N - B) * (1 + (B - 1) * r)
casas = [[F(2), F(4)], [F(6), F(8)]]
assert icc_def(casas) == F(3, 5) and sumas(casas) == (4, 20)
assert var([F(3), F(7)]) / F(5, 3) == F(12, 5)
cerca(sqrt(2.4), 1.55, .005), cerca(2 / 2.4, .83, .005)

# Efecto corto: varianza de una suma con la matriz de covarianzas completa.
for c, b, r in ((3, 4, F(1, 5)), (5, 2, F(1, 2)), (2, 7, F(1, 10))):
    n = c * b
    v = sum((1 if i == j else r if i // b == j // b else 0) for i in range(n) for j in range(n)) * F(1, n * n)
    assert v * n == 1 + (b - 1) * r and n / (v * n) < c / r

# La Ciudad.
P = json.loads((RAIZ / "src/figuras/ciudad.json").read_text())
manz = lambda k: k // 150 * 6 + k % 30 // 5
fl = lambda a: sum(a) / len(a)
s2 = lambda a: sum((x - fl(a)) ** 2 for x in a) / (len(a) - 1)
for nombre, ic, ee4, em in (("parecidos", .77, 3.80, (1.7, 7.5, 2.8)), ("mezclados", .28, 2.40, None), ("revueltos", .05, 1.28, None)):
    y = P[nombre]
    M = [[y[k] for k in range(900) if manz(k) == q] for q in range(36)]
    d = sum(24 * s2(m) for m in M) / (899 * s2(y))
    r = 1 - 25 / 24 * d
    cerca(r, ic, .005)
    sb = s2([fl(m) for m in M])
    cerca(sqrt((1 - 4 / 36) * sb / 4), ee4, .006)
    cerca((sb / 4) / (s2(y) / 100), 899 / 875 * (1 + 24 * r), 1e-6)
    if em:
        cerca(d, .224, .0006), cerca(sb, 64.87, .006)
        cerca(sqrt(.88 * fl([s2(m) for m in M]) / 108), .39, .005), cerca(sqrt(.88 * s2(y) / 108), .81, .005)
        D = [s2([fl(M[q]) for q in range(36) if q // 18 * 2 + q % 6 // 3 == h]) for h in range(4)]
        emd = (2.8016 * sqrt(2 * s2(y) / 450), 2.8016 * sqrt(sb * 2 / 18), 2.8016 * sqrt(sum(D) * (1 / 4 + 1 / 5) / 16))
        for a, b in zip(emd, em):
            cerca(a, b, .05)
        atrapa = 0
        for _ in range(20000):
            x = [v for q in random.sample(range(36), 4) for v in M[q]]
            atrapa += abs(fl(x) - fl(y)) <= 1.96 * sqrt(8 / 9 * s2(x) / 100)
        cerca(atrapa / 20000, .31, .025)
        T = [[y[k] for k in range(900) if k // 450 * 2 + k % 30 // 15 == h] for h in range(4)]
        cerca(fl([s2(t) for t in T]) / s2(y), .32, .006)

# Tablas del efecto de diseño.
for b, d, ne, mar in ((1, 1, 1200, 2.8), (10, 1.9, 632, 3.9), (20, 2.9, 414, 4.8)):
    cerca(1 + (b - 1) * .1, d), cerca(1200 / d, ne, .5), cerca(196 * .5 / sqrt(1200 / d), mar, .05)
cerca(13664 / 1.399 ** 2, 6981, 1), cerca(13664 / 1.399, 9767, 1), cerca(1.114 ** 2, 1.2, .05), cerca(3.061 ** 2, 9.4, .05)

# Cuántos por manzana.
f = lambda b, k, r: (k + b) * (1 - r + b * r) / b
for k, r, o in ((10, .08, 10.7), (100, .08, 33.9), (9, .1, 9)):
    cerca(sqrt(k * (1 - r) / r), o, .05)
    assert min(range(1, 2000), key=lambda b: f(b / 10, k, r)) / 10 - sqrt(k * (1 - r) / r) < .1
cerca(500 / (1 + 24 * .08), 171, .5), cerca(500 / (1 + 9 * .08), 291, .5)
cerca(.95 / .05, 19), cerca(.7 / .3, 2.3, .04), cerca(sqrt(19 / (.7 / .3)), 2.9, .06)

# Dos etapas: enumeración completa con extracciones independientes.
for _ in range(12):
    G = [[F(random.randint(0, 9)) for _ in range(random.randint(2, 4))] for _ in range(3)]
    M, b = sum(map(len, G)), 2
    una = [(F(len(g), M) / len(muestras(len(g), b)), media([g[i] for i in s])) for g in G for s in muestras(len(g), b)]
    todos = [v for g in G for v in g]
    v1 = sum(F(len(g), M) * (media(g) - media(todos)) ** 2 for g in G)
    v2 = sum(F(len(g), M) * (1 - F(b, len(g))) * S2(g) / b for g in G)
    p2 = [(p * q, (x + y) / 2) for (p, x), (q, y) in product(una, una)]
    for ex, c in ((una, 1), (p2, 2)):
        p, x = zip(*ex)
        assert sum(p) == 1 and E(x, p) == media(todos) and var(x, p) == (v1 + v2) / c
T, si = [40, 30, 20, 10], [40, 50, 60, 70]
assert {F(m, 100) * F(5, m) for m in T} == {F(1, 20)}
assert sum(m * s for m, s in zip(T, si)) == 5000 and sum(m * m * s for m, s in zip(T, si)) == 140000 and sum(m * m for m in T) == 3000
for m, q in zip(T, (3.1, 4.2, 6.3, 12.5)):
    cerca(25 * 5 / m, q, .051)
assert F(10 * 40, 2000) * F(8, 32) == F(1, 20)

# Cubo: equilibrio, probabilidades y error con aterrizaje.
x = [10, 20, 30]
for e in ((0, 0, 1), (1, 1, 0), (0, 1, F(1, 3)), (1, 0, F(2, 3))):
    assert sum(2 * a * s for a, s in zip(x, e)) == 60


def vuelo():
    q = [.5] * 3
    while True:
        l = [i for i in range(3) if 1e-9 < q[i] < 1 - 1e-9]
        if len(l) < 2:
            break
        if len(l) == 3:
            a = random.random() * math.pi
            e1, e2 = (2 / sqrt(5), -1 / sqrt(5), 0), (3 / sqrt(70), 6 / sqrt(70), -5 / sqrt(70))
            u = [math.cos(a) * m + math.sin(a) * n for m, n in zip(e1, e2)]
        else:
            u = [0, 0, 0]
            u[l[0]], u[l[1]] = x[l[1]], -x[l[0]]
        cerca(sum(a * b for a, b in zip(x, u)), 0)
        paso = lambda s: min((1 - q[i]) / abs(u[i]) if s * u[i] > 0 else q[i] / abs(u[i]) for i in range(3) if abs(u[i]) > 1e-12)
        a, b = paso(1), paso(-1)
        t = a if random.random() < b / (a + b) else -b
        q = [min(1, max(0, v + t * w)) for v, w in zip(q, u)]
        cerca(sum(a * b for a, b in zip(x, q)), 30, 1e-6)
    return [float(random.random() < v) if 1e-9 < v < 1 - 1e-9 else round(v) for v in q]


V = [vuelo() for _ in range(40000)]
for i in range(3):
    cerca(fl([v[i] for v in V]), .5, .012)
cerca(sqrt(fl([(2 * sum(a * b for a, b in zip(x, v)) - 60) ** 2 for v in V])), 21, 1)
cerca(sqrt(1400), 37.4, .05)
assert 1 * F(1, 4) + 0 == F(1, 4) and [0 + 0, F(1, 4) * 20 + F(1, 2) * 30][1] == 20 == F(2, 3) * 30

comprueba("conglomerados", sqrt(.9 * 90 / 6))
comprueba("icc", 1 - 2 * F(6, 70), F(-1, 4), F(28))
comprueba("deff", 1 + 9 * .2, 1000 / 4, 1000 / 8.6 - 500 / 4.6)
comprueba("cuantos-manzana", 9)
comprueba("dos-etapas", 10, 20, F(100, 20))
comprueba("cubo", 120, F(1, 12) / (F(1, 4) + F(1, 12)))
comprueba("sortear-manzanas", 2.8 * sqrt(1.36))
cerca((1 + 29 * .3) / 600, .0162, 5e-5), cerca((1 + 59 * .3) / 1200, .0156, 5e-5)

# Lo que dicen las notas a mano y los bocetos
assert [round(1 + 19 * r, 2) for r in (0.02, 0.2)] == [1.38, 4.8]
assert round(1.7 * sqrt(1 + 24 * 0.77), 1) == 7.5
assert F(10 * 300, 2000) == F(3, 2) and round(25 / 24, 2) == 1.04
# errores comunes, en "Se confunde con"
assert round(60 / 0.10) == 600 and round(1 + 19 * 0.05, 2) == 1.95
dice("deff", "no pasa de 600"), dice("icc", "Con 20 por manzana, la varianza casi se duplica")
print("Capítulo 6: conglomerados, ICC, efecto de diseño, dos etapas y cubo, sin diferencias.")
