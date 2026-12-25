"""Capítulo 95: matemática para leer fórmulas."""
from fractions import Fraction as F
from itertools import combinations
from math import e, exp, isqrt, log, log10, sqrt

from comun import *  # noqa: F403

# Lectura y letras
cerca(sqrt((1 - 20 / 100) * 25 / 20), 1)
comprueba("leer-formula", sqrt((1 - 30 / 120) * 48 / 4), 5 + 3 * 2 ** 2)
assert F(3 + 8 + 10, 3) == 7 and F(3 + 8 + 10 + 5 + 4, 5) == 6
comprueba("letras-simbolos", F(6 + 9 + 15, 3) - 6, ((4, 7, 2), (5, 9, 6))[1][2])

# Despeje
assert 8000 + 45 * 400 == 26000 and F(2 + 6, 2) == 4 and 12000 + 60 * 600 == 48000
cerca((98 / 3) ** 2, 1067, .5), cerca(98 / 3, 32.7, .05), cerca(98 / sqrt(1067), 3, .001), cerca(98 / sqrt(600), 4, .005)
comprueba("despejar", F(48000 - 12000, 60), F(98, 2) ** 2)

# Regla de tres
costo = lambda n: 10000 + 60 * n  # noqa: E731
assert [(costo(n), F(costo(n), n)) for n in (100, 500, 1000)] == [(16000, 160), (40000, 80), (70000, 70)]
cerca(sqrt(.5), .71, .005)
comprueba("regla-de-tres", 12000 + 60 * 600, 8 * F(40 ** 2, 20 ** 2))

# Porcentajes en cadena
assert F(120, 100) * F(80, 100) == F(96, 100) and F(118) / F(118, 100) == 100 and F(15, 10) ** 2 == F(225, 100)
cerca(118 * .82, 96.76), cerca(1.05 * 1.08 * 1.04, 1.179, .0005)
comprueba("porcentajes-cadena", 100 * (F(7, 10) * F(13, 10) - 1), F(590) / F(118, 100))

# Cuadrados y raíces
assert isqrt(3 ** 2 + 4 ** 2) == 5 and F(3, 2) ** 2 + 4 == F(25, 4)
cerca(sqrt(.25 + 4), 2.06, .005), cerca(sqrt(2.25 + 1), 1.8, .005)
comprueba("cuadrados-raices", isqrt(36 + 64), F(5, 2) ** 2)

# Desigualdades: se prueban todos los enteros
assert [x for x in range(100) if abs(x - 50) <= 4] == list(range(46, 55)) and [x for x in range(-20, 21) if -2 * x <= 10] == list(range(-5, 21))
cerca(50 - 1.96 * 2, 46.1, .05), cerca(50 + 1.96 * 2, 53.9, .05)
comprueba("desigualdades", max(n for n in range(2000) if 5000 + 40 * n <= 29000), min(x for x in range(500) if abs(x - 250) <= 3))

# Función
f = lambda n: 98 / sqrt(n)  # noqa: E731
for n, v in ((100, 9.8), (400, 4.9), (900, 3.3), (1600, 2.5)):
    cerca(f(n), v, .051)
for a, b, v in ((100, 400, -1.63), (400, 900, -.33), (900, 1600, -.12)):
    cerca(100 * (f(b) - f(a)) / (b - a), v, .005)
assert 800 + 150 * 4 == 1400
comprueba("funcion", 1200 + 40 * 30, F(1800 - 1200, 30 - 20))

# Crecimiento: la duplicación se cuenta año por año y se afina entre dos años
def dobla(r):
    x, t = 1.0, 0
    while x * (1 + r) <= 2:
        x, t = x * (1 + r), t + 1
    return t + log(2 / x) / log(1 + r)


for r, v, regla in ((.01, 69.7, 70), (.03, 23.4, 23.3), (.05, 14.2, 14), (.1, 7.3, 7)):
    cerca(dobla(r), v, .051), cerca(70 / (100 * r), regla, .05)
for m, v in ((1, 2), (2, 2.25), (12, 2.613), (365, 2.715)):
    cerca((1 + 1 / m) ** m, v, .0005)
    assert (1 / m) / (1 + 1 / m) <= log(1 + 1 / m) <= 1 / m and (1 + 1 / m) ** m < e
cerca(1e5 * 1.05 ** 14, 198000, 10), cerca(1e5 * 1.05 ** 28, 392000, 20), cerca(100 * (1.05 ** 12 - 1), 79.6, .05), cerca(log(2) / -log(.9), 6.6, .05), cerca(dobla(.5), 1.7, .05), cerca(log(2) / .0488, 14.2, .01)
comprueba("crece-porcentaje", 200 * F(11, 10) ** 3, dobla(.07), 100 * (F(101, 100) ** 12 - 1))

# Logaritmos
assert 8 * 16 == 2 ** 7 and 1000 ** 2 == 10 ** 6
for x, a, b in ((500, 2.70, 6.21), (1000, 3, 6.91), (2000, 3.30, 7.60), (4000, 3.60, 8.29)):
    cerca(log10(x), a, .005), cerca(log(x), b, .005)
cerca(log(1000) / log(2), 9.97, .005), cerca(1100 * log(.5), -762, .5), cerca(1100 * log10(.5), -331, .2), cerca(log(2), .69, .005)
comprueba("logaritmos", .301 + 3, log(500) / log(2))

# Tres medias
arit, arm = (lambda a, b: F(a + b) / 2), (lambda a, b: 2 / (1 / F(a) + 1 / F(b)))
for a, b in ((40, 60), (2, 8), (30, 60), (F(3, 2), F(3, 5)), (7, 7)):
    A, H = arit(a, b), arm(a, b)
    assert A * H == a * b and H <= A and H ** 2 <= a * b <= A ** 2 and A ** 2 - a * b == (F(a - b) / 2) ** 2
assert arm(40, 60) == 48 == F(240, 120 // 40 + 120 // 60) and arm(2, 8) == F(32, 10) == F(40, 20 // 2 + F(20, 8))
cerca(sqrt(2400), 48.99, .005), cerca(100 * (sqrt(1.5 * .6) - 1), -5.1, .05)
cerca(100 * ((1.3 * .8 * 1.1) ** (1 / 3) - 1), 4.6, .05), cerca(100 * (1.3 * .8 * 1.1 - 1) / 3, 4.8, .05), cerca((30 - 20 + 10) / 3, 6.7, .05)
comprueba("tres-medias", arm(30, 60), 100 * (sqrt(1.44) - 1), 100 * float(arm(F(9, 10), F(1, 2))))

# Conjuntos, contando personas
tv, radio = set(range(45)), set(range(25)) | set(range(45, 80))
assert (len(tv), len(radio), len(tv & radio), len(tv | radio), len(tv - radio), len(radio - tv), 100 - len(tv & radio)) == (45, 60, 25, 80, 20, 35, 75)
comprueba("conjuntos", 70 + 40 - 30, min(len(set(range(70)) & {(k + j) % 100 for j in range(60)}) for k in range(100)))

# Suma doble
T = ((2, 4), (3, 5, 7), (6,))
assert sum(map(sum, T)) == 27 and F(27, 6) == F(9, 2) and sum(F(sum(m), len(m)) for m in T) / 3 == F(14, 3)
comprueba("suma-doble", F(10 * 12 + 30 * 16, 40), sum(x * y for x in (1, 2, 3) for y in (4, 6)))

# Límites
g = lambda n: F(2 * n + 5, n)  # noqa: E731
assert min(n for n in range(1, 2000) if abs(g(n) - 2) < F(1, 10)) == 51 and min(n for n in range(1, 2000) if abs(g(n) - 2) < F(1, 100)) == 501
comprueba("tiende-a", 1 / .05 ** 2, round(float(F(3 * 10 ** 9 + 100, 10 ** 9))))

# Redondeo
cerca(35.4 - 31.6, 3.8, 1e-9), cerca(73.46 - 68.87, 4.59, 1e-9)
comprueba("cifras-redondeo", round(46.6 - 41.4), round(2364.81, -1))

# Si, entonces: se prueban las cuatro fichas
hogares = [(True, True)] * 185 + [(True, False)] * 15 + [(False, True)] * 200 + [(False, False)] * 100
rompe = lambda bono, dni: bono and not dni  # noqa: E731
fichas = [[(True, d) for d in (True, False)], [(False, d) for d in (True, False)], [(b, True) for b in (True, False)], [(b, False) for b in (True, False)]]
comprueba("si-entonces", sum(rompe(*h) for h in hogares), sum(any(rompe(*o) for o in f2) for f2 in fichas))

# Demostraciones
pares = lambda k: len(list(combinations(range(k), 2)))  # noqa: E731
assert all(pares(k) == k * (k - 1) // 2 and pares(k + 1) == pares(k) + k for k in range(1, 30)) and all(sum(range(n + 1)) == n * (n + 1) // 2 for n in range(1, 50))
assert pares(8) == 28 and sum(x * x * x for x in (-1, 0, 1)) == 0 and F(1 + 8 + 9, 3) == 6
comprueba("demostrar", pares(9), pares(13))
