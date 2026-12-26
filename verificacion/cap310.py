"""Capítulo 310: economía de una región. Los ejemplos son inventados, salvo las cifras de las fuentes citadas."""
from math import log

from comun import cerca, comprueba

# Especialización. Nueva York, marzo de 2026.
cerca((30 / 200) / (1 / 10), 1.5, 1e-9)
cerca(419780 / 2499641, .168, .0005), cerca(8679481 / 154771941, .056, .0005)
cerca((419780 / 2499641) / (8679481 / 154771941), 3, .02)
comprueba("especializacion-region", (6 / 50) / .04, 12 - 80 * .1)

# Cambio y participación. Nuevo México, 2010 a 2015.
partes = lambda E, g, s, r: (E * g, E * (s - g), E * (r - s))
p = partes(10000, .05, .02, .08)
cerca(p[0], 500, 1e-9), cerca(p[1], -300, 1e-9), cerca(p[2], 600, 1e-9), cerca(sum(p), 800, 1e-9)
assert 95705 - 10522 - 49950 == 35233
comprueba("cambio-participacion", partes(4000, 0, .03, .10)[2], partes(5000, .06, .01, 0)[1])

# Ventaja revelada. Brasil, 2010.
cerca(7.9 / .35, 23, .5), cerca((3 / 50) / .02, 3, 1e-9), cerca((3 / 70) / .02, 2.1, .05)
comprueba("ventaja-revelada", 4 / .5, 6 / 2)

# Arrastre.
cerca(500 * 1.6 - 200, 600, 1e-9)
assert 1000 * 2 == 100 * 20
comprueba("empleo-arrastre", 300 * 1.8 - 90, (1400 - 200) / 200)

# Vida de las empresas. Grupo de 2013 en Estados Unidos: 79.6, 68.9, 61.4, 55.3, 50.6 y 34.7 al décimo.
cerca(.8 * .85 * .9, .612, 1e-9), cerca(.85 * .9, .765, 1e-9)
assert (55.3 - 50.6) / 55.3 < .1 and 1 - .796 > .2
cerca(51815 / 90628, .57, .005)
comprueba("vida-empresas", 500 * .7 * .8, 100 * (55 - 50.6) / 55)

# Convergencia.
cerca(.98 ** 35, .5, .01), cerca(10000 * .98 ** 20, 6676, .5), cerca(10000 * .96 ** 20, 4420, .5)
cerca(log(2) / .015, 46, .5)
comprueba("regiones-convergen", 1000 * .9 ** 2, 100 * (500 - 475) / 500)

# Gravedad.
cerca(.8 * 200 * 50 / 4, 2000, 1e-9), cerca(.8 * 200 * 50 / 2.5, 3200, 1e-9)
comprueba("modelo-gravedad", .5 * 30 * 20 / 3, 900 * 2 / 3)

# Gasto tributario.
cerca(1000 * .18 * .75, 135, 1e-9), cerca(200 * .18, 36, 1e-9), cerca(600 * .18, 108, 1e-9)
comprueba("gasto-tributario", 500 * .18 * .6, (900 - 300) * .18)

# Quién paga: Francia, de 19.6 a 5.5.
cerca(1 - 1.055 / 1.196, .118, .0005), cerca(2 / 11.8, 1 / 6, .005)
assert 41 + 25 + 19 + 16 == 101
cerca(1.5 / 2, .75, 1e-9), cerca(.18 / 1.18, .15, .005)
comprueba("quien-paga-impuesto", 20 * 1 / 4, 119 / 1.19 * 1.05)

# Incentivos.
cerca(20e6 / (1000 * .1), 200000, 1e-6)
comprueba("incentivo-inversion", 6000 / (400 * .2), 100 * (10000 / 50) / 800)
