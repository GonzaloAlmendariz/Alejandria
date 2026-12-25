"""Capítulo 74: caminos, agua, asesoría, comentarios, recordatorios, impuestos, seguridad, desayunos y formalización."""
from statistics import mean, median

from comun import cerca, comprueba

# Caminos.
cerca(150000 / 3945, 38, .5), cerca(100 * 5.67 / 267, 2, .2)
comprueba("funciona-caminos", 600000 / 25000, 600000 / (25000 - 10000))

# Agua: la cuenta rápida contra la exacta con momios.
cerca(20000 * .03 * (1 - .75), 150), cerca(20000 * .01 * (1 - .75), 50)
momios = .03 / .97 * .75
cerca(20000 * (.03 - momios / (1 + momios)), 147, .5)
assert 800 * .03 == 24 and 24 * .25 == 6
comprueba("funciona-agua", 5000 * .04 * (1 - .7), 60 * .35 / .70)

# Asesoría.
cerca(325 / 250, 1.3), cerca((.60 - .40) * 100, 20), cerca((.46 - .32) * 100, 14)
comprueba("funciona-asesoria", 60 / 80, (.48 - .30) / (.60 - .30))

# Comentarios al personal.
cerca(40000 * .027, 1080), cerca(40000 * .062, 2480), cerca(21600 / 1080, 20), cerca(100 - 55 - 2.7, 42, .5)
S = [0, 1, 3, 4, 22]
comprueba("funciona-comentarios", 12000 * .05, mean(S) - median(S))

# Recordatorios.
cerca((8.7 / 1.4) ** 2, 39, .5), cerca(500 * (8.7 / 1.4) ** 2, 19000, 400), cerca(8.7 / 1.4, 6, .3)
assert round(100000 * .014) == 1400 and round(60000 * .014) == 840
cerca(3000 / 840, 3.6, .05), cerca(100 * 1.4 / 17.2, 8, .2)
comprueba("funciona-recordatorios", 600 * (6 / 2) ** 2, 4000 / (50000 * .016))

# Impuestos.
neto = lambda n, p, d, c: n * (p * d - c)
cerca(neto(10000, .05, 200, 3), 70000), cerca(neto(10000, .03, 200, 3), 30000), cerca(neto(10000, .015, 200, 3), 0)
comprueba("funciona-impuestos", neto(4000, .04, 150, 2.5), 100 * 4 / 160)

# Seguridad.
assert 100 * -2 + 1000 * .15 == -50
comprueba("funciona-seguridad", 40 * -3 + 300 * .2, 50 * 4 / 800)

# Desayuno.
assert 500 * .8 - 250 == 150 and 500 * .8 == 400 and 150 / 500 < 1 / 3
comprueba("funciona-desayuno", 600 * .7 - 200, 5 - 6 * .5)

# Formalizar.
cerca(60 / .03, 2000), cerca(5000 * .03, 150), cerca(2000 / 180, 11, .2)
comprueba("funciona-formalizar", 45 / .05, 20000 / (80 - 30))
