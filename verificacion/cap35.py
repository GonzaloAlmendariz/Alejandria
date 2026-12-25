"""Capítulo 35: reglas de operación, fases, invitación, implementación, índice de resultados y cuantiles."""
import random
from fractions import Fraction as F
from math import sqrt

from comun import cerca, comprueba

random.seed(35)

# Reglas y fases.
assert F(1000 - 400, 3400 - 400) == F(1, 5)
Y = {1: (50, 58, 64), 2: (50, 52, 60), 3: (50, 52, 54)}
assert Y[1][1] - Y[2][1] == Y[1][1] - Y[3][1] == Y[2][2] - Y[3][2] == 6 and Y[1][2] - Y[3][2] == 10


# Diseño escalonado contra sorteo común de lugares, con 30 personas por lugar y dos etapas (PMC4687983).
def escalonado(M, r, t):
    m = M / (t + 1)
    return (t + 1) * (1 + r * (t * m + m - 1)) / (1 + r * (t * m / 2 + m - 1)) * 3 * (1 - r) / (2 * (t - 1 / t))
for r, e, p in ((.01, 85, 34), (.25, 85, 217)):
    cerca(788 * escalonado(30, r, 2) / 30, e, .6), cerca(788 * (1 + 29 * r) / 30, p, .4)

# Invitación.
veces = lambda a, b: 1 / (a - b) ** 2
cerca(veces(.5, .2), 11.1, .02), cerca(400 * veces(.5, .2), 4444, .5), cerca(400 * veces(.7, .2), 1600), cerca(1.5 / .3, 5), cerca(veces(.35, .3), 400)

# Implementación.
assert F(8, 10) * F(6, 10) * F(3, 4) == F(36, 100) == F(360, 1000)
cerca(.9 * .6 * .75, .405), cerca(.8 * .9 * .75, .54), cerca(.8 * .6 * .9, .432)

# Índice: la matriz de covarianzas completa, sin usar la fórmula.
V = lambda k, r: (1 + (k - 1) * r) / F(k)
for _ in range(60):
    k, r = random.randint(1, 12), F(random.randint(0, 20), 20)
    assert sum(F(1) if i == j else r for i in range(k) for j in range(k)) / k ** 2 == V(k, r) == r + (1 - r) / k <= 1
assert V(3, F(2, 5)) == F(3, 5) and V(10, F(2, 5)) == F(46, 100) and V(100, F(2, 5)) == F(406, 1000)
ee = sqrt(2 / 200 * .6)
cerca(ee, .077, .0006), cerca((.12 + .21 + .15) / 3, .16), cerca(.16 / ee, 2.07, .005), cerca(.16 - 1.96 * ee, .01, .003), cerca(.16 + 1.96 * ee, .31, .003)

# Cuantiles.
sin, con = (200, 400, 600, 800, 1000), (500, 600, 650, 800, 1000)
assert sum(con) / 5 == 710 and sum(sin) / 5 == 600 and [a - b for a, b in zip(con, sin)] == [300, 200, 50, 0, 0]
assert sum(v < 450 for v in sin) == 2 and not any(v < 450 for v in con)
for f in (lambda q: 330 * (1 - q) ** 2, lambda q: 330 * q ** 2):  # los tres efectos de la figura promedian 110
    cerca(sum(f((i + .5) / 1000) for i in range(1000)) / 1000, 110, .01)

comprueba("reglas-operacion", (500 - 100) / (900 - 100))
comprueba("por-fases", 71 - 66, 4 - 1)
comprueba("invitacion", veces(.45, .05), 2 / (.35 - .1))
comprueba("fidelidad", .8 * .5 * .5)
comprueba("etica-evaluacion", 40 * .1 * .5)
comprueba("matriz-evaluacion", 12 * 2 * 2)
comprueba("indice-resultados", (.3 + .1 + .2) / 3, float(V(4, F(1, 5))), sqrt(2 / 200 * (1 + 4 * .55) / 5))
comprueba("efecto-cuantiles", 32 - 30, 200 - 100)
comprueba("hallazgos")
print("Capítulo 35: fases, invitación, implementación, índice y cuantiles, sin diferencias.")
