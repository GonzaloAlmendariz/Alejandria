"""Capítulo 68: cifras que engañan."""
from itertools import combinations
from math import exp, log, prod

from comun import *  # noqa: F403

prom = lambda v: sum(v) / F(len(v))  # noqa: E731

# Orden de magnitud
cerca(9e6 * 1000 / 30e6 / 365, .82, .003)
assert 9_000_000 * 1000 / 30_000_000 == 300 and 1_000_000 * 2 / 2000 == 1000 and 365 * 24 * 20 == 175200 and 60 / 3 * 24 == 480
cerca(365 * 24 * 3600 / 2e6, 16, .3), cerca(820 / 25, 33, .3)
comprueba("orden-magnitud", F(60, 2) / 12, F(1200, 10 * 8))


# Promedios imposibles
def posible(m, n, d=2):
    """m es un texto con d decimales. Se prueban todas las sumas."""
    return any(abs(F(k, n) - F(m)) <= F(5, 10**(d + 1)) for k in range(20 * n))


assert not posible("3.27", 25) and posible("3.27", 22) and posible("4.25", 12) and posible("3.90", 40) and not posible("3.30", 16) and not posible("0.60", 8)
assert F(51, 12) == F(17, 4) and F(156, 40) == F(39, 10)
cerca(F(72, 22), 3.27, .005)
for n in (7, 20, 25, 60, 99):
    assert sum(posible(f"3.{t:02d}", n) for t in range(100)) == n
assert all(posible(f"3.{t:02d}", n) for t in range(100) for n in (100, 137))
comprueba("cuentas-imposibles", round(53 / 16, 2), 100 - 20, sum(posible(f"3.{t:02d}", 60) for t in range(100)))

# Los que quedan
assert (40 * 3000 + 60 * 500) / 100 == 1500 and F(30, 75) == F(10, 25) == F(4, 10) and F(30, 40) == F(45, 60) == F(3, 4)
comprueba("solo-quedan", F(120 * 2500 + 80 * 1200, 200))

# Tiempo de espera
cerca(100 * 10 / 1100, .9, .01), cerca(100 * 22 / 500, 4.4, 1e-9), cerca(1 - (10 / 1100) / (22 / 500), .8, .01)
assert F(10, 500) == F(22, 1100) == F(2, 100)
cerca(sum(k * .9**(k - 1) * .1 for k in range(1, 900)), 10, 1e-6)
comprueba("tiempo-regalado", 100 * F(8, 400))

# Detección temprana
assert F(1400, 2000) == F(7, 10) and 1000 - 400 == 2000 - 1400 == 600 and 72 - 68 == 4 and 72 - 62 == 10
cerca(50000 / 15, 3333, .5)
comprueba("deteccion-temprana", 100 * F(500, 800), 100 * F(15, 60))

# Cambio de grupo
A, B = [12, 14, 16, 18], [4, 6, 8]
assert prom(A) == 15 and prom(B) == 6 and prom([14, 16, 18]) == 16 and prom(B + [12]) == F(15, 2)
cerca(prom(A + B), 11.1, .05)
for x in A:
    r = [y for y in A if y != x]
    assert prom(r) == prom(A) + (prom(A) - x) / (len(A) - 1) and prom(B + [x]) == prom(B) + (x - prom(B)) / (len(B) + 1)
    assert (prom(r) > prom(A) and prom(B + [x]) > prom(B)) == (prom(B) < x < prom(A))
assert prom([100, 140, 180, 220]) == 160 and prom([280, 320, 360]) == 320 and prom([100, 140, 180]) == 140 and prom([220, 280, 320, 360]) == 295
comprueba("cambio-de-grupo", F(100 - 10, 4), F(55, 10))


# Cambio y valor inicial
def cov(x, y):
    a, b = prom(x), prom(y)
    return sum((p - a) * (q - b) for p, q in zip(x, y)) / len(x)


x1, x2 = [F(v) for v in (1, 2, 3, 4)], [F(v) for v in (2, 1, 4, 3)]
ca, me = [b - a for a, b in zip(x1, x2)], [(a + b) / 2 for a, b in zip(x1, x2)]
ro = cov(x1, x2) / cov(x1, x1)
assert cov(x1, x1) == cov(x2, x2) and cov(x1, ca) == -(1 - ro) * cov(x1, x1) and cov(me, ca) == 0
cerca(cov(x1, ca) / sqrt(cov(x1, x1) * cov(ca, ca)), -sqrt((1 - ro) / 2), 1e-12)
cerca(-sqrt(.4 / 2), -.45, .003), cerca(-sqrt(.5 / 2), -.5, 1e-12)
assert F(64 - 100, 2) == -18
comprueba("cambio-inicial", -sqrt(.32 / 2), F(10 - 16, 2))

# Paradoja de Lord
assert 10 - F(1, 2) * 10 == 5
comprueba("paradoja-lord", 15 - 20, 15 - F(6, 10) * 20)

# Dos series que crecen
X, Y = [F(v) for v in (10, 12, 13, 15, 16, 18)], [F(v) for v in (20, 22, 23, 26, 31, 35)]
dx, dy = ([b - a for a, b in zip(s, s[1:])] for s in (X, Y))
assert dx == [2, 1, 2, 1, 2] and dy == [2, 1, 3, 5, 4] and cov(dx, dy) == 0 and prom([2, 3, 4]) == prom([1, 5]) == 3
cerca(cov(X, Y) / sqrt(cov(X, X) * cov(Y, Y)), .97, .005)
comprueba("dos-tendencias", F(118 - 100, 3), 65 - (50 + 3 * 4))

# Coincidencias
ex = lambda n, N: 1 - prod(1 - i / N for i in range(1, n))  # noqa: E731
la = lambda n, N: F(n * (n - 1), 2 * N)  # noqa: E731
assert ex(22, 365) < .5 < ex(23, 365) and 23 * 22 / 2 == 253 and la(100, 10000) == F(495, 1000) and 1500 * 1499 // 2 == 1124250
cerca(ex(23, 365), .507, .0005), cerca(1 - exp(-253 / 365), .5, .0005), cerca(100 * ex(3, 365), .8, .03), cerca(ex(100, 10000), .39, .002), cerca(1 - exp(-.495), .39, .001)
cerca(la(1000, 10000), 50, .06), cerca(la(100, 10**6), .005, .0001), cerca(sqrt(2 * log(2)), 1.18, .003), cerca(1.18 * sqrt(365), 22.5, .05), cerca(1 - exp(-.78), .54, .002)
for N in (12, 365, 1000):
    for n in range(2, min(N, 60)):
        assert ex(n, N) >= 1 - exp(-float(la(n, N))) - 1e-12
from itertools import product  # noqa: E402

todos = list(product(range(5), repeat=3))
cerca(ex(3, 5), sum(len(set(t)) < 3 for t in todos) / len(todos), 1e-12)
cerca(la(3, 5), sum(sum(a == b for a, b in combinations(t, 2)) for t in todos) / F(len(todos)), 1e-12)
cerca(1 - (364 / 365)**22, .059, .0005), cerca((364 / 365)**179, .61, .003), cerca(365 * log(2), 253, .1)
comprueba("coincidencias", la(40, 1000), 1.18 * sqrt(2500))

# Significativo en un solo grupo
cerca(sqrt(32), 5.7, .05), cerca(4 / sqrt(32), .7, .01), cerca(4 - 1.96 * sqrt(32), -7, .1), cerca(4 + 1.96 * sqrt(32), 15, .1)
comprueba("significativo-no", sqrt(9 + 16), 8 / sqrt(50))

# Probabilidad al revés
assert 500000 / 10000 == 50 and F(2, 100) * 990 == F(198, 10) and 30_000_000 / 1_000_000 == 30
cerca(100 / 51, 2, .05), cerca(100 * F(20, 30), 67, .4)
comprueba("probabilidad-al-reves", 100 / 41, 100 * F(95, 195))
