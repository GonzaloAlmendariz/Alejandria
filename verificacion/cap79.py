"""Capítulo 79: salario mínimo, impuestos, octógonos, transporte, vivienda, calles, inicial, aulas, participación, prisión y seguros."""
from math import ceil

from comun import cerca, comprueba

# Salario mínimo.
cerca(2.1 - 1.8, .3), cerca(.13 * 10, 1.3)
comprueba("politica-salario", 12000 - 10500, 100 * (1 - .45))

# Bebidas azucaradas.
cerca(10 * .82 * 1.59, 13, .05), cerca(10 * .82, 8.2), cerca(100 * (1 - .13), 87)
comprueba("politica-bebidas", 20 * .75 * 1.2, 50 * (1 - .12) * .10)

# Octógonos.
cerca(33.0 / 49.4, .67, .005), cerca(33.0 - 49.4, -16.4)
comprueba("politica-octogonos", 100 * 30 / 40, (500 - 320) - (220 - 100))

# Transporte.
cerca(.70 * 1200, 840), cerca(.60 * 1200, 720), cerca(840 / 720 - 1, .17, .005), cerca(.60 * 1100, 660), cerca(660 - 500 - 100, 60)
comprueba("politica-bus", .55 * 1400, .60 * 1000 - .50 * 1000)

# Pisos.
cerca(.27 * 78, 21, .1)
comprueba("politica-piso", (.70 - .20) * 49, 300000 / (600 * 1.25))

# Vivienda.
cerca(1 - .34 - .32, .34), cerca(60000 / .34, 176000, 500)
comprueba("politica-vivienda", 500 * (1 - .20 - .30), 24 * 8 - 150)

# Calles.
cerca(12.275585 / 11.304642, 1.09, .005), cerca(12.28 / 11.30, 1.09, .005), cerca(11.304642 * 1.15, 13.0, .005), cerca(12.275585 / (11.304642 * 1.15), .94, .005)
comprueba("politica-pistas", 3 / (2 + .04 * 10), 80000 * .17)

# Educación inicial.
cerca(.483 * 4.2, 2.0, .05), cerca(3724 * 50, 186200)
comprueba("politica-inicial", .6 * 7, 1500 * .04 * 12)

# Alumnos por aula.
assert ceil(84 / 40) == 3 and 84 / 3 == 28 and ceil(80 / 40) == 2 and ceil(41 / 40) == 2 and ceil(125 / 40) == 4
comprueba("politica-aula", 125 / ceil(125 / 40), 12000 / 20 - 12000 / 30)

# Presupuesto participativo.
cerca(40 * .02, .8)
comprueba("politica-participativo", 25000 * (.17 - .14), 6000 * 1.5 / 1000)

# Prisión.
assert -15 + 25 == 60 - 50
comprueba("politica-carcel", 6 + 4, 4 - (8 - 5))

# Seguro.
cerca(.20 * 900, 180), cerca(270 / 180 - 1, .50), cerca(270 - 180, 90)
comprueba("politica-seguro-campo", 3 / 20 * 2000, 100 * (420 - 300) / 300)
