"""Rehace las cuentas con números que acompañan a los pasos de las demostraciones, capítulos 9 a 12 y 17 a 20."""
from fractions import Fraction as F
from itertools import combinations
from math import exp, log, prod, sqrt

from comun import Phi, cerca, media

y4 = [F(2), F(4), F(6), F(8)]
pares = list(combinations(y4, 2))
logit = lambda p: log(p / (1 - p))
FL = lambda t: 1 / (1 + exp(-t))

# Capítulo 9
cerca(5**2 + 1.5**2, 27.25), cerca(sqrt(27.25), 5.22, .005), cerca(1 + 39 * .03, 2.17), cerca(2000 / 2.17, 922, .5)
mayor = [max(p) for p in pares]
m = media(mayor)
assert (m, media([(v - m) ** 2 for v in mayor])) == (F(20, 3), F(20, 9)) and max(2, 4) - 5 == -1
cerca(4 - m, -2.67, .005), cerca(m - 5, 1.67, .005)
cerca(5 / 2.04, 2.45, .005), cerca(Phi(1.96 - 5 / 2.04) - Phi(-1.96 - 5 / 2.04), .31, .005), cerca(1.96 - 2.45, -.49), cerca(-1.96 - 2.45, -4.41)
V = media([(media(p) - 5) ** 2 for p in pares])
k = 25 / (25 + V)
assert V == F(5, 3) and k * k * V + (1 - k) ** 2 * 25 == V * k
cerca(k, .94, .005), cerca(V * k, 1.56, .005)
assert F(6, 6 + 4) == F(3, 5)
cerca(.8 / 1.4, .57, .005)
R = [0, 0, 1, 1]
assert media([r * v for r, v in zip(R, y4)]) - F(1, 2) * 5 == 1 == F(1, 2) * (7 - 5)
ro2 = [(media(p) - 5) ** 2 / 5 for p in pares]
assert sorted(media(p) - 5 for p in pares) == [-2, -1, 0, 0, 1, 2] and sorted(ro2) == [0, 0, F(1, 5), F(1, 5), F(4, 5), F(4, 5)] and media(ro2) == F(1, 3)
assert 50**2 / 12.5**2 == 16
ecm = lambda la: (1 - la) ** 2 * 6.25 + la**2 * 16.25
cerca(ecm(.5), 5.625), cerca(sqrt(5.625), 2.37, .005)
assert 16 + .25 + 6.25 == 22.5 and 80**2 / 400 == 16 and 48**2 / 400 == 5.76

# Capítulo 10
u, v = [-1, 0, 1], [-1, -2, 3]
assert [b - 2 * a - 1 for a, b in zip(u, v)] == [0, -3, 0] and sum((b - 2 * a) ** 2 for a, b in zip(u, v)) + 3 == 9
assert (3 - 4) ** 2 + (7 - 4) ** 2 == 10 == 4 + 4 + 2 * (5 - 4) ** 2
assert sum(b * b for b in v) == 14
cerca(16 / 28, .571, .0005), cerca(6 / 14, .429, .0005), cerca(16 / 28 + 6 / 14, 1)
x, g, z = [6, 10, 10, 14], [16, 20, 28, 32], [0, 0, 1, 1]
e = [b - 4 - 2 * a for a, b in zip(x, g)]
assert e == [0, -4, 4, 0] and sum(a * b for a, b in zip(e, x)) == 0
P = lambda w: F(sum((a - 10) * b for a, b in zip(x, w)), sum((a - 10) ** 2 for a in x))
assert P(g) == 2 and P([1] * 4) == 0 and P(x) == 1 and P(z) == F(1, 8) and P([1, 0, 0, -3]) == F(-1, 2) and 1 + 8 * P(z) + F(-1, 2) == F(3, 2)
t = [a - (8 if c == 0 else 12) for a, c in zip(x, z)]
assert t == [-2, 2, -2, 2] and [a * b for a, b in zip(t, x)] == [-12, 20, -20, 28] and sum(a * b for a, b in zip(t, x)) == 16 == sum(a * a for a in t)
assert [sum((a - c) ** 2 for a in (10, 14)) for c in (12, 11, 13)] == [8, 10, 10]
assert 1 + 8 * .125 == 2

# Capítulos 11 y 12
assert F(-1 * 1 + 0 * -2 + 1 * 3, 2) == 1 and F(1 * 1 + 0 + 1 * 9, 4) == F(5, 2)
cerca(40 * .81, 32.4), cerca(360 * .01, 3.6), cerca(40 * 360 / 400, 36), cerca(39 * 9 / 1600, .219, .0005), cerca(9 / 40, .225)
assert -2 - 1 == -3 and 0 + 4 == 4
cruz = lambda w: sum(a * b for i, a in enumerate(w) for j, b in enumerate(w) if i != j)
cerca(2 + .2 * cruz([-1, -1]), 2.4), cerca(2 + .2 * cruz([-1, 1]), 1.6), cerca(4 + .2 * 4, 4.8), cerca(1.6 / 2, .8)
w, a, b = [1, 1, 2], [0, 1, 1], [1, 3, 5]
s = lambda *c: sum(F(p * prod(q)) for p, *q in zip(w, *c))
arriba, abajo = s(a, b) - s(a) * s(b) / s(), s(a, a) - s(a) ** 2 / s()
assert (s(a, b), s(a), s(b), s(), arriba, abajo) == (13, 3, 14, 4, F(5, 2), F(3, 4))
cerca(arriba / abajo, 3.33, .005)
cerca(logit(.5) - logit(.1), 2.197, .0005), cerca(exp(2.197), 9, .005)
cerca(FL(.2), .55, .0005), cerca(FL(-.6), .35, .005)
cortes = [-1.5, -.4, .6, 2]
pasa = [FL(-c) for c in cortes]
for p, q in zip(pasa, (.82, .60, .35, .12)):
    cerca(p, q, .005)
cerca(1 + sum(pasa), 2.89, .005), cerca(1 + sum(FL(.8 - c) for c in cortes), 3.46, .005)
cerca(.25 * 1.8 + .25, .7), cerca(1 / 2.8, .357, .0005), cerca(1.8 / 2.8, .643, .0005)

# Capítulo 17
f = lambda t: 60 - 3 * t
assert (f(1), f(4), F(f(4) - f(1), 3)) == (57, 48, -3) and F(49 - 40, 6) == F(2 * 5 - 4 + 3, 6) == F(3, 2)
cerca((1 / 2.1 - .5) / .1, -.238, .0005), cerca((1 / 2.01 - .5) / .01, -.2488, .00005)
cerca((sqrt(4.1) - 2) / .1, .2485, .00005), cerca((sqrt(4.01) - 2) / .01, .2498, .00005)
cerca(196 * .5, 98), cerca(-98 / (2 * 400 * 20), -.0061, .00005)
cerca(3.1**2, 9.61), cerca(9 + 6 * .1, 9.6), cerca(3.01**2 - 9 - .06, .0001)
assert F(1, 4) - F(1, 5) == F(1, 20) and F(1, 16) / F(1, 20) == F(5, 4)
suma = lambda c: sum((float(q) - c) ** 2 for q in y4)
pend = lambda c: -2 * (20 - 4 * c)
assert suma(6) == 24 and [pend(c) for c in (4, 5, 6)] == [-8, 0, 8]
cerca(suma(5.9), 23.24)
gp = lambda n: -81 / n**2 + 1
assert gp(9) == 0
cerca(gp(8), -.27, .005), cerca(gp(10), .19)
h = lambda p, q, r=0: 500 + 80 * p + 20 * q + r * p * q
assert h(11, 28) - h(10, 30) == 40 == 80 + 20 * -2 and h(11, 31, 1.5) - h(10, 30, 1.5) == 161.5 and 80 + 1.5 * 30 == 125 and 20 + 1.5 * 10 == 35
assert 80 + 1.5 * 20 == 110 and 80 + 1.5 * 40 == 140
W = [(F(2, 3) * 4, 10), (F(1, 3) * 16, 40)]
var = lambda n1, n2: float(W[0][0] ** 2 / n1 + W[1][0] ** 2 / n2)
for (q, c) in W:
    cerca(q * q / (3600 * c), .0002, .00001)
assert W[0][0] ** 2 / 10 == W[1][0] ** 2 / 40 and 100 * 10 + 50 * 40 == 3000 == 60 * 10 + 60 * 40
K = sum(float(q) * sqrt(c) for q, c in W)
cerca(W[0][0] ** 2 / 100, .071, .0005), cerca(W[1][0] ** 2 / 50, .569, .0005), cerca(var(100, 50), .640, .0005), cerca(var(60, 60), .593, .0005), cerca(K**2 / 3000, var(60, 60))
cerca(W[0][0] ** 2 / 60, .119, .0005), cerca(W[1][0] ** 2 / 60, .474, .0005), cerca(K, 42.16, .005), cerca(K**2 / 3000, .59259, .000005), cerca(K**2 / 3001, .59240, .000005)
cerca(.75 * 100**-2.5, .0000075), cerca(110**-.5, .09535, .000005), cerca(110**-.5 - .095, .00035, .000005), cerca(.5 * .0000075 * 100, .00038, .000006)
cerca(1 / 11, .0909, .00005), cerca(.1 - .0005 * 21, .0895)
cerca(logit(.32), -.754, .0005), cerca(logit(.3) + .02 / .21, -.752, .0005), cerca(logit(.3), -.847, .0005)
cerca(6.5 / 10.5, .619, .0005), cerca(.6 + (.5 - .6 * .5) / 10, .62)
cerca((3.02**2 - 9) / .01, 12.04), cerca(log(2.01), .6981, .00005), cerca(log(2), .6931, .00005), cerca((log(2.01) - log(2)) / .01, .499, .0005)
assert log(2) < 1 and log(.5) < -.5

# Capítulo 18
Fm = lambda t: 6 * t * t - t**3
r = lambda t: 12 * t - 3 * t * t
assert Fm(1.5) - Fm(1) == 5.125 and r(1) * .5 == 4.5 and [r(i) for i in range(4)] == [0, 9, 12, 9] and Fm(4) == 32 == 96 - 64
cerca(.05 / 60, .0008, .00005), cerca(.05 * 2, .1), cerca(.8**2 - .5**2, .39), cerca((.51**2 - .25) / .01, 1.01), cerca(sqrt(.81), .9)
gini = lambda q: sum(abs(i - j) for i in q for j in q) / (2 * len(q) ** 2 * media(q))
pen = [q / 5 for q in y4]
assert pen == [F(2, 5), F(4, 5), F(6, 5), F(8, 5)] and [sum(y4[: i + 1]) / 20 for i in range(4)] == [F(1, 10), F(3, 10), F(6, 10), 1]
assert [2 * i - 5 for i in range(1, 5)] == [-3, -1, 1, 3] and sum(q * (2 * i - 5) for i, q in enumerate(y4, 1)) == 20
assert gini(y4) == F(1, 4) and gini([q + 5 for q in y4]) == F(1, 8)

# Capítulo 19
assert all(L**2 - 10 * L + 16 == 0 for L in (8, 2)) and (5 - 8) + 3 == 0 and 4 * 3**2 == 36 == 10**2 - 4 * 16
C = [[1, .6, .3], [.6, 1, .3], [.3, .3, 1]]
cerca(sum(map(sum, C)) / 3, 1.8), cerca(1.82 + .78 + .40, 3), cerca(1.18 / 3, .39, .005)
q = [1.0, 1.0, 1.0]
for _ in range(200):
    q = [sum(a * b for a, b in zip(fila, q)) for fila in C]
    largo = sqrt(sum(a * a for a in q))
    q = [a / largo for a in q]
cerca(largo, 1.82, .005)

# Capítulo 20
assert 7 / .5 - 3 / .5 == 8 and suma(5) == 20
cerca(7 / .7 - 3 / .3, 0), cerca(7 - 5, 2), cerca(2 / 2.5, .8)
cerca(.6 / .6**2 + .4 / .4**2, 1 / .24), cerca(1 / .24, 4.17, .005)
cerca(58 / .6 - 42 / .4, -8.33, .005), cerca(-8.3333 / 416.67, -.02, .00001), cerca(1 / 416.7, .0024, .00001), cerca(sqrt(.0024), .049, .0005)
print("Pasos de las demostraciones, capítulos 9 a 12 y 17 a 20: las cuentas con números, sin diferencias.")
