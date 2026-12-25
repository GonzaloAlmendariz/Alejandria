"""Capítulo 42: datos en el espacio."""
from itertools import permutations
from math import asin, cos, radians, sin
from random import Random

from comun import *  # noqa: F403

# Coordenadas
G = 2 * 3.141592653589793 * 6371 / 360
cerca(G, 111.2, .01), cerca(G * cos(radians(12)), 108.8, .05), cerca(G * cos(radians(16.4)), 106.7, .05)
cerca(111.2 * .03, 3.34, .005), cerca(108.8 * .04, 4.35, .005), cerca(sqrt(3.34 ** 2 + 4.35 ** 2), 5.48, .005)
h = sin(radians(.03) / 2) ** 2 + cos(radians(12.05)) * cos(radians(12.08)) * sin(radians(.04) / 2) ** 2
cerca(2 * 6371 * asin(sqrt(h)), 5.48, .005)  # La distancia sobre la esfera da lo mismo.
comprueba("coordenadas", F(1112, 10) * F(5, 100), 111.2 * .9593 * .1)
cerca(1 - cos(radians(18.4)), .05, .002)

# Cortes de un mapa
x = [2, 3, 4, 5, 6, 8, 12, 50]
assert F(50 - 2, 3) == 16 and [sum(a <= v <= b for v in x) for a, b in ((2, 18), (18, 34), (34, 50))] == [7, 0, 1]
q = lambda p: x[int(7 * p)] + (7 * p - int(7 * p)) * (x[int(7 * p) + 1] - x[int(7 * p)])
assert [v for v in x if v <= q(F(1, 3))] == [2, 3, 4] and [v for v in x if q(F(1, 3)) < v <= q(F(2, 3))] == [5, 6]
comprueba("mapas-coropletas", F(64 - 4, 4))

# Trazado de las zonas
agua = [10, 10, 10, 50, 50, 50]
assert {F(agua[i] + agua[i + 3], 2) for i in range(3)} == {30} and media(agua[:3]) == 10 and media(agua[3:]) == 50
assert F(sum((v - 30) ** 2 for v in agua), 6) == 400
comprueba("zonas-trazadas", F(5 + 60, 2) - F(15 + 40, 2))

# Falacia ecológica
P = [(1, 3), (2, 2), (3, 1), (3, 5), (4, 4), (5, 3), (5, 7), (6, 6), (7, 5)]


def cor(p):
    a, b = zip(*p)
    return Sxy(a, b) / sqrt(S2(a) * S2(b))


cerca(cor(P), .6, 1e-9), cerca(cor([(2, 2), (4, 4), (6, 6)]), 1, 1e-9)
for i in (0, 3, 6):
    cerca(cor(P[i:i + 3]), -1, 1e-9)
lim = lambda g, m: (max(F(0), (m - (1 - g)) / g), min(F(1), m / g))
assert lim(F(1, 2), F(3, 10)) == (0, F(6, 10)) and lim(F(8, 10), F(4, 10)) == (F(1, 4), F(1, 2))
comprueba("falacia-ecologica", 100 * lim(F(1, 2), F(3, 10))[1], 100 * lim(F(8, 10), F(4, 10))[0])

# Vecinos e índice de Moran
V = [[1], [0, 2], [1, 3], [2]]
y = [1, 3, 4, 8]
assert [media([y[j] for j in v]) for v in V] == [3, F(5, 2), F(11, 2), 4]
comprueba("vecinos", F(10 + 20 + 60, 3), sum((a, b) != (0, 0) for a in (0, 1) for b in (0, 1)))


def I(z, vec):
    return sum(z[i] * F(sum(z[j] for j in v), len(v)) for i, v in enumerate(vec)) / sum(k * k for k in z)


z = [F(-3), F(-1), F(0), F(4)]
assert I(z, V) == F(45, 260)
T = [I(p, V) for p in permutations(z)]
assert sum(T) / 24 == F(-1, 3) and sum(t >= I(z, V) for t in T) == 4
r = Random(6)
for n in (4, 5, 6):
    todos = [[j for j in range(n) if j != i] for i in range(n)]
    w = [F(r.randint(-9, 9)) for _ in range(n)]
    w = [k - sum(w) / n for k in w]
    assert I(w, todos) == F(-1, n - 1)
    fila = [[j for j in (i - 1, i + 1) if 0 <= j < n] for i in range(n)]
    s = [I(p, fila) for p in permutations(w)]
    assert sum(s) / len(s) == F(-1, n - 1)
    lag = [F(sum(w[j] for j in v), len(v)) for v in fila]
    assert Sxy(w, lag) / S2(w) == I(w, fila)
comprueba("moran", F(2 * 1 + F(1, 2) + F(1, 2) + 2, 4 + 1 + 1 + 4), F(-1, 25))
cerca(-1 / 195, -.005, .0002)

# Zonas calientes
assert [a * b for a, b in ((8, 6), (5, 7), (-6, -4), (9, -3))] == [48, 35, 24, -27]
cerca(1890 * .05, 95, .6)
comprueba("zonas-calientes", 400 * F(5, 100))

# Entre puntos medidos
idw = lambda y, d, p: sum(F(a) / F(b) ** p for a, b in zip(y, d)) / sum(1 / F(b) ** p for b in d)
cerca(idw((10, 20, 40), (1, 2, 4), 2), 13.3, .05), cerca(idw((10, 20, 40), (1, 2, 4), 1), 17.1, .05), cerca(F(70, 3), 23.3, .05)
comprueba("interpolar", idw((30, 50), (1, 3), 2))

# Regresión con zonas: el efecto total es la suma de todas las vueltas
cerca(sum(3 * .25 ** k for k in range(40)), 4, 1e-9), cerca(.5 / .18, 2.8, .05), cerca(.5 / .26, 1.9, .05)
comprueba("regresion-espacial", F(3) / (1 - F(1, 4)))

# Distancia a un servicio
m = [F(k) * F(14, 10) / 4 * 60 for k in (2, 5, 9)]
assert m == [42, 105, 189] and F(1200, 2500) == F(48, 100) and F(2000, 2500) == F(8, 10) and F(1700, 2500) == F(68, 100)
comprueba("acceso-servicios", F(8) * F(3, 2) / 4 * 60, F(100 * 1200, 1500))
print("Capítulo 42: mapas, vecinos y distancias, sin diferencias.")
