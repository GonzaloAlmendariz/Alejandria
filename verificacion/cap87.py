"""Capítulo 87: número de encuestadores, reparto, selección, repreguntas, pago, sexo de quien pregunta, listado y paradatos."""
from itertools import product
from math import sqrt
from comun import *  # noqa: F403

# La varianza con las dos huellas, sumando todas las parejas de una muestra chica.
for G, a, b in product((1, 2, 3), (1, 2, 3), (1, 2, 4)):
    rc, re, m, n = F(1, 20), F(1, 50), a * b, G * a * b
    U = [(e, (e, z)) for e in range(G) for z in range(a) for _ in range(b)]
    S = sum(F(1) if i == j else (rc if U[i][1] == U[j][1] else 0) + (re if U[i][0] == U[j][0] else 0) for i in range(n) for j in range(n))
    assert S / n == 1 + (b - 1) * rc + (m - 1) * re and S / n**2 > re / G
deff = lambda b, m, rc=F(5, 100), re=F(2, 100): 1 + (b - 1) * rc + (m - 1) * re
assert deff(10, 60) == F(263, 100) and deff(10, 30) == F(203, 100) and deff(10, 90) == F(323, 100)
assert [round(n / d) for n, d in ((1200, deff(10, 60)), (1200, deff(10, 30)), (1800, deff(10, 90)))] == [456, 591, 557]
carga = lambda ce, c, b, rc=.05, re=.02: sqrt(ce / c * (1 + (b - 1) * rc - re) / re)
cerca(carga(1200, 40, 10), 46.3, .05)
costo = lambda m: (1200 / m + 40) * float(deff(10, 1) + (m - 1) * F(2, 100))
assert all(costo(46) < costo(m) for m in (10, 20, 30, 40, 55, 60, 90)) and round(1200 / 46) == 26
cerca(100 * sqrt(.25 * .02 / 20), 1.6, .05), cerca(196 * sqrt(.25 * .02 / 20), 3.1, .05)
assert 20 * 1200 == 600 * 40 == 24000

rho = lambda E, D, m: (E - D) / (E + (m - 1) * D)
cerca(rho(.35, .21, 20), .032, .0005), cerca(1 + 59 * rho(.35, .21, 20), 2.9, .05)
# El cociente devuelve la correlación si los cuadrados medios valen lo que se espera.
for r, m in product((0., .02, .3), (10, 40)):
    cerca(rho(1 + (m - 1) * r, 1 - r, m), r, 1e-12)

cerca(30 / (.8 * .9), 41.7, .05)
assert F(41, 50) == F(82, 100)
aciertos = lambda s, y: 100 * (s + (1 - s) * y)
assert [round(aciertos(*x)) for x in ((.9, .28), (.9, .87), (.5, .28), (.5, .87))] == [93, 99, 64, 94]
cerca(25 / .8, 31.3, .051), cerca(120 / (5 * .96), 25, 1e-9), cerca(120 / (3 * .96), 42, .5)
assert F(4, 10) * 30 + F(6, 10) * 18 == F(228, 10) and F(7, 10) * 30 + F(3, 10) * 18 == F(264, 10)
assert F(102, 120) == F(85, 100) and round(110 / .85) == 129
assert F(22, 40) == F(55, 100) and F(38, 40) == F(95, 100)
cerca(100 - 86.4, 13.6, 1e-9)

comprueba("cuantos-encuestadores", deff(8, 40), 100 * sqrt(.25 * .04 / 25), carga(800, 40, 10))
comprueba("reparto-encuestadores", F(6 - 4, 6 + 9 * 4), 196 * sqrt(.25 / 100 * 2))
comprueba("seleccion-encuestadores", 24 / (F(75, 100) * F(8, 10)), F(9, 10) * 50 - 41)
comprueba("repregunta-neutral", 80 + F(2, 10) * 30, F(6 * 900, 60))
comprueba("pago-encuestador", F(150) / (6 * F(9, 10)), 100 * (1 - F(24, 30)))
comprueba("sexo-encuestador", F(3, 10) * 10, F(32 + 20, 2))
comprueba("listado-viviendas", F(6800, 80), 90 / F(3, 4))
comprueba("paradatos", F(27, 45), F(6, 10) / 5 * 60)
print("Capítulo 87: número de encuestadores, reparto, selección, repreguntas, pago, sexo de quien pregunta, listado y paradatos, sin diferencias.")
