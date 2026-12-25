"""Capítulo 307: planes con un futuro incierto. Los ejemplos son inventados, salvo las cifras de los estudios citados."""
from math import exp, log, sqrt
from random import Random
from statistics import NormalDist, pvariance

from comun import cerca, comprueba

# Adopción de un producto nuevo.
altas = lambda F, p=.03, q=.38: (p + q * F) * (1 - F)
cerca(altas(.46), .1106, .0001), cerca(100000 * altas(0), 3000, 1e-6)
usa = lambda t, p=.03, q=.38: (1 - exp(-(p + q) * t)) / (1 + q / p * exp(-(p + q) * t))
cima = log(.38 / .03) / .41
cerca(cima, 6.2, .02), cerca(usa(cima), (.38 - .03) / (2 * .38), 1e-9), cerca(usa(cima), .46, .001)
# La curva cumple la regla: lo que sube en un instante es (p + qF)(1 - F).
for t in (1, 4, 9):
    cerca((usa(t + 1e-5) - usa(t - 1e-5)) / 2e-5, altas(usa(t)), 1e-6)
comprueba("adopcion-producto", 50000 * altas(.2), 100000 * altas(.9))

# Entradas y salidas.
pila, meses = 400, []
for entran in (120, 110, 100):
    pila += entran - 90
    meses.append(pila)
assert meses == [430, 450, 460]
cerca((120 - 100) / 120, .17, .005), cerca(460 / 400 - 1, .15, 1e-9)
comprueba("entradas-salidas", 60 + 4 * (18 - 15), 100 + (460 - 100) / 12)

# Demanda cortada.
cerca(48 / .6, 80, 1e-9)
comprueba("demanda-oculta", 90 / (9 / 12), (6 * 40 + 4 * 50 / .5) / 10)

# Efecto látigo: la fórmula contra una serie larga simulada con la regla de pedir.
veces = lambda L, m: (1 + L / m) ** 2 + (L / m) ** 2
assert veces(2, 4) == 2.5
cerca(sqrt(veces(2, 4)), 1.58, .005), cerca(veces(2, 12), 1.39, .002)
azar = Random(307)
venta = [azar.gauss(100, 10) for _ in range(60000)]
nivel = lambda t: 2 * sum(venta[t - 4:t]) / 4
pedido = [venta[t - 1] + nivel(t) - nivel(t - 1) for t in range(5, len(venta))]
cerca(pvariance(pedido) / pvariance(venta), 2.5, .06)
comprueba("efecto-latigo", veces(3, 3), veces(1, 4))
assert veces(4, 4) == 5

# Ampliar después.
chico = lambda p, c=5: p * (16 - c) + (1 - p) * 6 - 6
grande = lambda p: p * 16 + (1 - p) * 6 - 10
assert chico(.5) == 2.5 and grande(.5) == 1
cerca(grande(.9), 5, 1e-9), cerca(chico(.9), 4.5, 1e-9), cerca(chico(.8), grande(.8), 1e-9), cerca(grande(.3), -1, 1e-9)
# El muro de la guía británica.
assert .5 * 70 - .5 * 100 == -15 and .5 * 70 - .5 * 60 == 5
comprueba("opcion-ampliar", chico(.3), chico(.5, 7) - grande(.5))

# Plan que sirve en muchos futuros.
assert (200 - 120) / 200 == .4 and (200 - 30) / 200 == .85
comprueba("plan-robusto", 4 ** 3, 100 * (150 - 88) / 200)

# Reserva común.
cerca(NormalDist().inv_cdf(.8), .84, .002)
cerca(9 * .84 * 2, 15.12, 1e-9), cerca(.84 * 2 * 3, 5.04, 1e-9)
juntos = 2 * sqrt(9 + 72 * .3)
cerca(juntos, 11.1, .05), cerca(.84 * juntos, 9.3, .05)
comprueba("reserva-conjunta", .84 * 50 * 4, .84 * 10 * 4)

# Condiciones encadenadas.
cerca(.9 ** 7, .48, .002), cerca(.9 ** 6, .53, .002), cerca(.8 ** 5, .33, .003)
comprueba("cadena-condiciones", 100 * .9 * .8 * .5, 100 * (1 - .3 ** 2))

# Fracaso imaginado.
assert 12 * 10 / 5 == 24 and 24 - (12 + 10 - 5) == 7
comprueba("fracaso-imaginado", 15 * 8 / 6, 9 * 10 / 3 - (9 + 10 - 3))

# Dinero ya gastado.
assert 30 - 40 == -10 and 30 - 20 == 10
comprueba("dinero-gastado", 350 - 200, (400 - 120) - (500 - 300))

# Zona de acuerdo.
assert (80 + 5) - (50 + 8) == 27
comprueba("zona-acuerdo", 60 - (40 + 12), (45 + 3) - 55)
