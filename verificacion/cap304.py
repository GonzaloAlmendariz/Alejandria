"""Capítulo 304: personas de una organización. Datos inventados, salvo las cifras de los estudios citados."""
from math import sqrt
from statistics import NormalDist, mean, median

from comun import cerca, comprueba

# Rotación y su costo.
assert 24 / 120 == .2 and 18 + 6 == 24
comprueba("rotacion-personal", 100 * 18 / ((100 + 80) / 2), 100 * 3 / 60 * 4)
cerca(3000 * 14, 42000), cerca(42000 * .21 * 10, 88200), cerca(42000 * .21, 8820), cerca(20000 / 8820, 2.27, .01)
comprueba("costo-reemplazo", 28000 * .2, 60000 / 7500)

# Ausencias.
assert 5 ** 2 * 5 == 125 and 1 ** 2 * 5 == 5 and 12 ** 2 * 12 == 1728
comprueba("ausencias-personal", 3 ** 2 * 10, 100 * 45 / (30 * 25))

# Validez: con normales, rendir sobre el promedio dado un puntaje de una desviación arriba.
cerca(.42 * 1.5, .63), cerca(1 - NormalDist(.42, sqrt(1 - .42 ** 2)).cdf(0), .68, .005)
comprueba("validez-seleccion", .3 * 2, 100 * .4 ** 2)

# Rango recortado. La fórmula, y su inversa: recortar la correlación corregida devuelve la original.
real = lambda r, u: r * u / sqrt(1 + r * r * (u * u - 1))
cerca(real(.25, 2), .46, .005), cerca(real(real(.25, 2), 1 / 2), .25, 1e-9), cerca(sqrt(1.27), 1.127, .0005)
comprueba("rango-recortado", round(real(.3, 2), 2), 10 / 4)

# Cuatro quintos.
cerca((12 / 60) / (24 / 80), .67, .005)
comprueba("cuatro-quintos", round(.30 / .45, 2), .8 * 50)

# Brecha.
G = [10, 12, 14, 18, 60]
cerca((25 - 20) / 25, .2), cerca(mean(G), 22.8)
comprueba("brecha-sueldos", 100 * (40 - 34) / 40, 100 * (20 - median(G)) / 20)

# Accidentes.
cerca(200 * 2400, 480000), cerca(3e6 / 480000, 6.25), cerca(60e6 / 480000, 125), cerca(6.25 * 125 / 1000, .78, .002), cerca(1e6 / 480000, 2.08, .005)
comprueba("accidentes-trabajo", 4e6 / 800000, 90e6 / 600000)

# Notas de jefes.
cerca((16 - 13) / 2, 1.5)
comprueba("nota-jefe", (15 - 12) / 2, 15 + 1.5 * 2)

# Trabajo desde casa.
assert 9 + 4 == 13
comprueba("trabajo-casa", 100 * (1.10 * 1.05 - 1), .5 * 13)
