"""Capítulo 31: regresión a la media, series, triple diferencia, doble robustez, factor no medido, mediación y pistas."""
import random
from fractions import Fraction as F
from itertools import product
from math import exp, pi, sqrt

from comun import Phi, cerca, comprueba, media

random.seed(31)
varp = lambda a: sum((x - media(a)) ** 2 for x in a) / len(a)

# Regresión a la media: las cuatro casas, con todas las variaciones posibles de la segunda visita.
casas = [(T, e) for T in (F(4), F(8)) for e in (-2, 2)]
x1 = [T + e for T, e in casas]
assert sorted(x1) == [2, 6, 6, 10] and varp([T for T, _ in casas]) == 4 and varp([F(e) for _, e in casas]) == 4
pares = [(T + a, T + b) for T in (F(4), F(8)) for a, b in product((-2, 2), repeat=2)]
cov = media([a * b for a, b in pares]) - media([a for a, _ in pares]) * media([b for _, b in pares])
assert cov / varp([a for a, _ in pares]) == F(1, 2)
for x in (2, 6, 10):
    sale = media([b for a, b in pares if a == x])
    assert sale == 6 + F(1, 2) * (x - 6) and sale - x == F(1, 2) * (6 - x)
cerca(4 / (4 + 2), .67, .004), cerca(1 - 4 / 6, .33, .004)
# Con datos en forma de campana: promedio de los que caen bajo una desviación estándar.
m = 500 - 100 * exp(-.5) / sqrt(2 * pi) / Phi(-1)
cerca(m, 348, .6), cerca(.3 * (500 - 348), 45.6), cerca(398 - 348, 50), cerca(350 + .3 * 150, 395), cerca(9 / (9 + 6), .6)

# Series: el promedio simple confunde la tendencia con el efecto.
cerca(-6 + -.4 * 10, -10)
serie = [2 * t for t in range(1, 25)]
assert sum(serie[12:]) / 12 - sum(serie[:12]) / 12 == 24

# Triple diferencia, en los dos órdenes.
assert (380 - 300) - (340 - 310) == 50 and (455 - 400) - (445 - 420) == 30
assert ((380 - 300) - (455 - 400)) - ((340 - 310) - (445 - 420)) == 20

# Doble robustez: el sesgo es el producto, con cualquier número de grupos.
def dr(pi_, e, mu, m, w):
    return sum(a * (mm + p / q * (u - mm)) for p, q, u, mm, a in zip(pi_, e, mu, m, w))
for _ in range(60):
    k = random.randint(1, 5); al = lambda a, b: [F(random.randint(a, b), 20) for _ in range(k)]
    pi_, e, mu, m, w = al(1, 19), al(1, 19), al(-90, 90), al(-90, 90), al(1, 9); w = [x / sum(w) for x in w]
    real = sum(a * u for a, u in zip(w, mu))
    assert dr(pi_, e, mu, m, w) - real == sum(a * (p - q) / q * (u - mm) for p, q, u, mm, a in zip(pi_, e, mu, m, w))
    assert dr(pi_, pi_, mu, m, w) == real == dr(pi_, e, mu, mu, w)
P, U, W = [F(1, 2), F(1, 4)], [60, 40], [F(1, 2)] * 2
assert dr(P, [F(2, 5)] * 2, U, U, W) == dr(P, P, U, [50, 50], W) == 50
cerca(dr(P, [F(2, 5)] * 2, U, [50, 50], W), 53.125), cerca(50 + .5 / .4 * 10, 62.5), cerca(50 + .25 / .4 * -10, 43.75), cerca((2.5 + 3.75) / 2, 3.125), cerca((.25 - .4) / .4, -.375)
cerca(.5 / .4 * 60, 75)

# Valor E: con las dos fuerzas iguales, el máximo que se infla es justo el riesgo relativo.
E = lambda r: r + sqrt(r * (r - 1))
for r in (1.1, 1.5, 2, 3, 4):
    cerca(E(r) ** 2 / (2 * E(r) - 1), r)
cerca(E(2), 3.41, .005)
# Valor de robustez: con R de los dos lados igual a RV, el sesgo iguala a la estimación.
def RV(t, gl):
    f2 = t * t / gl
    return (sqrt(f2 ** 2 + 4 * f2) - f2) / 2
for t, gl in ((3, 400), (4.184, 783), (1.2, 50)):
    v = RV(t, gl); cerca(sqrt(gl) * sqrt(v * v / (1 - v)), t)
cerca(RV(3, 400), .139, .0005), cerca(3 / sqrt(400), .15), cerca(RV(4.184, 783), .139, .0005)

# Mediación: el sesgo de b sale del total, que no cambia.
cerca(5 + 6 * .5, 8), cerca(6 * .9, 5.4), cerca(8 - 5.4, 2.6)
cerca(.5 + 5 * 4 / (16 + 36), .9, .02)

# Pistas.
bayes = lambda p, s, q: p * s / (p * s + (1 - p) * q)
cerca(bayes(.5, .95, .6), .61, .004), cerca(bayes(.61, .3, .03), .94, .001), cerca(bayes(.61, .7, .97), .53, .001)

comprueba("regresion-media", .2 * 20, 18 - .4 * 30, 9 / 12)
comprueba("series-interrumpidas", 3 + .5 * 6, 24)
comprueba("triple-diferencia", 9 - 4, sqrt(9 + 16))
comprueba("doble-robustez", (.3 - .25) / .25 * 10, 20 + 6 / .1, 35)
comprueba("no-medido", E(1.5), E(1 / .5), 2 / (6 / 4))
comprueba("mediacion", 10 - 4 * 1.5, 100 * 3 / 8)
comprueba("rastreo-procesos", bayes(.4, .9, .9), bayes(.5, .05, .4))
comprueba("contribucion")
print("Capítulo 31: regresión a la media, series, doble robustez, valor E y pistas, sin diferencias.")
