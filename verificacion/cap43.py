"""Capítulo 43: preparación de una base."""
from datetime import date, timedelta
from math import exp, log2
from random import Random

from comun import *  # noqa: F403

casas = [1, 3, 4, 8]

# Clave
assert 2400 - 2380 == 20 and 600 * 3 == 1800
comprueba("clave-base", 1500 - 1482)

# Ancho y largo
largo = [h for h in casas for _ in range(h)]
assert len(largo) == 16 and sum(largo) == 90 and media(largo) == F(45, 8) and media(casas) == 4
cerca(5.625, 5.63, .006), cerca(41 / 9, 4.56, .005)
comprueba("formato-largo", F(1 + 2 + 6, 3), 500 * 6)


# Uniones: la fórmula contra una unión hecha fila por fila
def une(a, b, conserva):
    sale = [(x, y) for x in a for y in b if x == y]
    return len(sale) + (sum(x not in b for x in a) if conserva else 0)


r = Random(4)
for _ in range(200):
    a, b = [r.randrange(6) for _ in range(9)], [r.randrange(6) for _ in range(7)]
    assert une(a, b, False) == sum(a.count(k) * b.count(k) for k in range(6))
    assert une(a, b, True) == sum(a.count(k) * max(b.count(k), 1) for k in range(6))
    assert (une(a, b, True) == len(a)) == all(b.count(k) <= 1 for k in a)
ing = [900, 2100, 1600, 4000]
assert sum(ing) == 8600 and sum(i * h for i, h in zip(ing, casas)) == 45600 and 45600 / 8600 > 5
assert sum(max(h, 1) - 1 for h in casas) == 12
comprueba("unir-bases", 170 * 1 + 30 * 2, 3 * 4 + 2 * 1)

# Duplicados
assert 365 * 60 * 2 == 43800 and 2000 * 1999 // 2 == 1999000
cerca(1999000 / 43800, 45.6, .05)
comprueba("duplicados", F(1000 * 999 // 2, 10000))

# Enlace sin clave
D = [(F(95, 100), F(1, 100)), (F(96, 100), F(2, 100)), (F(99, 100), F(1, 2)), (F(9, 10), F(5, 100))]
assert [m / u for m, u in D] == [95, 48, F(198, 100), 18] and F(100, 100000 - 100) == F(1, 999)
for (m, u), v in zip(D, (.051, .041, .020, .105)):
    cerca((1 - m) / (1 - u), v, .0006)
todo = F(1, 999) * 95 * 48 * F(198, 100) * 18
menos = todo / 18 * (F(1, 10) / F(95, 100))
cerca(todo, 162.7, .05), cerca(todo / (1 + todo), .994, .0005), cerca(menos, .951, .001), cerca(menos / (1 + menos), .487, .001)
assert F(1, 3) * 9 == 3 and F(1, 3) / 9 == F(1, 27) and F(1, 28) < F(36, 1000)
cerca(log2(1 / 3) + log2(9), 1.58, .006), cerca(2 ** 1.585, 3, .01)
comprueba("enlazar-registros", F(90, 3), F(500, 6))

# Fechas
año = [date(2025, 1, 1) + timedelta(i) for i in range(365)]
assert (sum(d.day <= 12 and d.day != d.month for d in año), sum(d.day == d.month for d in año), sum(d.day > 12 for d in año)) == (132, 12, 221)
assert date(1899, 12, 30) + timedelta(45000) == date(2023, 3, 15)
cerca(132 / 365, .36, .003), cerca(221 / 365, .6, .006)
cerca((1.25 + 980 + 3.4) / 3, 328.2, .03), cerca((1250 + 980 + 3400) / 3, 1876.7, .05)
comprueba("fechas-textos", sum(d.month == 4 and d.day <= 12 and d.day != 4 for d in año))

# Códigos de no respuesta
cerca(.98 * 40 + .02 * 999, 59.18, 1e-9), cerca(.98 * 40 + .02 * 99, 41.2, .03)
comprueba("codigos-especiales", F(95, 100) * 4 + F(5, 100) * 99, F(30000, 400))

# Reglas
assert F(12, 300) == F(4, 100) and F(12, 1200) == F(1, 100)
comprueba("reglas-base", F(1000, 200))

# Digitación
assert 500 * 80 == 40000
cerca(40000 * .0029, 116, 1e-6), cerca(40000 * .0014, 56, 1e-6), cerca(1 - .9971 ** 80, .207, .0006)
comprueba("digitacion", 300 * 50 * F(20, 10000), 100 * (1 - .99 ** 100))
comprueba("diccionario-base")
comprueba("analisis-reproducible")
print("Capítulo 43: claves, uniones, enlaces y digitación, sin diferencias.")
