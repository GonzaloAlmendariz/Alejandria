"""Capítulo 89: duración de la lactancia, unión temprana, asistencia escolar, jóvenes, internet, electricidad, estrategias de comida e ingreso mínimo."""
from itertools import product
from math import exp, log, sqrt
from comun import *  # noqa: F403

# El promedio es la suma de P(D > x), con todas las duraciones de cuatro niños.
for d in product(range(5), repeat=4):
    assert F(sum(d), 4) == sum(F(sum(x < y for y in d), 4) for x in range(5))
dur = (1, 2, 2, 3)
assert [F(sum(x < y for y in dur), 4) for x in range(4)] == [1, F(3, 4), F(1, 4), 0]
s = [F(x, 100) for x in (95, 90, 70, 40, 15, 5)]
assert sum(s) == F(315, 100) and 6 * sum(s) == F(189, 10)
v = sum(x * (1 - x) for x in s)
cerca(v, .7625, 1e-9), cerca(36 * v / 200, .137, .0005), cerca(sqrt(36 * v / 200), .37, .005), cerca(1.96 * sqrt(36 * v / 200), .7, .05)
cruza = lambda x0, p0, x1, p1, m=50: x0 + F(x1 - x0) * (p0 - m) / (p0 - p1)
assert cruza(15, 70, 21, 40) == 19

assert F(84, 400) == F(21, 100) and F(36 - 21, 25) == F(6, 10)
cerca(F(47, 1003) * 100, 4.7, .05)
assert 90 - 45 + 2 == 47 and 1000 - 45 + 48 == 1003
sin = lambda J, E, T, B: F(J - (E + T - B), J) * 100
assert sin(1000, 480, 420, 90) == 19 and F(80, 420 + 80) == F(16, 100)
cerca(F(145, 190), .75, .02)
cerca(F(180, 380) * 100, 47, .5), cerca(F(250, 380) * 100, 66, .5)
assert 60 * 3 + 40 * 5 == 380 and abs(6.2 + 13.0 + 46.4 - 65.6) < 1e-9
assert min(4, 2, 4, 5) == 2
rcsi = lambda a, b, c, p, d: a + b + c + 2 * p + 3 * d
assert rcsi(5, 3, 2, 1, 2) == 18 and rcsi(7, 7, 7, 7, 7) == 56
linea = lambda a, b: exp(a / (1 - b))
pide = lambda y: exp(4.56 + .4 * log(y))
cerca(linea(4.56, .4), 1998, .5), cerca(pide(1000), 1515, .5), cerca(pide(4000), 2638, .5), cerca(pide(linea(4.56, .4)), linea(4.56, .4), 1e-6)

comprueba("duracion-lactancia", 3 * F(24, 10), cruza(9, 62, 15, 42), F(80 + 70 + 60 + 50 + 40 + 30, 6))
comprueba("union-temprana", F(132, 600) * 100, F(40 - 20, 25))
comprueba("asistencia-escolar", 100 * (1 - F(1060 + 44, 1200)), 100 * F(72 - 40, 800 - 40))
comprueba("sin-estudio-empleo", sin(500, 230, 200, 40), F(150, 200) * 100)
comprueba("acceso-internet", F(140, 290) * 100, F(900, 1200) * 100)
comprueba("niveles-electricidad", min(3, 2, 5), 35 + 15 + 10)
comprueba("estrategias-comida", rcsi(4, 3, 0, 2, 1), 17 + 3)
comprueba("ingreso-minimo", linea(3.5, .5), F(108, 400) * 100)
print("Capítulo 89: lactancia, unión temprana, escuela, jóvenes, internet, electricidad, comida e ingreso mínimo, sin diferencias.")
