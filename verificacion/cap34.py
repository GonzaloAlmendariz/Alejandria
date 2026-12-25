"""Capítulo 34: encuestas públicas e indicadores. Casos útiles, pesos, empleo, pobreza, carencias, puntajes y talla."""
import random
from itertools import combinations, product
from statistics import NormalDist

from comun import *  # noqa: F403

random.seed(34)
fi = NormalDist().cdf

# Casos útiles.
util = lambda n, p, r, d: n * p * r / d
cerca(util(12000, .04, .9, 2), 216), cerca(98 / sqrt(216), 6.7, .04), cerca(98 / sqrt(200), 6.9, .04), cerca(12000 * .04 * .9, 432)

# ENAHO: la ficha técnica de 2024, y personas contra hogares.
assert 24242 + 12352 == 36594 and 3815 + 1544 == 5359
cerca(11840 / 36594, .32, .005)
f, m = [200, 300, 250], [5, 2, 4]
cerca(100 * 200 / sum(f), 26.7, .05), cerca(100 * 1000 / sum(a * b for a, b in zip(f, m)), 38.5, .05)

# ENDES: la ficha de 2026 y el peso.
assert 14840 + 9260 + 12660 == 36760 and 1484 + 926 + 844 == 3254 and 14840 / 1484 == 10 == 9260 / 926 and 12660 / 844 == 15
cerca(100 * 1.3 / 3, 43.3, .05), cerca(100 * 1300000 / 3000000, 100 * 1.3 / 3), cerca(100 * 2 / 3, 66.7, .05)

# Empleo.
cerca(100 * 40 / 660, 6.1, .05), cerca(100 * 20 / 640, 3.1, .05), cerca(100 * 308.1 / 6188, 5.0, .05)

# Pobreza: las cuatro casas, por fracciones.
Y, z = [2, 4, 6, 8], 5
g = [F(max(0, z - y), z) for y in Y]
P = lambda gs, ys, a: media([x ** a if y < z else F(0) for x, y in zip(gs, ys)])
assert [P(g, Y, a) for a in (0, 1, 2)] == [F(1, 2), F(1, 5), F(1, 10)]
assert 4 * z * P(g, Y, 1) == 4 == sum(z - y for y in Y if y < z)
assert (F(3, 5) / 2, F(1, 5) / 2) == (F(3, 10), F(1, 10)) and (F(3, 10) + F(1, 10)) / 2 == F(1, 5)
pares = [media(p) for p in combinations(g, 2)]
assert S2(g) == F(8, 100) and media([(x - media(g)) ** 2 for x in pares]) == F(1, 2) * S2(g) / 2 == F(1, 50)
assert sorted(pares) == [0, F(1, 10), F(1, 10), F(3, 10), F(3, 10), F(2, 5)]
# La suma por zonas, con poblaciones al azar.
for _ in range(20):
    A, B = ([random.randint(1, 9) for _ in range(random.randint(2, 6))] for _ in range(2))
    T = A + B; br = lambda ys: [F(max(0, z - y), z) for y in ys]
    for a in (0, 1, 2):
        assert P(br(T), T, a) == F(len(A), len(T)) * P(br(A), A, a) + F(len(B), len(T)) * P(br(B), B, a)
cerca(.7 * 20 + .3 * 40, 26), cerca(.7 * 5 + .3 * 14, 7.7), cerca(10000 * 450 * .077, 346500), cerca(.12 / .26, .46, .003), cerca(.042 / .077, .55, .006)

# Carencias.
s = [F(1, 3) + F(1, 6) + F(2, 9), F(1, 3), F(1, 6) + F(1, 9), F(0)]; n = [5, 3, 4, 8]
cerca(float(s[0]), .722, .0005), cerca(float(s[2]), .278, .0005)
H, A_ = F(8, 20), (5 * s[0] + 3 * s[1]) / 8
assert H == F(2, 5); cerca(float(A_), .576, .0005), cerca(float(H * A_), .231, .0005), cerca(1 / 3 + 1 / 3 + 1 / 3, 1)

# Puntaje de bienes.
cerca(.5 * 1 + .4 * -1.2 + -.3 * -.8, .26)

# Valores plausibles: cada estudiante vale mu ± 1.
v = [F(x) for mu in Y for x in (mu - 1, mu + 1)]
sig = lambda xs: media([(x - media(xs)) ** 2 for x in xs])
assert sorted(v) == [1, 3, 3, 5, 5, 7, 7, 9] and sig(v) == 6 and sig([F(y) for y in Y]) == 5
dobles = [F(a + b, 2) for mu in Y for a, b in product((mu - 1, mu + 1), repeat=2)]
assert sig(dobles) == F(11, 2) and F(sum(x < 3.5 for x in v), 8) == F(3, 8) and F(sum(y < 3.5 for y in Y), 4) == F(1, 4)
r = [399, 401, 400, 402, 398]
assert media(r) == 400 and S2(r) == F(5, 2) and 9 + F(6, 5) * F(5, 2) == 12
cerca(sqrt(12), 3.46, .005)

# Talla.
cerca((80 - 87) / 3.2, -2.2, .02), cerca(100 * fi(-2), 2.3, .03), cerca(100 * fi(-1), 15.9, .04), cerca(sqrt(1.25), 1.12, .003)
cerca(-1 / sqrt(1.25), -.89, .005), cerca(100 * fi(-1 / sqrt(1.25)), 18.6, .05), cerca(100 * fi(-1 / 1.75), 28.4, .05)

comprueba("evaluar-base", util(8000, .05, .8, 1.6))
comprueba("enaho", 100 * F(600, 2000))
comprueba("endes", 100 * 1.5 / 4)
comprueba("empleo", 100 * 100 / 1200, 100 * 120 / 720)
comprueba("pobreza", 100 * (.5 + .25 + .05) / 5, 2000 * 400 * .15, 100 * 15 / 29)
comprueba("pobreza-multidimensional", .3 * .5, 1 / 6 + 2 / 9)
comprueba("indice-riqueza", .5 - .2 - .6)
comprueba("valores-plausibles", sqrt(16 + 1.1 * 5), 9, sqrt(8000))
comprueba("talla-edad", (86 - 96) / 4, 100 * fi(-.8))
print("Capítulo 34: casos, pesos, empleo, pobreza, carencias, puntajes y talla, sin diferencias.")
