"""Capítulo 27: comparación de grupos."""
from itertools import product
from math import exp, lgamma, log, pi
from random import Random
from statistics import NormalDist

from comun import *  # noqa: F403

N01 = NormalDist()


def simpson(f, a, b, n=4000):
    h = (b - a) / n
    return h / 3 * (f(a) + f(b) + sum((4 if i % 2 else 2) * f(a + i * h) for i in range(1, n)))


def busca(f, a, b):  # donde f, creciente, cruza el cero
    for _ in range(60):
        m = (a + b) / 2
        a, b = (a, m) if f(m) > 0 else (m, b)
    return (a + b) / 2


def cola_t(t, v):  # P(T > t)
    c = exp(lgamma((v + 1) / 2) - lgamma(v / 2)) / sqrt(v * pi)
    return .5 - simpson(lambda x: c * (1 + x * x / v) ** (-(v + 1) / 2), 0, t, 1000)


corte_t = lambda v: busca(lambda t: .025 - cola_t(t, v), 0, 15)
cola_f2 = lambda f, v: (1 + 2 * f / v) ** (-v / 2)  # con 2 grados arriba la F tiene cola exacta
Vm = lambda *x: S2(list(x))

# Dos medias. Casas
assert media([6, 8]) - media([2, 4]) == 4 and Vm(2, 4) == Vm(6, 8) == 2
cerca(sqrt(2 / 2 + 2 / 2), 1.41, .005), cerca(4 / sqrt(2), 2.83, .005)
assert (1 + 1) ** 2 / (1 / 1 + 1 / 1) == 2
a, b = F(100, 40), F(196, 60)
gl = (a + b) ** 2 / (a * a / 39 + b * b / 59)
ee = sqrt(a + b)
cerca(ee, 2.40, .005), cerca(5 / ee, 2.08, .005), cerca(gl, 97.5, .05), cerca(corte_t(float(gl)), 1.98, .005)
cerca(5 - corte_t(float(gl)) * ee, .23, .005), cerca(5 + corte_t(float(gl)) * ee, 9.77, .005)
cerca(2 * cola_t(5 / ee, float(gl)), .04, .005)
cerca(400 / 25 + 25 / 100, 16.25), cerca(sqrt(400 / 100 + 25 / 25), 2.24, .005), cerca(sqrt(16.25), 4.03, .005)
sp = F(24 * 400 + 99 * 25, 123)  # la conjunta de verdad, sin aproximar
real = sqrt(16.25)
cl = sqrt(sp * (F(1, 25) + F(1, 100)))
cerca(2 * (1 - N01.cdf(1.96 * cl / real)), .28, .01)
r, falsas, R = Random(3), 0, 6000  # y simulado, con la t clásica
for _ in range(R):
    x, y = [r.gauss(0, 20) for _ in range(25)], [r.gauss(0, 5) for _ in range(100)]
    mx, my = sum(x) / 25, sum(y) / 100
    c = (sum((v - mx) ** 2 for v in x) + sum((v - my) ** 2 for v in y)) / 123
    falsas += abs(mx - my) / sqrt(c * .05) > 1.979
cerca(falsas / R, .28, .02)
cerca(3 - sqrt(8), .17, .005), cerca(3 + sqrt(8), 5.83, .005)
cerca((1 / 60 + 1 / 40) / (2 / 50), 1.04, .005)
comprueba("dos-medias", sqrt(36 / 36 + 64 / 64), sqrt(16.25))

# Pareadas
an, de = [50, 62, 45, 70, 58, 66, 49, 60], [54, 65, 50, 71, 63, 70, 50, 65]
d = [y - x for x, y in zip(an, de)]
assert d == [4, 3, 5, 1, 5, 4, 1, 5] and media(d) == F(7, 2)
e = sqrt(S2(d) / 8)
cerca(sqrt(S2(d)), 1.69, .005), cerca(e, .60, .005), cerca(corte_t(7), 2.36, .006)
cerca(3.5 - corte_t(7) * e, 2.09, .005), cerca(3.5 + corte_t(7) * e, 4.91, .005)
u, v = S2(an) / 8, S2(de) / 8
e2, g2 = sqrt(u + v), float((u + v) ** 2 / (u * u / 7 + v * v / 7))
cerca(e2, 4.3, .05), cerca(3.5 - corte_t(g2) * e2, -5.8, .05), cerca(3.5 + corte_t(g2) * e2, 12.8, .05)
comprueba("pareadas", sqrt(2 * 100 * .3 / 50), F(18 ** 2, 42))

# Dos proporciones
p, q, n = .3, .2, 200
e = sqrt(p * (1 - p) / n + q * (1 - q) / n)
cerca(e, .043, .0005), cerca(.1 - 1.96 * e, .016, .0005), cerca(.1 + 1.96 * e, .184, .0005)
l = sqrt(.7 / 60 + .8 / 40)
cerca(l, .178, .0005), cerca(1.5 * exp(-1.96 * l), 1.06, .005), cerca(1.5 * exp(1.96 * l), 2.13, .005)
OR = lambda p, q: (p / (1 - p)) / (q / (1 - q))
l = sqrt(1 / 60 + 1 / 140 + 1 / 40 + 1 / 160)
cerca(OR(.3, .2), 1.71, .005), cerca(OR(.3, .2) * exp(-1.96 * l), 1.08, .005), cerca(OR(.3, .2) * exp(1.96 * l), 2.72, .005)
cerca(.3 / .7, .43, .005), cerca(OR(.03, .02), 1.52, .005), cerca(OR(.9, .6), 6), cerca(2 / 3, .67, .005)
z = .1 / sqrt(.25 * .75 * 2 / 200)
cerca(2 * (1 - N01.cdf(z)), .021, .0005)
for p, q in ((.3, .2), (.9, .6), (.1, .45)):
    cerca(OR(p, q), p / q * (1 - q) / (1 - p)), cerca(OR(1 - p, 1 - q), 1 / OR(p, q))
cerca(.7 / .8, .875), cerca(1 / 1.5, .667, .0005)
comprueba("dos-proporciones", F(12, 8), F(4), F(1) / F(2, 100))


# Wilson, buscando los valores reales que quedan a 1.96 errores
def wil(x, n, z=1.959964):
    p, f = x / n, lambda s: lambda r: (r - p) - s * z * sqrt(r * (1 - r) / n)
    return 100 * (busca(f(-1), 0, p) if x else 0), 100 * busca(f(1), p, 1)


for (x, n), (lo, hi) in {(2, 20): (2.8, 30.1), (0, 20): (0, 16.1), (6, 400): (.7, 3.2), (0, 50): (0, 7.1)}.items():
    m, M = wil(x, n)
    cerca(m, lo, .05), cerca(M, hi, .05)
cerca(10 - 196 * sqrt(.09 / 20), -3.1, .06), cerca(10 + 196 * sqrt(.09 / 20), 23.1, .06)
cerca(.97 ** 50, .2, .02)
comprueba("wilson", 384.16 / 53.8416, F(500, 40))

# Análisis de varianza
G = [[4, 6, 8], [8, 10, 12], [3, 5, 7]]
sce = sum(3 * (media(g) - 7) ** 2 for g in G)
scd = sum((v - media(g)) ** 2 for g in G for v in g)
assert (sce, scd) == (42, 24) and F(sce, 2) / F(scd, 6) == F(21, 4) and sum((v - 7) ** 2 for g in G for v in g) == 66
cerca(cola_f2(5.25, 6), .048, .0005), cerca(cola_f2(5.14, 6), .05, .0002), cerca(cola_f2(3.16, 57), .05, .0005), cerca(cola_f2(3.47, 21), .05, .0002)
r, fam, F1, amp = Random(8), 0, 0, []
for _ in range(20000):  # cuatro grupos iguales con muchos casos: seis comparaciones de a dos
    m = [r.gauss(0, 1) for _ in range(4)]
    fam += max(m) - min(m) > 1.96 * sqrt(2)
cerca(fam / 20000, .2, .015)
for _ in range(60000):  # rango de Tukey con 3 grupos y 6 grados
    m = [r.gauss(0, 1) for _ in range(3)]
    s = sqrt(sum(r.gauss(0, 1) ** 2 for _ in range(6)) / 6)
    amp.append((max(m) - min(m)) / s)
amp.sort()
cerca(amp[57000] * 2 / sqrt(3), 5.01, .1)
comprueba("anova", 20 * Vm(10, 12, 14) / 25, F(95))

# Tamaño del efecto
s = sqrt((39 * 100 + 59 * 196) / 98)
cerca(s, 12.56, .005), cerca(5 / s, .398, .0005), cerca(N01.cdf(5 / s / sqrt(2)), .61, .005), cerca(N01.cdf(5 / s), .65, .005), cerca(5 / s * (1 - 3 / 391), .395, .0005)
for dd, g, m in ((0, 50, 50), (.2, 56, 58), (.5, 64, 69), (.8, 71, 79)):
    cerca(100 * N01.cdf(dd / sqrt(2)), g, .5), cerca(100 * N01.cdf(dd), m, .5)
comprueba("tamano-efecto", F(6, 20), 2.5 * sqrt(2 / 50))

# Fisher
rep = [comb(11, 0) and comb(10, k) * comb(10, 11 - k) for k in range(11)]
assert rep[8:] == [5400, 450, 10] and sum(rep) == comb(20, 11) == 167960
cerca(F(5860, 167960), .0349, .00005), cerca(F(sum(x for x in rep if x <= rep[8]), 167960), .0698, .00005)
o = [[8, 2], [3, 7]]
x2 = sum((o[i][j] - 10 * [11, 9][j] / 20) ** 2 / (10 * [11, 9][j] / 20) for i in (0, 1) for j in (0, 1))
cerca(2 * (1 - N01.cdf(sqrt(x2))), .0246, .00005)
comprueba("fisher", F(12 * 13, 24), F(1, comb(8, 4)))

# Mann-Whitney
U = lambda a, b: sum(x > y for x, y in product(a, b))
assert U([3, 5, 9], [1, 2, 4]) == 8
ord_ = [U(c, [x for x in range(6) if x not in c]) for c in combinations(range(6), 3)]
assert len(ord_) == 20 and sum(x >= 8 for x in ord_) == 2 and sum(abs(x - 4.5) >= 3.5 for x in ord_) == 4 and sum(abs(x - 4.5) >= 4.5 for x in ord_) == 2
comprueba("mann-whitney", F(U([4, 6, 7], [3, 5, 8]), 9), F(1200, 2000))

# Permutación
y = [9, 12, 15, 5, 7, 10]
D = [F(sum(y[i] for i in c), 3) - F(sum(y) - sum(y[i] for i in c), 3) for c in combinations(range(6), 3)]
cerca(D[0], 4.67, .005)
assert len(D) == 20 and sum(x >= D[0] for x in D) == 2 and sum(abs(x) >= D[0] for x in D) == 4 and comb(20, 10) == 184756
comprueba("permutacion", F(1, 70), F(180, 10000))

# Equivalencia
z = N01.inv_cdf(.95)
cerca(z, 1.645, .0005), cerca(.8 - z * .9, -.68, .005), cerca(.8 + z * .9, 2.28, .005), cerca(.8 - 2 * z, -2.5, .05), cerca(.8 + 2 * z, 4.1, .05)
cerca(N01.cdf((.8 - 3) / .9), .0073, .0001)
cerca((1.645 + 1.282) ** 2, 8.57, .005), cerca(200 * 8.57 / 16, 107.1, .05)
comprueba("equivalencia", 1 + 1.645 * 2, F(108))
print("Capítulo 27: comparación de grupos, sin diferencias.")
