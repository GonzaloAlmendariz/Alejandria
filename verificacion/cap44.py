"""Capítulo 44: comparaciones, teléfonos, empresas, celdas, redes, visitas y prioridades."""
import random
from itertools import product

from comun import *  # noqa: F403

random.seed(41)

# Muestra para comparar: tamaños y poder.
tam = lambda a, b, deff=1: deff * 7.84 * (a * (1 - a) + b * (1 - b)) / (a - b) ** 2
poder = lambda d, ee: 1 - Phi(1.96 - d / ee)
assert [math.ceil(tam(.35, b, 1.5)) for b in (.38, .40, .45)] == [6052, 2200, 559]
cerca(poder(.05, sqrt(1.5 * .4675 / 2200)), .8, .002), cerca(poder(.05, sqrt(1.5 * .4675 / 1200)), .54, .005)
cerca(poder(1.96, 1), .5), cerca(98 / sqrt(1200) * sqrt(2), 4, .01), cerca(280 * sqrt(.5 / 50), 28), cerca((1.645 + .84) ** 2 / 7.84, .79, .003)

# Teléfonos.
cerca(1000 / (.55 * .3 * .7), 8658, .1), cerca(1000 / (.55 * .45 * .7), 5772, .1), cerca(.3 * .7, .21)
cerca(1076528 / 13016, 83, .4)

# Empresas: 20 grandes (10, desviación 6) y 480 pequeñas (0.5, desviación 0.4).
m = (20 * 10 + 480 * .5) / 500
s2 = (19 * 36 + 479 * .16 + 20 * (10 - m) ** 2 + 480 * (.5 - m) ** 2) / 499
parejo, corte = 500 * sqrt((1 - 50 / 500) * s2 / 50), 480 * sqrt((1 - 30 / 480) * .16 / 30)
cerca(500 * m, 440), cerca(parejo, 150, .5), cerca(corte, 34, .1), cerca(1.96 * corte, 67, .5)
assert corte / parejo < .25 and 50 * 20 / 500 == 2
cerca(F(comb(480, 50), comb(500, 50)), .11, .007)

# Celdas: con el listado el total no se desvía aunque el mapa se equivoque; con el mapa, sí.
assert F(60000, 30 * 400) * F(150, 10) == 75 and F(60000, 30 * 400) * F(100, 10) == 50
mapa, hay = (4, 8, 12), (3, 1, 6)
for total, nota in ((hay, 10), (tuple(F(x, 4) for x in mapa), 6)):
    e = E((F(24, 2 * mapa[a]) * total[a] + F(24, 2 * mapa[b]) * total[b] for a, b in product(range(3), repeat=2)), (F(mapa[a] * mapa[b], 24 ** 2) for a, b in product(range(3), repeat=2)))
    assert e == nota

# Muestreo adaptativo, muestra por muestra.
def redes(y):
    r, i = [0] * len(y), 0
    while i < len(y):
        j = i + 1
        if y[i] > 0:
            while j < len(y) and y[j] > 0:
                j += 1
        for k in range(i, j):
            r[k] = F(sum(y[i:j]), j - i)
        i = j
    return r
y = (0, 0, 2, 6)
r = redes(y)
assert r == [0, 0, 4, 4] and S2([F(v) for v in y]) == 8 and S2(r) == F(16, 3)
e = [media([r[i] for i in s]) for s in muestras(4, 2)]
assert e == [0, 2, 2, 2, 2, 4] and E(e) == 2 and E((x - 2) ** 2 for x in e) == F(4, 3) == F(1, 2) * F(16, 3) / 2
for _ in range(60):
    y = [random.choice((0, 0, 0, 1, 3, 9)) for _ in range(8)]
    r, n1 = redes(y), random.randint(1, 4)
    e = [media([r[i] for i in s]) for s in muestras(8, n1)]
    mu = F(sum(y), 8)
    assert E(e) == mu and E((x - mu) ** 2 for x in e) == (1 - F(n1, 8)) * S2(r) / n1 and S2(r) <= S2([F(v) for v in y])
red = [F(40, 5), F(12, 3), F(12, 3), F(3)] + [F(0)] * 36
assert media(red) == F(475, 1000) and 400 * media(red) == 190 and 40 + 12 + 3 == 55
cerca(400 * sqrt(.9 * S2(red) / 40), 94, .2), cerca(400 * 55 / 57, 386, .1)

# Visitas.
ee = lambda a, b, L, v: sqrt(a * a / L + b * b / (L * v))
cerca(ee(12, 16, 40, 2) ** 2, 6.8), cerca(ee(12, 16, 40, 2), 2.6, .01), cerca(ee(12, 16, 80, 1), 2.2, .04), cerca(1.96 * 16, 31, .4), cerca(1.96 * 8, 16, .4)

# Importancia y desempeño.
I, D = (4.7, 4.5, 4.2, 4.6, 2.8, 3.9), (2.9, 3.6, 3.4, 4.4, 2.7, 4.5)
assert [round(a - b, 1) for a, b in zip(I, D)] == [1.8, .9, .8, .2, .1, -.6]
mi, md = sum(I) / 6, sum(D) / 6
cerca(mi, 4.12, .004), cerca(md, 3.58, .004)
assert [(a > mi, b > md) for a, b in zip(I, D)] == [(1, 0), (1, 1), (1, 0), (1, 1), (0, 0), (0, 1)]

comprueba("tamano-comparar", tam(.5, .6))
comprueba("encuesta-telefonica", 800 / (.5 * .4 * .5), F(1, 2))
comprueba("encuesta-empresas", 90 + 200 * .3)
comprueba("mapa-celdas", F(40000, 20 * 500) * F(90, 10))
comprueba("muestra-adaptativa", 100 * F(5, 10), 200 * F(8, 20))
comprueba("cliente-incognito", ee(10, 20, 50, 2))
comprueba("importancia-desempeno", max(9.0 - 7.0, 8.2 - 7.3))
print("Capítulo 44: comparaciones, llamadas, empresas, celdas, redes, visitas y brechas, sin diferencias.")
