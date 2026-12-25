"""Capítulo 23: pasos de una cadena, avance hacia una meta, dilución y muestra por región."""
from math import sqrt

from comun import cerca, comprueba

cerca(200 * .8 * .5 * .6, 48), cerca(48 / 200, .24)
cerca(200 * .8 * .75 * .6, 72), cerca(200 * 1 * .5 * .6, 60)
for p, sale in ((.8, 60), (.5, 96), (.6, 80)):
    cerca(200 * .24 / p, sale)
cerca((52 - 40) / (60 - 40), .6), cerca(52 / 60, .87, .005), cerca(40 / 60, .67, .005)
cerca(1900 / 2000, .95), cerca(1900 / 8000, .24, .003)
cerca(.3 * 10, 3), cerca((5 / 3) ** 2, 2.8, .03), cerca(.5 * 10, 5)
assert (1010 - 900) - (990 - 920) == 40 and 80 - 50 == 30 and 56 - 50 == 6
n = 1.96 ** 2 * .25 / .05 ** 2
cerca(n, 384.2, .05), cerca(98 / sqrt(200), 6.9, .05)

comprueba("teoria-cambio", 500 * .9 * .4)
comprueba("marco-logico", 400 * .3 * .8)
comprueba("indicadores", 100 * (12 - 9) / (12 - 6), 100 * (240 + 40) / (300 + 100))
comprueba("criterios-evaluacion")
comprueba("linea-base", (1010 - 900) - (990 - 920))
comprueba("evaluabilidad", .25 * 12, (6 / 3) ** 2)
comprueba("terminos-referencia", 6 * n)
print("Capítulo 23: cadenas, metas, dilución y muestra por región, sin diferencias.")
