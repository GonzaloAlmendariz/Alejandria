"""Capítulo 103: decibeles, no detectados, mezclas, focos, días sobre un límite, caudal, duplicados y sensores."""
from math import comb, log10, pi, sqrt
from random import Random
from comun import *  # noqa: F403

leq = lambda L: 10 * log10(sum(10 ** (x / 10) for x in L) / len(L))
az = Random(103)
# --- decibeles: las tres partes del teorema, con muchos ruidos ---
for _ in range(400):
    L = [az.uniform(20, 110) for _ in range(az.randint(1, 30))]
    q = leq(L)
    assert sum(L) / len(L) - 1e-9 <= q <= max(L) + 1e-9 and max(L) - 10 * log10(len(L)) <= q + 1e-9
    k = az.randint(1, 20)
    cerca(10 * log10(k * 10 ** (L[0] / 10)), L[0] + 10 * log10(k), 1e-9)
assert abs(leq([64] * 7) - 64) < 1e-9
calle = [60] * 9 + [80]
cerca(leq(calle), 70.4, .05), cerca(log10(1.09e7), 7.04, .005), cerca(leq([60, 80]), 77, .05)
assert sum(calle) / 10 == 62 and (9 * 6 + 8) / 10 == 6.2
cerca(leq([0] * 9 + [72]), 62, .05)
comprueba("promedio-decibeles", 75 + 10 * log10(2), leq([50, 70]), 90 - 10 * log10(10))

# --- no detectados: se prueban muchos valores posibles por debajo del límite ---
y = [6, 7, 8, 10, 14, 25]
med = lambda v: (lambda s, n: (s[(n - 1) // 2] + s[n // 2]) / 2)(sorted(v), len(v))
for _ in range(300):
    v = [az.uniform(0, 5) for _ in range(4)] + y
    assert 7 <= sum(v) / 10 <= 9 and med(v) == 6.5 and sum(a > 10 for a in v) == 2
cerca(sum(y) / 6, 11.7, .05)
comprueba("no-detectados", F(60 + 10, 20), med([.5, .1, .9, 2, 3, 4, 6, 9, 20]))

# --- muestras compuestas ---
ee = lambda sitios, ana, t=900, a=100: sqrt(t / sitios + a / ana)
assert [round(ee(*z), 1) for z in ((4, 4), (40, 4), (40, 40))] == [15.8, 6.9, 5.0]
assert (4 * 210, 4 * 200 + 40 * 10, 40 * 210) == (840, 1200, 8400) and 8400 / 1200 == 7
comprueba("muestras-compuestas", sqrt(400 / 10 + 36 / 2), F(3 * 20 + 240, 4))


# --- foco: la parte del cuadro a menos de R del punto más cercano, con una rejilla fina ---
def hallar(r, m=700):
    d = [((i + .5) / m - .5) ** 2 for i in range(m)]
    return sum(a + b <= r * r for a in d for b in d) / m ** 2


cerca(hallar(.4), pi * .16, .002), cerca(hallar(.6), .95, .003)
assert hallar(.7072) == 1
cerca(8 / .6, 13.3, .05), cerca(1 - (1 - pi * 64 / 1e4) ** 25, .40, .005)
assert pi * 25 / 22 ** 2 < .2 and (20 / 13.3) ** 2 > 2 and .57 < 25.7 / 2 / 22 < .59
cerca(pi * 100 / 1600, .20, .005)
comprueba("foco-malla", 100 * pi * 100 / 900, F(100, 25) ** 2)

# --- días sobre un límite ---
cerca(2 * 365 / 61, 12, .05), cerca(6 * 365 / 300, 7.3, .01)
cerca(comb(357, 61) / comb(365, 61), .23, .005)
assert (1 - 15 / 365) ** 20 > .4
comprueba("dias-excedidos", F(3 * 365, 120), sorted([82, 71, 66, 63, 58, 55, 53, 49, 47], reverse=True)[7])

# --- concentración con caudal ---
assert F(10 * 2 + 10 * 2 + 80 * 12, 100) == 10 and 960 / 1000 == .96
cerca(16 / 3, 5.3, .05)
comprueba("concentracion-caudal", F(5 * 8 + 20 * 3, 25), 2 * 4 * 86400 / 1000)

# --- duplicados: la fórmula de los pares, comprobada con todos los errores posibles ---
cerca(100 * 2 / 11, 18, .3), cerca(sqrt(18 / 10), 1.34, .005)
e = [-2, 0, 2]
assert F(sum((a - b) ** 2 for a in e for b in e), 9) / 2 == F(sum(a * a for a in e), 3)
cerca(100 / 1.5, 67, .5)
comprueba("duplicados-blancos", F(100 * 10, 50), F(100 * (12 - 4), 10))

# --- sensor ---
assert F(24 - 14, 40 - 20) == F(1, 2) and 14 - 10 == 4 and 4 + 30 == 34 < 50 < 60
comprueba("sensor-barato", 2 + .6 * 50, .524 * 40 - .0862 * 50 + 5.75)
