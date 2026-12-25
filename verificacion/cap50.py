"""Capítulo 50: consumo, tiempo, hambre, discapacidad, agua, violencia, bienestar y autoidentificación."""
from itertools import product

from comun import *  # noqa: F403

# Consumo: uso de un bien y hogar del ejemplo.
uso = lambda v, r, d: v * (r + d) / 12
cerca(uso(1200, .05, .15), 20), cerca(uso(2400, .05, .2), 50)
total = 650 + 100 + 50 + 450 + 20 + 500
assert total == 1770 and total / 4 == 442.5 and (650 + 450) / 4 == 275

# Tiempo: cuatro personas, dos días, todas las maneras de que toque un día a cada una.
h = ((0, 0), (0, 4), (4, 4), (6, 6))
todo = [F(x) for f in h for x in f]
mu = [media([F(x) for x in f]) for f in h]
var = lambda a: media([(x - media(a)) ** 2 for x in a])
P, H = F(sum(x > 0 for x in todo), 8), F(sum(todo), sum(x > 0 for x in todo))
assert (P, H, P * H, media(todo)) == (F(5, 8), F(24, 5), 3, 3)
assert (var(mu), media([var([F(x) for x in f]) for f in h]), var(todo)) == (5, 1, 6)
assert E(F(sum(f[d] for f, d in zip(h, ds)), 4) for ds in product(range(2), repeat=4)) == 3
assert 5 * 8 + 4 + 1 == 45 and .8 * 10 == 8 and .5 * 8 == 4 and .2 * 5 == 1
cerca(13 / 3, 4.33, .004), cerca(7 * 13 / 3, 30, .4)

# Hambre.
f, p = (.50, .12, .08, .07, .06, .05, .05, .04, .03), (0, 0, .02, .15, .55, .85, .97, 1, 1)
cerca(sum(f), 1), cerca(sum(a * b for a, b in zip(f, p)), .206, .0002), cerca(sum(f[4:]), .23), cerca(f[0] + f[1], .62)
for a, b in ((.08 * .02, .0016), (.07 * .15, .0105), (.06 * .55, .033), (.05 * .85, .0425), (.05 * .97, .0485)):
    cerca(a, b)

# Discapacidad.
assert 756 + 324 + 96 + 24 == 1200 and F(120, 1200) == F(1, 10) and F(324, 1200) == F(27, 100) and 120 / 24 == 5
cerca(196 * sqrt(.09 / 1200), 1.7, .01), cerca(100 * 1752 / 17985, 9.7, .05), cerca(100 * (1752 + 4850) / 17985, 36.7, .05)

# Agua: de hogares a personas, y límites de tener las dos cosas.
per = lambda q, a, b: q * a / (q * a + (1 - q) * b)
cerca(100 * per(.8, 3.5, 5), 73.7, .02), cerca(74 + 60 - 100, 34)
assert 10 + 15 + 12 == 37

# Violencia, bienestar y autoidentificación.
cerca(.3 * .5, .15), cerca(.3 * .8, .24)
A, B = {5: 10, 6: 40, 7: 40, 8: 10}, {2: 10, 4: 20, 7: 30, 8: 20, 9: 20}
for d in (A, B):
    assert sum(d.values()) == 100 and F(sum(k * v for k, v in d.items()), 100) == F(13, 2)
assert sum(v for k, v in B.items() if k <= 4) == 30 and sum((2, 5, 5, 6, 7, 7, 8, 8, 8, 10)) == 66
cerca(28 + 19.2, 47.2), cerca(28 + 19.2 - 15, 32.2), cerca(1200 * .009, 11, .3)

comprueba("consumo-hogar", uso(2400, .05, .2))
comprueba("uso-tiempo", .6 * 3, 5 * 2 + 3 + 4)
comprueba("hambre", 30 * .5 + 10)
comprueba("discapacidad", 100 * F(20, 200))
comprueba("agua-saneamiento", 100 * per(.6, 3, 4.5))
comprueba("violencia-encuesta", 18 / .6)
comprueba("bienestar", F(66, 10))
comprueba("autoidentificacion", 40 + 25 - 20)
print("Capítulo 50: consumo, tiempo, escalas, cortes y criterios, sin diferencias.")
