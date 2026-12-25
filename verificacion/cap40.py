"""Capítulo 40: ventaja, votos válidos, conteo rápido, error de encuestas, indicador R, respuestas falsas, puntajes y precios."""
import random
from itertools import product

from comun import *  # noqa: F403

random.seed(40)

# Diferencia entre dos opciones: cuatro casas, dos entrevistas, caso por caso.
A, B = (1, 1, 0, 0), (0, 0, 1, 0)
p1, p2 = F(1, 2), F(1, 4)
for n in (1, 2, 3):
    s = list(product(range(4), repeat=n))
    a, b = [F(sum(A[i] for i in m), n) for m in s], [F(sum(B[i] for i in m), n) for m in s]
    assert E(x * y for x, y in zip(a, b)) - E(a) * E(b) == -p1 * p2 / n
    assert E((x - y - F(1, 4)) ** 2 for x, y in zip(a, b)) == (p1 + p2 - (p1 - p2) ** 2) / n
assert p1 + p2 - (p1 - p2) ** 2 == F(11, 16) and float(F(11, 32)) == .34375 and -p1 * p2 / 2 == F(-1, 16)
margen = lambda n, deff=1: 98 * sqrt(deff / n)
ventaja = lambda a, b, n, deff=1: 196 * sqrt(deff * (a + b - (a - b) ** 2) / n)
cerca(margen(1200), 2.83, .002), cerca(ventaja(.34, .29, 1200), 4.5, .03), cerca(ventaja(.34, .29, 1200, 1.5), 5.5, .02)
for a, b in ((.34, .29), (.5, .5), (.1, .02), (.6, .3)):
    cerca(ventaja(a, b, 700), 2 * margen(700) * sqrt(a + b - (a - b) ** 2))
    assert ventaja(a, b, 700) <= 2 * margen(700) + 1e-9
cerca(.45 + .41 - .04 ** 2, .8584), cerca(sqrt(.8584 / 900), .0309, .0001), cerca(3 * sqrt(2), 4.2, .05), cerca(5 + 4, 9)

# Voto válido.
assert 30 + 45 + 15 + 10 == 100 and F(30, 75) == F(2, 5)
cerca(100 * 30 / 85, 35.3, .01), cerca(100 * 40 / 85, 47.1, .05), cerca(196 * sqrt(.24 / 750), 3.5, .01)

# Conteo rápido.
cerca(1.96 * 17 / sqrt(1000), 1.05, .005), cerca(98 / sqrt(200000), .22, .001), cerca(1.96 * 10 / sqrt(1000), .62, .001)
assert 4.5 < 1.0537 / .2191 < 5 and 625 * 400 == 250000

# Error de las encuestas.
err = lambda b, s, m: sqrt(b * b + s * s / m)
cerca(err(2.1, 2.8, 1), 3.5), cerca(err(2.1, 2.8, 9), 2.3, .005), cerca(err(2.1, 2.8, 100), 2.12, .002), cerca(1.96 * 2.8 / 3, 1.83, .001)

# Indicador R.
def indicador(p, w=(.5, .5)):
    m = sum(a * b for a, b in zip(w, p))
    s = sqrt(sum(a * (b - m) ** 2 for a, b in zip(w, p)))
    return m, 1 - 2 * s, 50 * s / m
for p, r in (((.7, .5), (.6, .8, 8.3)), ((.9, .5), (.7, .6, 14.3)), ((.7, .65), (.675, .95, 1.9)), ((1, 0), (.5, 0, 50))):
    for x, y in zip(indicador(p), r):
        cerca(x, y, .06)
# La cota del sesgo, con respuestas de sí o no al azar.
for _ in range(400):
    pr, y = [random.random() for _ in range(12)], [random.randint(0, 1) for _ in range(12)]
    mp, my = sum(pr) / 12, sum(y) / 12
    sesgo = sum(a * b for a, b in zip(pr, y)) / sum(pr) - my
    assert abs(sesgo) <= .5 * sqrt(sum((a - mp) ** 2 for a in pr) / 12) / mp + 1e-12

# Internet, puntajes y precios.
cerca(.95 * 3 + .05 * 90, 7.35), cerca(.95 * 50 + 4.5, 52)
assert 8 * 3 / 4 == 6 and (150 - 30) / 300 == .4 and 90 / 300 == .3
P, Q = (10, 20, 30, 40), (80, 60, 35, 15)
assert [10 * q * x for x, q in zip(P, Q)] == [8000, 12000, 10500, 6000] and [10 * q * (x - 8) for x, q in zip(P, Q)] == [1600, 7200, 7700, 4800]
cerca(30 / 1.21, 24.8, .01)

comprueba("diferencia-opciones", ventaja(.45, .41, 900), 2 * 3 * sqrt(.49), 4 * sqrt(2.25))
comprueba("voto-valido", 100 * F(27, 72))
comprueba("conteo-rapido", 1.96 * 15 / 25)
comprueba("promedio-encuestas", err(2, 3, 9))
comprueba("indicador-r", indicador((.4, .8))[1])
comprueba("encuesta-internet", .9 * 10 + .1 * 80)
comprueba("mejor-peor", F(120 - 200, 400), 12 * 3 / 4)
comprueba("disposicion-pagar", 500 * .4 * 15)
print("Capítulo 40: ventajas, conteos, errores compartidos, respuesta pareja y precios, sin diferencias.")
