"""Capítulo 52: colegios, vacunas, postas, chacras, parcelas, estadías y personal."""
from comun import *  # noqa: F403

# Dos colegios de cuatro, según su tamaño, y un aula de cada uno.
AL, AU = (100, 200, 300, 400), (4, 8, 10, 16)
pi = [F(2 * m, sum(AL)) * F(1, k) for m, k in zip(AL, AU)]
assert pi == [F(1, 20), F(1, 20), F(3, 50), F(1, 20)] == [F(2, 1000) * F(m, k) for m, k in zip(AL, AU)]
assert [F(2 * m, 1000) for m in AL] == [F(1, 5), F(2, 5), F(3, 5), F(4, 5)]
nef = lambda a, t, r: a * t / (1 + (t - 1) * r)
cerca(nef(150, 25, .2), 646.6, .06), cerca(nef(150, 50, .2), 694, .5), cerca(150 / .2, 750)
assert all(nef(a, t, r) < a / r for a in (10, 150) for t in (1, 25, 500) for r in (.01, .2, .9))
cerca(1 / .05 ** 2, 400), cerca(400 * 5.8 / 25, 92.8), cerca(400 * (1 + 49 * .2) / 50, 86.4)
assert 93 * 25 == 2325 and abs(nef(93, 25, .2) - 400) < 2 and nef(125, 25, .2) > nef(100, 50, .2)
cerca(98 / sqrt(4000), 1.5, .06)

# Vacunas y establecimientos.
cerca(.7 * .92, .644), cerca(.7 * .92 + .3 * .6, .824)
cerca(.1 * .95 + .9 * .3, .365), cerca(.5 * .95 + .5 * .3, .625)

# Chacras: la parte de cada una, y la prueba de que al recorrer todos los segmentos suma uno.
Q = ((2, 10, 20), (3, 3, 5), (1, 4, 8))
assert [F(d, t) * v for d, t, v in Q] == [4, 5, 2] and 50 * 11 == 550 and 50 * sum(v for *_, v in Q) == 1650
assert sum(F(x, 10) for x in (2, 1, 4, 3)) == 1

# Parcelas: rendimiento, y paso de acres a hectáreas con el redondeo de la tabla.
cerca(600 / .5, 1200), cerca(600 / .3, 2000)
for acre, ha in ((.5, .2), (1, .4), (2, .8), (5, 2)):
    cerca(acre * .4047, ha, .025)

# Estadías: se cuenta quién está un día cualquiera, viaje por viaje.
viajes = [(dia, e) for dia in range(100) for e in [1] * 10 + [9] * 10]
hoy = [e for dia, e in viajes if dia <= 50 < dia + e]
assert (hoy.count(1), hoy.count(9)) == (10, 90) and F(sum(hoy), 100) == F(41, 5)
assert F(100) / sum(F(1, e) for e in hoy) == 5 == media([F(e) for _, e in viajes])
cerca(8.2 / 5, 1.64)

# Personal.
assert F(18, 24) == F(3, 4) and F(18, 30) == F(3, 5) and F(24, 30) == F(4, 5) and round(.82 * 24) == 20

comprueba("muestra-colegios", nef(60, 21, .25), 70)
assert 69 < 300 * 6 / 26 < 70
comprueba("cobertura-vacunas", 100 * (.6 * .9 + .4 * .5))
comprueba("establecimientos-salud", 100 * (.6 * .9 + .4 * .4))
comprueba("encuesta-agropecuaria", 80 * 12 * F(5, 20))
comprueba("medir-parcela", 900 / .45)
comprueba("estadia-visitantes", 100 / (60 / 2 + 40 / 4))
comprueba("clima-laboral", 100 * .7 * .8)
print("Capítulo 52: colegios, vacunas, postas, chacras, estadías y personal, sin diferencias.")
