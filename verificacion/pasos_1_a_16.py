"""Rehace las cuentas con números que acompañan a los pasos de las demostraciones, capítulos 1 a 8 y 13 a 16."""

import statistics as st
from fractions import Fraction as F
from itertools import combinations
from math import log, sqrt

from comun import Phi, cerca

v1, vp, m = st.variance, st.pvariance, st.mean


def c(a, b, t=0.006):
    cerca(float(a), float(b), t)


y = [5, 6, 6, 8]
d = [abs(sum(y[i] for i in s) - (sum(y) - sum(y[i] for i in s))) / 2 for s in combinations(range(4), 2)]
ps = sorted(sum(e >= x - 1e-9 for e in d) / 6 for x in d)
c(sum(p <= 0.7 for p in ps), 4)
c(2 * sqrt(2), 2.83)
c(7.84 / 2.83, 2.77)
c(2.8 * 2.01, 5.6, 0.05)
c(7.84 * 0.49 / 0.01, 384, 0.5)
c(98 / sqrt(600), 4)
L = lambda p: p**2 * (1 - p) ** 2
c(L(0.5), 0.0625, 1e-4)
c(L(0.25), 0.0352, 1e-4)
c(L(0.5) / L(0.25), 1.78)
c(log(2), 0.69)
Y = [2, 4, 6, 8]
pr = [m(s) for s in combinations(Y, 2)]
c(vp(pr), 10 / 6)
c(vp([m([a, b]) for a in (2, 4) for b in (6, 8)]), 0.5)
c((6 * 4 + 2 * 8) / 8, 5)
c(0.25 * 2, 0.5)
c((20 - 2 * 4) / 20, 0.6)
c(2 * 8 / (20 / 3), 2.4)
T = [40, 30, 20, 10]
p = [0.4, 0.3, 0.2, 0.1]
mu = [12, 13, 14, 15]
c(sum(a * b for a, b in zip(p, mu)), 13)
c(sum(a * (b - 13) ** 2 for a, b in zip(p, mu)), 1)
c(sum(a * 10 / 5 * (1 - 5 / t) for a, t in zip(p, T)), 1.6)
c(2.6 / 4, 0.65)
c(100 * 4 / 50, 8)
c(0.04 / (0.25 * 0.02), 8)
c(1.96 / sqrt(2.6), 1.22)
c(2 * (1 - Phi(1.96 / sqrt(2.6))), 0.22)
c(1 + 0.9 - 1, 0.9)
# ultimo
z = [(a - b) ** 2 / 4 for a in (2, 4) for b in (6, 8)]
c(m(z), 4.5)
c(vp([m([a, b]) for a in (2, 4) for b in (6, 8)]), 0.5)
c(v1([4, 6]) / 2, 1)
c(v1([10, 16]) / 2, 9)
c(sqrt(2.5), 1.58)
w = [18, 25, 21, 30, 26]
j = [m(w[:i] + w[i + 1 :]) - m(w) for i in range(5)]
c(sum(x * x for x in j), 5.375)
c(v1(w), 21.5)
c(0.8 * 5.375, 4.3)
c(v1([18, 25]), 24.5)
c(m([(a * 3.5 + b * 4.5) ** 2 for a in (1, -1) for b in (1, -1)]), 32.5)
c(0.8 * 21.5 / 4, 4.3)
f = [0.9, 0.7, 0.5, 0.3]
h = lambda I: sum(f[i] * Y[i] for i in I) / sum(f[i] for i in I)
c(h(range(4)), 4.17)
c(h([0, 1]), 2.875)
c(h([2, 3]), 6.75)
c(0.5 * (h([0, 1]) - 3) + 0.5 * (h([2, 3]) - 7), -0.19)
n = [40, 20, 30, 10]
W = [6, 12, 9, 15]
V = [9, 6, 5, 27]
X = [(1, 1, 0), (1, 1, 1), (1, 0, 0), (1, 0, 1)]
for u in (W, V):
    assert [sum(a * b * x[k] for a, b, x in zip(n, u, X)) for k in range(3)] == [900, 480, 390]
D = lambda u: sum(a * (b - 9) ** 2 / 9 for a, b in zip(n, u))
c(D(W), 100)
c(D(V), 433, 0.5)
c(sum(a * (b - e) ** 2 / 9 for a, b, e in zip(n, V, W)), 333, 0.5)
assert [a * (b - e) * (e - 9) / 9 for a, b, e in zip(n, V, W)] == [-40, -40, 0, 80]
c(18 / 4, 4.5)
c(12 - 2 + 2 + 3, 15)
c(4 * 100 / 100 * 0.25, 1)
c(F(1) - F(2, 3) - 1 + F(1, 2), F(-1, 6))
c(0.25 * 60 / (0.25 * 0.4), 150)
c(0.5 * 2 + 0.5 * 4, 3)
c(0.8 * 2 + 0.2 * 4, 2.4)
c((80 * 30 + 20 * 50) / 100, 34)
c((80 * 1.25 * 30 + 20 * 5 * 50) / 200, 40)
c(2 * 10000 / 50, 400)
c(8 * 10000 / 50, 1600)
c(5 / (sqrt(2) * sqrt(14)), 0.945, 0.0006)
e = [-1, -2, 3]
x = [1, 2, 3]
t = 4 / 14
c(sum((a - t * b) ** 2 for a, b in zip(e, x)), 12.86)
c(v1([1, 2, 6]) ** 0.5, 2.65)
c(sum(a * b for a, b in zip([-1, 0, 1], [-2, -1, 3])) / 2, 2.5)
A = [[100, 60, 30], [60, 60, 20], [30, 20, 30]]
assert [sum(a * b for a, b in zip(r, (0, -3, 6))) for r in A] == [0, -60, 120]
c(21 - 2 * 2 / 24, 20.83)
c(120 + 5, 125)
c(125 / (21 - 4 / 24), 6)
# Álgebra: combinaciones, matrices, proyección, rango, núcleo y varianza de una combinación
por = lambda M, v: [sum(a * b for a, b in zip(r, v)) for r in M]
assert por([[2, -1], [1, 1]], (1, 1.5)) == [0.5, 2.5] and por([[2, -1], [1, 1]], (3, 2)) == [4, 5] and por([[2, -1], [1, 1]], (6, 4)) == [8, 10]
assert [a + b for a, b in zip((-3, 0, 3), (1, -2, 1))] == [-2, -2, 4] == [v - 8 for v in (6, 6, 12)]
assert por([[4, 2, 2], [2, 2, 0], [2, 0, 2]], (1, -1, -1)) == [0, 0, 0]
assert [por([[1, 1, 0], [1, 0, 1]], b) for b in ((20, -8, 0), (32, -20, -12))] == [[12, 20], [12, 20]]
assert por([[5, 3], [3, 5]], (1, 1)) == [8, 8] and sum(a * b for a, b in zip((1, -1), por([[5, 3], [3, 5]], (1, -1)))) == 4
assert por([[1, 1, 1]], (-1, 1, 0)) == por([[1, 1, 1]], (-1, 0, 1)) == [0] and 2 * -3 + 6 * 1 == 0
print("Pasos de las demostraciones, capítulos 1 a 8 y 13 a 16: las cuentas con números, sin diferencias.")
