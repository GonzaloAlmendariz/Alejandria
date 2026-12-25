"""Capítulo 91: agrupar y describir muchas variables."""
from fractions import Fraction as F
from math import asin, cos, erfc, exp, hypot, pi, sin, sqrt

from comun import *  # noqa: F403

prom = lambda v: sum(v) / F(len(v))  # noqa: E731
cola = lambda z: erfc(z / sqrt(2)) / 2  # noqa: E731
sc = lambda v: sum((F(a) - prom(v)) ** 2 for a in v)  # noqa: E731

# Gower
ana, beto, carla = (20, 1000, "u", 1), (40, 1400, "u", 0), (60, 3000, "r", 1)
gower = lambda a, b: (F(abs(a[0] - b[0]), 40) + F(abs(a[1] - b[1]), 2000) + (a[2] != b[2]) + (a[3] != b[3])) / 4  # noqa: E731
assert (gower(ana, beto), gower(ana, carla), gower(beto, carla)) == (F(17, 40), F(3, 4), F(33, 40))
cerca((3 / 12 + 0 + 1) / 3, .417, .001), cerca(1.2 / 4, .3)
cerca(5000 / 84000, .06, .001)
comprueba("mezcla-distancia", 5 / 12, 1.2 / 4)

# Ward: el método completo, uniendo siempre el par más barato
grupos, costos = [[1], [2], [4], [9]], []
while len(grupos) > 1:
    c, i, j = min((sc(a + b) - sc(a) - sc(b), i, j) for i, a in enumerate(grupos) for j, b in enumerate(grupos) if i < j)
    a, b = grupos[i], grupos[j]
    assert c == F(len(a) * len(b), len(a) + len(b)) * (prom(a) - prom(b)) ** 2
    costos.append(c)
    grupos = [g for k, g in enumerate(grupos) if k not in (i, j)] + [a + b]
assert costos == [F(1, 2), F(25, 6), F(100, 3)] and sum(costos) == sc([1, 2, 4, 9]) == 38
assert F(6 * 3, 9) * 36 == 72 and 100 - 2 - 5 - 13 == 80 and F(50 * 50, 100) == 25
comprueba("arbol-grupos", F(6 * 3, 9) * 36, 100 - 2 - 5 - 13)

# Silueta (la tabla sale de R, semilla 1; ver el código de la ficha)
assert F(5 - 2, 5) == F(3, 5)
assert [a - b for a, b in zip((400, 220, 90, 80), (220, 90, 80, 74))] == [180, 130, 10, 6]
comprueba("cuantos-grupos", F(3, 5), 3)

# Jaccard
J = lambda a, b, c: F(c, a + b - c)  # noqa: E731
assert J(100, 110, 84) == F(2, 3) == J(60, 50, 44) and J(200, 200, 100) == F(1, 3)
comprueba("grupos-estables", J(60, 50, 44), J(200, 200, 100))

# Perfiles
tam = (40, 35, 25)
assert [sum(t * v for t, v in zip(tam, f)) / F(100) for f in ((70, 40, 20), (10, 30, 64), (55, 52, 57))] == [47, F(61, 2), F(1089, 20)]
cerca(100 * 70 / 47, 149, .5), cerca(100 * 36 / 24, 150)
assert F(6, 10) * 30 + F(4, 10) * 55 == 40
comprueba("describir-grupos", 100 * 36 / 24, .6 * 30 + .4 * 55)

# Mahalanobis
D2 = lambda a, b, r: (a * a - 2 * r * a * b + b * b) / (1 - r * r)  # noqa: E731
r = F(8, 10)
assert D2(F(3, 2), F(-3, 2), r) == F(45, 2) and D2(2, 2, r) == F(40, 9)
assert D2(1, -1, F(6, 10)) == 5 and D2(3, 4, 0) == 25
for a, b, q in ((F(1), F(3), F(1, 3)), (F(-2), F(5), F(-1, 2)), (F(3), F(3), F(9, 10))):
    assert D2(a, b, q) == (a + b) ** 2 / (2 * (1 + q)) + (a - b) ** 2 / (2 * (1 - q))
    assert D2(a, a, q) == 2 * a * a / (1 + q)
cerca(3 / sqrt(.4), 4.74, .005), cerca(exp(-9.21 / 2), .01, .0001), cerca(sqrt(3.6 / .4), 3, 1e-9)
comprueba("mahalanobis", D2(1, -1, F(6, 10)), D2(3, 4, 0), 5000 / 100)

# Escalamiento clásico
d2 = [[0, 9, 16], [9, 0, 25], [16, 25, 0]]
fila = [prom(f) for f in d2]
tot = prom(fila)
B = [[-(d2[i][j] - fila[i] - fila[j] + tot) / 2 for j in range(3)] for i in range(3)]
P = [(0, 0), (3, 0), (0, 4)]
cx, cy = prom([p[0] for p in P]), prom([p[1] for p in P])
Q = [(p[0] - cx, p[1] - cy) for p in P]
assert B == [[a[0] * b[0] + a[1] * b[1] for b in Q] for a in Q]
for v, w in zip((B[0][0], B[0][1], B[0][2], B[1][1], B[1][2], B[2][2]), (2.78, -.22, -2.56, 5.78, -5.56, 8.11)):
    cerca(float(v), w, .005)
cerca(float(fila[0]), 8.33, .005), cerca(float(fila[1]), 11.33, .005), cerca(float(tot), 11.11, .005)
M = [(.66, 1.53), (2.15, -1.07), (-2.81, -.46)]
for (i, j), d in {(0, 1): 3, (0, 2): 4, (1, 2): 5}.items():
    cerca(hypot(M[i][0] - M[j][0], M[i][1] - M[j][1]), d, .02)
assert 30 - F(40, 2) == 10 and F(2, 3) - F(1, 3) == F(1, 3)
comprueba("mapa-distancias", 30 - 40 / 2, 100 * (50 + 30) / 100)

# Correspondencias múltiples
ben = [(F(5, 4) * (F(v, 100) - F(1, 5))) ** 2 for v in (40, 30, 22)]
assert ben == [F(1, 16), F(1, 64), F(1, 1600)] and F(15, 5) - 1 == 2
cerca(float(sum(ben)), .0787, .0001), cerca(float(100 * ben[0] / sum(ben)), 79, .5), cerca(float(100 * ben[1] / sum(ben)), 20, .5)
assert F(24, 6) - 1 == 3 and sum(v > F(1, 8) for v in (F(31, 100), F(19, 100), F(13, 100), F(12, 100), F(10, 100))) == 3
comprueba("correspondencias-multiples", F(24, 6) - 1, 3)

# Mapas de t-SNE y UMAP: sin cuentas, el 0.15 sale del código de R
comprueba("mapa-enganoso")

# Discriminante
def lda(a, b, q):
    u, v = (a - q * b) / (1 - q * q), (b - q * a) / (1 - q * q)
    assert u + q * v == a and q * u + v == b and u * a + v * b == D2(a, b, q)
    return u, v, u * a + v * b


w1, w2, dd = lda(F(1), F(0), F(6, 10))
assert (w1, w2, dd) == (F(25, 16), F(-15, 16), F(25, 16))
sep = lambda u, v, a, b, q: float(u * a + v * b) / sqrt(float(u * u + 2 * q * u * v + v * v))  # noqa: E731
assert all(sep(F(cos(k / 50)), F(sin(k / 50)), 1, 0, F(6, 10)) <= 1.25 + 1e-9 for k in range(158))
cerca(100 * cola(.625), 26.6, .05), cerca(100 * cola(.5), 30.9, .05), cerca(100 * cola(1), 15.9, .05)
assert w1 * F(8, 10) + w2 == F(5, 16) and F(5, 16) < dd / 2
cerca(sqrt(.6 ** 2 + .8 ** 2), 1), cerca(95 * cola(.625), 25, .5), cerca(5 * (1 - cola(.625)), 4, .5)
assert lda(F(1), F(6, 10), F(6, 10))[1:] == (0, 1)
comprueba("discriminante", 100 * cola(1), sqrt(.6 ** 2 + .8 ** 2))

# Número de factores (los cortes al azar salen de R)
eig, azar = (2.6, 1.1, .8, .6, .5, .4), (1.34, 1.19, 1.09, 1, .93, .85)
cerca(sum(eig), 6, 1e-9)
assert eig[0] > azar[0] and eig[1] < azar[1] and sum(v > 1 for v in eig) == 2
assert [a > b for a, b in zip((3.1, 1.6, 1.2), (1.5, 1.3, 1.25))] == [True, True, False]
cerca(3.2 / 8, .4)
comprueba("cuantos-factores", 2, 100 * 3.2 / 8)

# Rotación
L = [(.8, .1), (.7, 0), (.1, .8), (0, .7)]
G = [((a - b) / sqrt(2), (a + b) / sqrt(2)) for a, b in L]
for g, e in zip(G, ((.495, .636), (.495, .495), (-.495, .636), (-.495, .495))):
    cerca(g[0], e[0], .001), cerca(g[1], e[1], .001)
for x in (L, G):
    cerca(x[0][0] ** 2 + x[0][1] ** 2, .65, 1e-9), cerca(x[0][0] * x[1][0] + x[0][1] * x[1][1], .56, 1e-9)
cerca(.6 ** 2 + .3 ** 2, .45, 1e-9), cerca(sqrt(.45 - .65 ** 2), .17, .005), cerca(.8 * .7 + .1 * .2, .58, 1e-9)
comprueba("girar-factores", .6 ** 2 + .3 ** 2, .8 * .7 + .1 * .2)

# Policórica
cerca((200 ** 2 - 100 ** 2) / 300 ** 2, 1 / 3), cerca(sin(2 * pi * (1 / 3 - 1 / 4)), .5, 1e-9)
assert F(150 ** 2 - 50 ** 2, 200 ** 2) == F(1, 2)
cerca(sin(2 * pi * (.375 - .25)), .707, .001)
cerca(.25 + asin(.5) / (2 * pi), 1 / 3, 1e-9)
comprueba("policorica", F(150 ** 2 - 50 ** 2, 200 ** 2), 100 * .5 * .5)
