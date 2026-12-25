"""Capítulo 73: resultados netos, capacitaciones, campañas, redes, sostenibilidad, riesgos y entrega de ayuda."""
from fractions import Fraction as F
from itertools import product

from comun import cerca, comprueba

# Adicionalidad: los descuentos, uno tras otro, y por qué no se suman.
neto = 1000 * F(6, 10) * F(9, 10) * F(3, 4)
assert neto == 405 and 1000 * F(6, 10) == 600 and 600 * F(9, 10) == 540
cerca(2000000 / 405, 4938, .5), cerca(2000000 / 405 / 2000, 2.5, .05), cerca(5.5 / 89, .06, .003)
assert 1000 * (1 - F(4, 10) - F(1, 10) - F(1, 4)) == 250 and 1000 * F(4, 10) * F(9, 10) * F(3, 4) == 270
G = [F(i, 10) for i in range(11)]
for a, f, x in product(G, G, G):
    if a + f + x <= 1:
        assert (1 - a) * (1 - f) * (1 - x) >= 1 - (a + f + x)
        assert (1 - a) * (1 - f) == 1 - a - f + a * f
comprueba("adicionalidad", 500 * .5 * .8, 300000 / (600 * .25), 45 / 60)

# Capacitación.
assert 200 * F(3, 4) * F(4, 10) == 60 and 150 - 60 == 90 and 90000 / 200 == 450 and 90000 / 60 == 1500
comprueba("evaluar-capacitacion", 120 * .5 * .6, 18000 / 45)

# Antes recordado.
cerca(3.6 - 3.8, -.2), cerca(3.6 - 2.4, 1.2), cerca(3.8 - 2.4, 1.4)
comprueba("antes-recordado", 3.9 - 2.7, 3.5 - 2.9)

# Campaña: de cada zona, lo que dirían quienes la vieron y quienes no.
v = (.82 - .21) / (1 - .21)
cerca(v, .77, .005), cerca(v + (1 - v) * .21, .82)
comprueba("evaluar-campana", (.6 - .2) / (1 - .2), 48 - 42)

# Incidencia: las tablas suman 12, y los seis de fuera del sector pasan de 0 a 3.
uno, dos = [2, 2, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0], [2, 2, 2, 2, 1, 1, 2, 2, 2, 1, 1, 0]
assert [uno.count(i) for i in (2, 1, 0)] == [2, 6, 4] and [dos.count(i) for i in (2, 1, 0)] == [7, 4, 1]
assert uno[6:].count(2) == 0 and dos[6:].count(2) == 3
comprueba("incidencia-politica", 100 * (11 - 6) / 20)

# Red: se cuentan las parejas una por una.
L = [(0, 1), (0, 2), (0, 3), (0, 4), (0, 5), (0, 6), (1, 3), (2, 4), (5, 6)]
pares = lambda n: sum(1 for i in range(n) for j in range(i))
assert pares(8) == 28 and pares(7) == 21 and len(L) == 9 and sum(a == 0 for a, _ in L) == 6 and all(7 not in x for x in L)
cerca(6 / 9, .67, .005), cerca(9 / 28, .32, .005), cerca(3 / 21, .14, .005)
assert pares(12) == 66 and pares(20) == 190
comprueba("red-organizaciones", 14 / 20, pares(4))

# Después del proyecto.
cerca(.9 ** 5, .59, .001)
assert 27 + 12 == 39 and F(39, 60) == F(65, 100) and F(27, 30) == F(9, 10) and F(12, 30) == F(4, 10)
comprueba("despues-proyecto", .8 ** 3, .49 ** .5)

# Género.
assert .5 * -20 + .5 * 220 == 100 and (60 + 180) / 2 == 120 and 180 / 60 == 3
comprueba("enfoque-genero", .4 * 10 + .6 * 60, 100 * (180 / 300 - 120 / 400))
comprueba("evaluacion-participativa")

# Riesgos.
assert 4 * 2 == 2 * 4 == 8 and 1 * 4 == 4
cerca(.7 * 10000, 7000), cerca(.3 * 1e6, 300000), cerca(.1 * 1e6, 100000), cerca(100000 / 7000, 14, .5), cerca(.08 * 1e6 - 8000, 72000)
comprueba("matriz-riesgos", .05 * 400000, .2 * 60000 - 5000)

# Dinero o alimentos.
cerca(40 / 58.22, .69, .005), cerca(40 / 42.99, .93, .005), cerca(46.76 + 11.46, 58.22), cerca(40 + 2.99, 42.99), cerca(40 + 3.27, 43.27)
assert 600000 // (146 * 6) == 684 and 600000 // (107 * 6) == 934 and 934 - 684 == 250
comprueba("dinero-especie", 30 / 48, 60000 / 50 - 60000 / 60)
