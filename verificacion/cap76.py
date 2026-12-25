"""Capítulo 76: programas sin efecto, opinión de quien decide, puntos y porcentajes, sesiones, seguimiento y reanálisis."""
from itertools import product

from comun import cerca, comprueba

# Programas sin efecto.
cerca(5 / .25, 20)
comprueba("resultado-nulo", 3 / .30, 100 * 4 / 10)

# Opinión: peso según la precisión.
w = 1 / (1 + 1 / 2 ** 2)
cerca(w, .8), cerca((1 - w) * 8 + w * 2, 3.2), cerca(.6 * 8 + .4 * 2, 5.6)
comprueba("opinion-decisores", .25 * 10 + .75 * 4, (12 - 9) / (12 - 2))

# Puntos y porcentajes.
assert (66 - 60) / 60 == .1 and (3 - 2) / 2 == .5 and (24 - 20) / 20 == .2
cerca(.6 / .4 - 1, .5), cerca(1000 * .06, 60), cerca(1000 * .01, 10), cerca(20000 * .04, 800)
comprueba("factores-decision", 100 * 3 / 10, 10000 * .004 * .5)

# Sesiones con autoridades.
cerca(100 * .38 * .10, 3.8), cerca(19000 / 3.8, 5000), cerca(100 * .60 * .10, 6), cerca(10 / 32, 1 / 3, .03)
comprueba("taller-evidencia", 250 * .40 * .12, (24 - 20) / .50)

# Seguimiento.
assert 6 + 5 + 4 + 2 + 3 == 20 and 6 / (6 + 4) == .6 and round(100 * 282 / 830) == 34 and round(100 * 393 / 546) == 72
comprueba("seguimiento-recomendaciones", 100 * 12 / 40, 4 * .75 - 8 * .25)

# Reanálisis.
V = [90, 84, 71, 66, 38, 35, 24, 20]
assert len(list(product(range(2), repeat=3))) == len(V) == 8 and sum(v > 50 for v in V) == 4
cerca(26 / 110, .25, .02), cerca(7 / 8, .875)
comprueba("reanalisis", len(list(product(range(3), range(2), range(4)))), 100 * 20 / 32)
