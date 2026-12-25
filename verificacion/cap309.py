"""Capítulo 309: indicadores de servicios y sectores. Los ejemplos son inventados, salvo las cifras de las fuentes citadas."""
from math import exp, factorial, sqrt

from comun import cerca, comprueba

# Agua no facturada.
cerca(1 - 6.15 / 10, .385, 1e-9)
comprueba("agua-perdida", 100 * (1 - 520 / 800), 500 * (.40 - .30))

# Agua con cloro: INEI, octubre de 2023 a setiembre de 2024.
cerca(.904 * .404, .37, .005), cerca(.787 * .047, .037, .0005)
cerca(100 * .95 * .5, 47, .6), cerca(100 * .95 * .05, 5, .3)
comprueba("agua-segura", 80 * .25, 2000 - 2000 * .9 * .4)

# Cortes.
saidi = lambda cortes, N: sum(h * u for h, u in cortes) / N
assert saidi([(2, 5000), (6, 1000), (1, 10000)], 20000) == 1.3
cerca(.24 * 60, 14, .5)
comprueba("cortes-servicio", saidi([(4, 3000), (10, 200)], 7000), saidi([(48, 500)], 100000))

# Basura.
cerca((7 + 14) / ((1 + 5) * 7), .5, 1e-9), cerca(14 / 5 / 7, .4, 1e-9)
cerca(30 * .5, 15, 1e-9), cerca(30 * .7, 21, 1e-9)
comprueba("basura-persona", 84 / (20 * 7), 30000 * .6 / 1000)

# Reparto del precio.
cerca(12 * 1.2 / 60, .24, 1e-9), cerca(14 * 1.2 / 60, .28, 1e-9), cerca(2 * 1.2, 2.4, 1e-9)
comprueba("reparto-precio", 100 * .8 * 1.25 / 2, 1.5 - 1 - .35)

# Morosidad. Banco Central: 9960 de 63 698 en setiembre de 2022.
cerca(9960 / 63698, .156, .0005)
assert (10 + 50) / (250 + 50) == .2
comprueba("mora-cartera", 100 * 10 / 250, 100 * 10 / 160)

# Eventos.
cerca(40000 * .3 * 300 / 1e6, 3.6, 1e-9), cerca(100000 * 300 / 1e6, 30, 1e-9)
assert 8 < 137 / 16.1 < 9
comprueba("impacto-evento", 20000 * .3 * .5 * 400 / 1e6, 1200 * .6)

# Reincidencia.
assert 90 + 10 * 5 == 140
cerca(50 / 140, .36, .005)
comprueba("reincidencia-medida", 100 * 120 / 400, 100 * 20 * 4 / (80 + 20 * 4))

# Camas.
assert 2400 / (100 * 30) == .8 and 2400 / 400 == 6
cerca(2000 / 3000, .67, .004), cerca((2400 - 2000) / 30, 13, .4)
comprueba("camas-ocupadas", 100 * 1350 / (50 * 30), 60 * 30 * .8 / 6)

# Mortalidad materna: la distribución de Poisson con 5 esperadas.
hasta = lambda k, m: sum(exp(-m) * m ** i / factorial(i) for i in range(k + 1))
cerca(sqrt(5), 2.2, .05), cerca(1 - hasta(7, 5), .13, .005)
assert hasta(9, 5) - hasta(0, 5) > .95 and 1 - hasta(39, 25) < .01
assert 8 / 10000 * 100000 == 80
comprueba("muertes-maternas", 6 / 15000 * 100000, 40000 * 50 / 100000)
