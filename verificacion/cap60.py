"""Capítulo 60: gráficos y tablas de un informe."""
from math import factorial, floor, log10

from comun import *  # noqa: F403

# Intervalos que se cruzan
a, b = [1, 3], [4, 8]
e1, e2 = sqrt(S2(a) / 2), sqrt(S2(b) / 2)
assert (media(a), media(b), e1, e2) == (2, 6, 1, 2)
z = 1.959964
cerca(z * 3, 5.88, .001), cerca(z * sqrt(5), 4.38, .003), cerca(z / sqrt(2), 1.386, .0003)
cerca(2 * Phi(z / sqrt(2)) - 1, .834, .0005), cerca(2 * Phi(-z * sqrt(2)), .0056, .0001), cerca(z * sqrt(2), 2.77, .003)
cerca(sqrt(18), 4.24, .003), cerca(5 - sqrt(18), .76, .003), cerca(5 + sqrt(18), 9.24, .003)
assert (2 - sqrt(2)) / 2 > .25  # El cruce llega a poco más de la cuarta parte del largo, 2M.
comprueba("intervalos-cruzados", 5, 1.96 * sqrt(8))

# Dos ejes e índice
assert F(100 * 52, 40) == 130 and F(100 * 27, 30) == 90
comprueba("doble-eje", F(100 * 92, 80))

# Escala logarítmica
assert [round(log10(v), 2) for v in (100, 200, 400, 800)] == [2, 2.3, 2.6, 2.9]
comprueba("escala-log", 5 * log10(1000), 10 ** ((log10(10) + log10(1000)) / 2))

# Áreas
assert F(8000, 2000) == 4 and 4 ** 2 == 16 and 9 ** 2 == 81
cerca(2 ** .5, 1.41, .005), cerca(2 ** (1 / 3), 1.26, .001), cerca(2 * sqrt(3), 3.5, .04)
comprueba("areas-dibujo", sqrt(9), F(6, 2) ** 2)

# Color
cerca(1 - .92 ** 20, .811, .0005)
comprueba("color-grafico", 100 * (1 - .92 ** 25), 1.05 / .5)

# Puntos encimados
for k, v in ((1, .2), (3, .488), (10, .893)):
    cerca(1 - .8 ** k, v, .0005)
comprueba("puntos-encimados", 100 * (1 - F(1, 4)))

# Saldo
assert 55 - 40 == 20 - 5 == 15 and round(100 * .30 / .55) == 55
comprueba("acuerdo-grafico", 48 - 33)


# Redondeo: probabilidad de que la suma dé 100, con la distribución de una suma de uniformes
def acumulada(n, x):
    return sum((-1) ** k * comb(n, k) * (x - k) ** n for k in range(floor(x) + 1)) / F(factorial(n))


for c, v in ((3, F(3, 4)), (4, F(2, 3)), (5, F(60, 100)), (10, F(43, 100))):
    n = c - 1
    cerca(acumulada(n, F(n + 1, 2)) - acumulada(n, F(n - 1, 2)), v, .005)
assert sum(round(F(100 * k, 7)) for k in (3, 2, 2)) == 101
comprueba("redondeo-total", sum(round(v) for v in (14.4, 27.4, 35.4, 22.8)), round(43.4 - 38.6))

comprueba("tabla-informe")
comprueba("textos-grafico")
comprueba("graficos-repetidos")
print("Capítulo 60: intervalos, escalas, áreas y redondeo, sin diferencias.")
