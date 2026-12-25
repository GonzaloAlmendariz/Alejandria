"""Capítulo 308: registros públicos para un encargo. Los ejemplos son inventados, salvo las cifras de los registros citados."""
from comun import cerca, comprueba

# Gasto en un lugar.
assert (6 + 9 + 5) * 10 ** 6 / 4000 == 5000 and 6 * 10 ** 6 / 4000 == 1500
comprueba("gasto-lugar", (8 + 15 + 7) * 10 ** 6 / 10000, 100 * (23 / 1.15 / 20 - 1))

# Muertes registradas: coberturas de 2016 y 2019.
cerca(716 / 577 - 1, .24, .002), cerca(716 / .716, 1000, 1e-9), cerca(577 / .577, 1000, 1e-9)
comprueba("muertes-registradas", 360 / .6, 440 / .8 - 300 / .5)

# Nacimientos.
cerca(.7 * 6 + .3 * 12, 7.8, 1e-9)
comprueba("nacimientos-registrados", .8 * 35, 5400 / .9 - 5400)

# Compras: un contrato repetido por cada producto.
filas = [50] * 3 + [30]
assert sum(filas) == 180 and sum(dict(a=50, b=30).values()) == 80
comprueba("compras-abiertas", 20 * 4 + 10 * 2, 100 * (500 - 430) / 500)

# Obras paralizadas.
obras = [5] * 4 + [80]
assert sum(obras) == 100 and 1 / len(obras) == .2 and 80 / sum(obras) == .8
cerca(67852 / 2238, 30, .5)
comprueba("obras-paradas", round(67852 / 2238), 100 * 2 * 17 / (8 * 2 + 2 * 17))

# Planilla.
cerca(105000 / 1.05, 100000, 1e-6)
assert 100000 / 400000 == .25
comprueba("planilla-puestos", 66000 / 1.1, (2500 + 1500) / 2)

# Luces.
cerca(.94 * 20, 18.8, 1e-9), cerca(.09 * 20, 1.8, 1e-9)
comprueba("luces-noche", .94 * 50, 100 - 68)

# Lluvia.
anomalia = lambda x, m, d: (x - m) / d
assert anomalia(420, 600, 120) == -1.5 and anomalia(420, 600, 300) == -.6
cerca(.05 * 111, 5.5, .06), cerca(.1 * 111, 11, .11)
comprueba("lluvia-lugar", anomalia(1100, 800, 150), 11 ** 2)

# Votos.
assert (1050 - 960) / 3000 == .03 and 1050 / 3000 == .35 and 1050 / 5000 == .21
cerca(1050 / 4000, .26, .003)
comprueba("votos-distrito", 100 * 800 / (2500 - 500), 100 * (2130 - 2010) / 6000)

# Distritos que se dividen.
assert (180 + 220) / (600 + 400) == .4 and 180 / 600 == .3 and 220 / 400 == .55
comprueba("distritos-nuevos", 100 * (50 + 90) / (500 + 1500), 300 + 8 - 8)
