"""Capítulo 36: selección de casos, saturación, horas, minutos, reactividad, conteos, residuos y citas."""
import math
from itertools import product

from comun import *  # noqa: F403

# Selección de casos.
cerca(.9 ** 6, .53, .003), cerca(comb(27, 6) / comb(30, 6), .50, .003), cerca(.8 ** 5, .328, .001)
assert 2 * 3 == 6 and 4 / 60 * 8 < 1

# Saturación: tres temas en las cuatro casas, contados caso por caso.
TEMAS = [{0, 1, 2, 3}, {0, 1}, {3}]
P = [F(len(t), 4) for t in TEMAS]
vistos = lambda m: sum(any(x in t for x in m) for t in TEMAS)
esperados = lambda n: sum(1 - (1 - p) ** n for p in P)
for n in range(1, 5):
    assert E(vistos(m) for m in product(range(4), repeat=n)) == esperados(n)
for n, r in ((2, 1), (1, 2), (2, 2)):
    assert E(vistos(m) - vistos(m[:n]) for m in product(range(4), repeat=n + r)) == sum((1 - p) ** n * (1 - (1 - p) ** r) for p in P)
assert float(esperados(2)) == 2.1875 and 1 - .75 ** 2 == .4375
cerca(3 - esperados(2), .81, .003), cerca(sum((1 - p) ** 2 * p for p in P), .2656, .0001)
hacen = lambda p, c: math.ceil(math.log(1 - c) / math.log(1 - p))
ver = lambda p, n: 1 - (1 - p) ** n
for p, c in ((.25, .9), (.1, .9), (.1, .95), (.2, .9)):
    assert ver(p, hacen(p, c)) >= c > ver(p, hacen(p, c) - 1)
assert hacen(.25, .9) == 9 and hacen(.1, .9) == 22 and hacen(.1, .95) == 29
cerca(math.log(.1) / math.log(.75), 8.004, .001), cerca(ver(.25, 8), .8999, .0001), cerca(math.log(.1) / math.log(.9), 21.9, .05)
cerca(ver(.5, 8), .996, .0005), cerca(ver(.1, 8), .57, .001), cerca(ver(.1, 12), .72, .003), cerca(.9 ** 12, .28, .003), cerca(ver(.1, 10), .65, .002), cerca(ver(.2, 8), .832, .001)
assert 4 / 25 == .16 and 1 / 25 == .04
cerca(math.log(.05), -3.00, .005), cerca(math.log(.9), -.105, .001), cerca(math.log(.05) / math.log(.9), 28.4, .05)

# Entrevista y grupos.
assert 20 * (1 + 6 + 3) == 200 == 5 * 40
cerca((36 + 46 / 60) / (6 + 31 / 60), 5.6, .05)                       # corrección en español, según la prueba citada
cerca(70 / 80, .88, .006), cerca(70 / 35, 2)
assert 10 + 10 + 60 + 10 == 90 and 2 * 2 * 2 == 8 and 6 / 8 == .75

# Observación: porcentajes publicados, con sus conteos.
cerca(100 * 2384 / 3047, 78.2, .05), cerca(100 * 1664 / 3047, 54.6, .05), cerca(78.2 - 54.6, 23.6), cerca(84.2 - 54.2, 30), cerca(67.9 - 57.4, 10.5)
cerca(sum((90, 82, 71, 70, 71)) / 5, 76.8)

# Temas, métodos mixtos y citas.
assert 9 / 15 == .6 and 88 - 6 * 3 == 70
D, V = (1, 2, 3, 3, 4, 5), (83, 75, 88, 55, 63, 60)
e = [v - (88 - 6 * d) for d, v in zip(D, V)]
assert e == [1, -1, 18, -15, -1, 2]
assert comb(5, 3) == 10 and comb(12, 3) == 220
cerca(1000 / 220, 4.5, .05)

comprueba("seleccion-casos", 100 * .8 ** 5)
comprueba("saturacion", 100 * ver(.15, 10), hacen(.1, .95), 100 * 3 / 30)
comprueba("entrevista-profunda", 15 * 1.5 * 9)
comprueba("grupos-focales", (100 - 10) / 45, 3 * 2 * 2)
comprueba("observacion", 100 * F(126 - 90, 150))
comprueba("codificacion-temas", 100 * 8 / 10)
comprueba("metodos-mixtos", 68 - (60 + .5 * 40))
comprueba("calidad-cualitativa", 100 * F(comb(6, 2), comb(10, 2)))
print("Capítulo 36: casos, saturación, tiempos, reactividad, residuos y citas, sin diferencias.")
