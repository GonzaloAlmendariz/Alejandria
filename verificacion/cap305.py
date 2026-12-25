"""Capítulo 305: compras y contrataciones. Datos inventados, salvo las cifras de los estudios citados."""
from fractions import Fraction as Q
from statistics import mean, stdev

from comun import cerca, comprueba

# Un solo postor.
assert 32 / 80 == .4 and 16 + 4 + 12 == 32 and 20 + 20 + 40 == 80
comprueba("un-postor", 100 * 15 / (60 - 10), 100 * 9 / 12)

# Precio esperado: el segundo de n costos parejos entre a y b cae en a + 2(b - a)/(n + 1).
precio = lambda a, b, n: a + Q(2 * (b - a), n + 1)
assert [precio(60, 100, n) for n in (3, 4, 7)] == [80, 76, 70]
cerca(float(precio(60, 100, 2)), 86.7, .05)
assert precio(60, 100, 2) - precio(60, 100, 5) == precio(60, 100, 5) - 60
comprueba("postores-precio", precio(100, 150, 4), precio(100, 150, 4) - precio(100, 150, 9))


def segundo(n, pasos=4000):
    """El segundo menor de n uniformes en (0, 1), por la suma de la probabilidad de pasar de x."""
    return sum((1 - x) ** n + n * x * (1 - x) ** (n - 1) for x in ((i + .5) / pasos for i in range(pasos))) / pasos


for n in (2, 3, 4, 7):
    cerca(segundo(n), 2 / (n + 1), 1e-5)

# Maldición del ganador: el menor de n uniformes en (-e, e).
corto = lambda e, n: Q(e * (n - 1), n + 1)
for n in (2, 3, 5):
    cerca(-(2 * sum((1 - (i + .5) / 4000) ** n for i in range(4000)) / 4000 - 1), (n - 1) / (n + 1), 1e-5)
assert corto(30, 5) == 20
cerca(180 * 1.1, 198), cerca(10.01 - 8, 2.01)
comprueba("ganador-optimista", corto(30, 2), 150 + corto(24, 3))

# Compras debajo del límite.
assert 8 * 5500 == 44000 and [52 - 4 * i for i in range(6)] == [52, 48, 44, 40, 36, 32]
assert (110 - 44) / 44 == 1.5 and 110 - 44 == 66 and 40 - 14 == 26 and 66 - 26 == 40
comprueba("bajo-umbral", 100 * (80 - 50) / 50, 70 - 10)

# Compras partidas.
senal = lambda m, L=44: sum(m) > L and max(m) <= L
D = {"laptops": [30, 28, 25], "refrigerios": [3, 4, 3, 5, 4], "consultoria": [43, 43], "pintura": [60]}
assert [k for k, m in D.items() if senal(m)] == ["laptops", "consultoria"] and [sum(m) for m in D.values()] == [83, 19, 86, 60]
comprueba("compras-partidas", sum(map(senal, ([20, 15, 12], [50], [22, 20]))), sum(sum(m) for m in ([25, 18, 21], [9, 8]) if senal(m)))

# Dispersión de las ofertas.
N, S = [90, 98, 100, 104, 108], [118, 120, 120, 121, 121]
assert mean(N) == 100 and mean(S) == 120
cerca(stdev(N), 6.8, .05), cerca(stdev(S), 1.2, .05), cerca(stdev(S) / mean(S), .01, .001)
comprueba("ofertas-parejas", 100 * 5 / 250, round(100 * 16 / (16 + 18)))

# Gasto de más.
G = [1e6 * (.30 - .24), 4e5 * (.55 - .50), 50 * (180 - 100)]
for a, b in zip(G, (60000, 20000, 4000)):
    cerca(a, b, 1e-6)
cerca(sum(G), 84000, 1e-6), cerca(G[0] / sum(G), .71, .005)
comprueba("gasto-evitable", 5000 * (14 - 12), 3000 * (9 - (6 + 2)))

# Ahorro.
cerca((78 - 80) / 78, -.026, .0005), cerca((75 - 80) / 75, -.067, .0005)
comprueba("ahorro-compra", 100 * (40 - 42) / 40, 100 * (10 * .4 + 190 * .02) / 200)

# Costo final.
assert (1080 - 900) / 900 == .2
cerca(980 * 1.05, 1029), cerca(1050 * 1.02, 1071)
comprueba("costo-final", 100 * (18 + 14 - 8) / 200, 120 * .25 - 22)

# Avance del presupuesto.
assert 24 / 40 == .6 and 24 / 30 == .8 and 38 / 40 == .95 and 9 / 12 == .75
comprueba("avance-presupuesto", 100 * 60 / 80, (90 - 45) / (12 - 9))

# Gasto de fin de año.
veces = lambda s, k: s / ((1 - s) / k)
cerca(veces(.087, 51), 4.9, .05), cerca(veces(.33, 11), 5.4, .05), cerca(.67 / 11, .061, .0005), cerca(.913 / 51, .018, .0002)
comprueba("gasto-diciembre", veces(.45, 11), veces(.12, 11))

# Auditorías.
cerca(500 * .08 - 15, 25), cerca(100 * .08, 8), cerca(15 / .04, 375)
comprueba("efecto-auditoria", 12 / .08, round(100 * (28 - 20) / 28))
