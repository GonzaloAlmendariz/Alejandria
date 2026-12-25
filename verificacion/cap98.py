"""Capítulo 98: diseño de experimentos."""
from fractions import Fraction as F
from itertools import combinations, product
from math import comb, sqrt

from comun import *  # noqa: F403

prom = lambda x: F(sum(x), len(x))  # noqa: E731
var = lambda x: F(sum((F(v) - prom(x)) ** 2 for v in x), len(x) - 1)  # noqa: E731

# Unidad: ocho oficinas
nuevo, antes = (11, 12, 14, 15), (14, 15, 17, 18)
assert prom(nuevo) == 13 and prom(antes) == 16
ee = sqrt((var(nuevo) + var(antes)) / 4)
cerca(ee, 1.29, 0.005), cerca(-3 - 2.447 * ee, -6.2, 0.05), cerca(-3 + 2.447 * ee, 0.2, 0.05), cerca(1.96 * 8 * sqrt(2 / 200), 1.6, 0.05)
assert var((70, 74, 78)) == 16 and var((64, 66, 68)) == 4
comprueba("unidad-experimento", 12, sqrt(F(16, 3) + F(4, 3)))

# Bloques: el reparto de la variación
Y = ((5, 5, 8), (7, 10, 13), (12, 15, 15), (16, 18, 20))
k, b, G = 3, 4, prom(sum(Y, ()))
ver, blo = [prom([f[i] for f in Y]) for i in range(k)], [prom(f) for f in Y]
sv, sb = b * sum((v - G) ** 2 for v in ver), k * sum((v - G) ** 2 for v in blo)
sr = sum((Y[j][i] - ver[i] - blo[j] + G) ** 2 for i in range(k) for j in range(b))
assert ver == [10, 12, 14] and blo == [6, 10, 14, 18] and (sv, sb, sr) == (32, 240, 6)
assert sum((v - G) ** 2 for v in sum(Y, ())) == 278 == sv + sb + sr
assert (sv / 2) / (sr / 6) == 16 and [f[2] - f[0] for f in Y] == [3, 6, 3, 4]
cerca(F(246, 9), 27.3, 0.05), cerca(F(16) / F(246, 9), 0.6, 0.05), cerca(4 - 2.447 * sqrt(0.5), 2.3, 0.05), cerca(4 + 2.447 * sqrt(0.5), 5.7, 0.05)
# Con dos versiones, la prueba pareada
D = [f[2] - f[0] for f in Y]
g2 = prom([f[0] for f in Y] + [f[2] for f in Y])
resto2 = sum((f[i] - prom([h[i] for h in Y]) - prom((f[0], f[2])) + g2) ** 2 for f in Y for i in (0, 2))
assert resto2 == sum((d - prom(D)) ** 2 for d in D) / 2 and 2 * (resto2 / 3) / 4 == var(D) / 4
comprueba("bloques", 4 * 5, sqrt(2 * 36 / 16))

# Cuadrado latino
L = ("ABC", "BCA", "CAB")
V = {(i, j): 20 + 4 * (i - 1) + 2 * (j - 1) + 3 * ("ABC".index(L[i][j]) - 1) for i in range(3) for j in range(3)}
assert [V[c] for c in sorted(V)] == [11, 16, 21, 18, 23, 19, 25, 21, 26]
assert all(len(set(f)) == 3 for f in L) and all(len({f[j] for f in L}) == 3 for j in range(3))
assert [prom([V[c] for c in V if L[c[0]][c[1]] == x]) for x in "ABC"] == [17, 20, 23] and 6 + 4 == 10
assert [(q - 1) * (q - 2) for q in (3, 4, 5)] == [2, 6, 12]
comprueba("cuadrado-latino", 5 * 5, prom((40, 46, 52)) - 43)

# Bloques incompletos: el reparto de siete platos
B7 = [(1, 2, 4), (2, 3, 5), (3, 4, 6), (4, 5, 7), (5, 6, 1), (6, 7, 2), (7, 1, 3)]
assert all(sum(x in p and y in p for p in B7) == 1 for x, y in combinations(range(1, 8), 2))
assert all(sum(x in p for p in B7) == 3 for x in range(1, 8))
assert prom((6, 1)) == 3.5 and prom((8, 7)) == 7.5 and prom((5, 9)) == 7 and (8 - 6) + (9 - 7) == 5 - 1
comprueba("bloques-incompletos", F(5 * 2, 5), F(6 * 5, 3))

# Un cambio a la vez
assert 18 + 3 + 5 == 26 and 106 - 26 == 80 and F(106, 18) > 5
comprueba("uno-a-la-vez", 5 * 500, 31 - (12 + 3 + 5))

# Tres cambios en dos niveles
y = {(-1, -1, -1): 23, (1, -1, -1): 25, (-1, 1, -1): 25, (1, 1, -1): 27, (-1, -1, 1): 31, (1, -1, 1): 37, (-1, 1, 1): 33, (1, 1, 1): 39}


def efecto(datos, signo):
    mas, menos = [v for c, v in datos.items() if signo(c) > 0], [v for c, v in datos.items() if signo(c) < 0]
    return prom(mas) - prom(menos)


A, Bb, Cc = (lambda c: c[0]), (lambda c: c[1]), (lambda c: c[2])
assert [efecto(y, s) for s in (A, Bb, Cc, lambda c: c[0] * c[2])] == [4, 2, 10, 2]
assert efecto(y, lambda c: c[0] * c[1]) == efecto(y, lambda c: c[1] * c[2]) == efecto(y, lambda c: c[0] * c[1] * c[2]) == 0
e = 100 * sqrt(4 * 0.21 / 6400)
cerca(e, 1.15, 0.005), cerca(4 - 1.96 * e, 1.8, 0.05), cerca(4 + 1.96 * e, 6.2, 0.06), cerca(2 - 1.96 * e, -0.2, 0.06), cerca(10 + 1.96 * e, 12.2, 0.06)
assert all(sum(c[0] * c[2] for c in y) == 0 and sum(c[0] * c[0] * c[2] for c in y) == 0 for _ in (0,))
comprueba("dos-niveles", 2 ** 5, F(16 + 22, 2) - F(10 + 12, 2))

# Media fracción: B sale con A·C
mitad = {c: v for c, v in y.items() if c[0] * c[1] * c[2] == 1}
assert sorted(mitad.values()) == [25, 25, 31, 39] and [efecto(mitad, s) for s in (A, Bb, Cc)] == [4, 4, 10]
assert all(c[1] == c[0] * c[2] for c in mitad)
# Mitad de cuatro, cinco y seis cambios, y siete en ocho: el número menor de cambios que se confunden con uno solo
corta = lambda q, gen: min(sum(p) - 1 for p in product((0, 1), repeat=q) if sum(p) and all(  # noqa: E731
    s == 1 for s in {(-1) ** sum((1 - v) // 2 * u for v, u in zip(c, p)) for c in gen}))
media = lambda q: [c for c in product((1, -1), repeat=q) if (-1) ** sum(v < 0 for v in c) == 1]  # noqa: E731
assert [corta(q, media(q)) for q in (3, 4, 5, 6)] == [2, 3, 4, 5]
siete = [(a, b_, c, a * b_, a * c, b_ * c, a * b_ * c) for a, b_, c in product((1, -1), repeat=3)]
assert corta(7, siete) == 2 and len(set(siete)) == 8
comprueba("fraccion", 2 ** 6 // 2, 1 + 5)

# Punto central
esq, cen = (20, 28, 30, 38), (34, 35, 37, 38)
s = sqrt(var(cen))
assert prom(esq) == 29 and prom(cen) == 36
cerca(s, 1.83, 0.005), cerca(7 / (s * sqrt(0.5)), 5.4, 0.05)
comprueba("punto-central", prom((47, 48, 49)) - prom((40, 46, 50, 56)), 3 * sqrt(1 / 8 + 1 / 4))

# Mejor punto
f = lambda x: 54 + 8 * x - 6 * x * x  # noqa: E731
assert [f(x) for x in (-1, 0, 1)] == [40, 54, 56]
cerca(20 + 10 * F(8, 12), 26.7, 0.05), cerca(f(F(2, 3)), 56.7, 0.05), cerca(f(0.4), 56.2, 0.05)
comprueba("mejor-punto", F(6, 4), 80 + 30 * 0.4)

# Dos tamaños de unidad
a1, a2, n1, n2 = (70, 62, 78, 66), (74, 67, 81, 70), (64, 72, 58, 66), (67, 77, 62, 70)
D1, D2 = [q - p for p, q in zip(a1, a2)], [q - p for p, q in zip(n1, n2)]
assert D1 + D2 == [4, 5, 3, 4, 3, 5, 4, 4] and prom(a1 + a2) == 71 and prom(n1 + n2) == 67
O1, O2 = [F(p + q, 2) for p, q in zip(a1, a2)], [F(p + q, 2) for p, q in zip(n1, n2)]
cerca(2.447 * sqrt((var(D1) + var(D2)) / 2 / 8), 0.7, 0.05), cerca(2.447 * sqrt((var(O1) + var(O2)) / 4), 10.8, 0.05)
cerca(16 / ((var(O1) + var(O2)) / 4), 0.82, 0.005), cerca(16 / ((var(D1) + var(D2)) / 2 / 8), 192, 0.5)
comprueba("dos-unidades", 10, 6 / sqrt(9))

# Contrastes
m, C3 = (50, 55, 57, 60), ((-1, F(1, 3), F(1, 3), F(1, 3)), (0, F(-1, 2), F(-1, 2), 1), (0, -1, 1, 0))
Ls = [sum(p * q for p, q in zip(c, m)) for c in C3]
ees = [10 * sqrt(sum(v * v for v in c) / 25) for c in C3]
scs = [l * l / (sum(F(v) ** 2 for v in c) / 25) for l, c in zip(Ls, C3)]
for v, w in zip(Ls + ees + scs + [l / q for l, q in zip(Ls, ees)], (7.33, 4, 2, 2.31, 2.45, 2.83, 1008, 267, 50, 3.18, 1.63, 0.71)):
    cerca(v, w, 0.5 if w > 40 else 0.006)
assert all(sum(p * q for p, q in zip(c, d)) == 0 for c, d in combinations(C3, 2))
assert sum(scs) == 25 * sum((v - prom(m)) ** 2 for v in m) == 1325
cerca(Ls[0] - 1.985 * ees[0], 2.7, 0.06), cerca(Ls[0] + 1.985 * ees[0], 11.9, 0.06)
assert F(24 * 2, 20) == F(24, 10)
comprueba("contrastes", -30 - 12 + 15 + 51, 12 * sqrt(1.5 / 50))

# Repetir y reproducir
pm = [F(1010, 10), F(1014, 10), F(1006, 10), F(1010, 10)]
per = float(var(pm)) - 0.16 / 20
cerca(var(pm), 0.107, 0.0005), cerca(per, 0.099, 0.0005), cerca(sqrt(0.16 + per), 0.51, 0.005), cerca(100 * 0.259 / 16.259, 1.6, 0.05)
cerca(sqrt(25 / 2), 3.54, 0.005)
comprueba("repetir-reproducir", sqrt(0.36 + 0.64), sqrt(16 + 9 / 2))

# A ciegas
cerca(100 * 0.23 / 0.34, 68, 0.5), cerca(1.96 * sqrt(200) / 2, 14, 0.2)
cerca(2 * sum(comb(200, j) for j in range(110, 201)) / 2 ** 200, 0.18, 0.005)
comprueba("medir-a-ciegas", F(100 * (5 - 4), 4), 110 - 100)
