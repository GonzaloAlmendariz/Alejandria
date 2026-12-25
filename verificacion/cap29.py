"""Capítulo 29: otros modelos."""
from math import exp, log
from random import Random
from statistics import NormalDist

from comun import *  # noqa: F403

N01 = NormalDist()

# Regresión de Poisson. Las casas: 1 y 3 sin obras, 4 y 8 con obras
yc, xc = [1, 3, 4, 8], [0, 0, 1, 1]
a, b = 0.0, 0.0
for _ in range(60):  # Newton sobre la verosimilitud
    mu = [exp(a + b * x) for x in xc]
    g0, g1 = sum(y - m for y, m in zip(yc, mu)), sum(x * (y - m) for x, y, m in zip(xc, yc, mu))
    i00, i01, i11 = sum(mu), sum(x * m for x, m in zip(xc, mu)), sum(x * x * m for x, m in zip(xc, mu))
    d = i00 * i11 - i01 * i01
    a, b = a + (i11 * g0 - i01 * g1) / d, b + (i00 * g1 - i01 * g0) / d
cerca(exp(a), 2, 1e-9), cerca(exp(b), 3, 1e-9)
cerca(i00 / d, 1 / 12 + 1 / 4, 1e-9), cerca(sqrt(i00 / d), .577, .001)
cerca(sum((y - m) ** 2 / m for y, m in zip(yc, mu)) / 2, 7 / 6, 1e-9)
R, e = F(120, 60000) / F(180, 60000), sqrt(1 / 120 + 1 / 180)
assert R == F(2, 3)
cerca(e, .118, .0005)
for k, lo, hi in ((1, .53, .84), (2, .42, 1.06)):
    cerca(float(R) * exp(-1.96 * k * e), lo, .005), cerca(float(R) * exp(1.96 * k * e), hi, .005)
cerca(log(2.5), .9, .02), cerca(2.5 / sqrt(3), 1.44, .005)
comprueba("regresion-conteos", 100 * (exp(.4) - 1), sqrt(1 / 25 + 1 / 100), sqrt(300 / 100))

# Regresión multinomial
def tres(x):
    v = [1, exp(-1 + .5 * x), exp(-.5 - .4 * x)]
    return [u / sum(v) for u in v]


for x, p in ((0, (.51, .19, .31)), (2, (.44, .44, .12)), (5, (.18, .81, .01))):
    for u, w in zip(tres(x), p):
        cerca(u, w, .0055)
cerca(exp(-1.3), .27, .005)
comprueba("multinomial", F(2) / F(35, 10), exp(.7))

# Regresión por cuantiles: el castigo es menor en el percentil
def castigo(q, y, t):
    return sum(t * (v - q) if v >= q else (1 - t) * (q - v) for v in y)


y = range(1, 100)
for t in (10, 50, 90):
    assert min(range(1, 100), key=lambda q: castigo(q, y, F(t, 100))) == t
for x, v in ((1000, (300, 550, 800)), (3000, (700, 1350, 2000))):
    assert (100 + F(2, 10) * x, 150 + F(4, 10) * x, 200 + F(6, 10) * x) == v
comprueba("cuantilica", F(9, 10) * 10, (200 + F(9, 10) * 1000) - (100 + F(2, 10) * 1000))

# Kaplan-Meier con fracciones
def km(datos):
    S, g, fuera = F(1), F(0), {}
    for t in sorted({t for t, e in datos if e}):
        n, d = sum(1 for u, _ in datos if u >= t), sum(1 for u, e in datos if u == t and e)
        S *= 1 - F(d, n)
        g += F(d, n * (n - d)) if n > d else 0
        fuera[t] = (S, S * sqrt(g), n)
    return fuera


k = km([(2, 1), (3, 0), (5, 1), (8, 1)])
assert k[2][0] == F(3, 4) and k[5][0] == F(3, 8) and k[8][0] == 0
cerca(k[5][1] ** 2, .082, .0005), cerca(k[5][1], .29, .005)
assert km([(2, 1), (3, 1), (5, 1), (8, 1)])[5][0] == F(1, 4)
j = km([(2, 1), (3, 1), (3, 0), (5, 1), (6, 0), (8, 1), (8, 1), (10, 0), (12, 0), (12, 0)])
for t, n, S in ((2, 10, .9), (3, 9, .8), (5, 7, .686), (8, 5, .411)):
    assert j[t][2] == n
    cerca(j[t][0], S, .0005)
cerca(j[8][1], .18, .005), cerca(.411 - 1.96 * .1756, .07, .005), cerca(.411 + 1.96 * .1756, .76, .006)
# sin censura, Greenwood da el error de una proporción
r = Random(4)
s = km([(r.randint(1, 9), 1) for _ in range(40)])
for S, e, _ in s.values():
    cerca(e ** 2, float(S * (1 - S) / 40), 1e-12)
comprueba("supervivencia", F(9, 10) * F(15, 18), F(90, 100) * F(56, 70))
cerca(.6 * 2 / 3, .4, 1e-9)

# Cox: S1 = S0^HR se comprueba con ritmos paso a paso
def sigue(pasos, k):
    S = 1.0
    for i in range(pasos):
        S *= 1 - k * (.3 + .4 * i / pasos) / pasos
    return S


cerca(sigue(200000, .5), sigue(200000, 1) ** .5, 1e-5)
cerca(exp(-.36), .70, .003), cerca(.6 ** .7, .70, .001)
comprueba("cox", sqrt(.6), F(1, 4))

# Datos faltantes
cerca(.95 ** 10, .60, .002)
real = F(6, 10) * 1500 + F(4, 10) * 900
visto = (F(30, 100) * 1500 + F(36, 100) * 900) / F(66, 100)
assert real == 1260 and round(visto) == 1173 and round(real - visto) == 87
cerca((real - visto) / real, .07, .002)
comprueba("faltantes", .9 ** 8, F(80 * 10 + 40 * 20, 120))

# Imputación múltiple
def rubin(q, U):
    m, B = len(q), S2(q)
    return media(q), sum(U) / F(m), B, sum(U) / F(m) + (1 + F(1, m)) * B


casas = [[2, 4, 6, 7], [2, 4, 6, 9]]
q, U, B, T = rubin([media(c) for c in casas], [S2(c) / 4 for c in casas])
assert q == 5 and B == F(1, 8) and [media(c) for c in casas] == [F(19, 4), F(21, 4)]
cerca(U, 1.73, .005), cerca(T, 1.92, .005), cerca(sqrt(T), 1.38, .006), cerca(sqrt(S2([2, 4, 6, 8]) / 4), 1.29, .002)
q, U, B, T = rubin([F(v, 10) for v in (42, 51, 46, 54, 47)], [F(1)] * 5)
assert q == F(48, 10) and B == F(215, 1000) and T == F(1258, 1000)
cerca(sqrt(T), 1.12, .002), cerca((T - 1) / T, .21, .005), cerca(4.8 - 1.96 * sqrt(T), 2.6, .01), cerca(4.8 + 1.96 * sqrt(T), 7.0, .01)
v = [r.gauss(0, 1) for _ in range(7)]
m7 = sum(v) / 7
cerca(sum((u - m7) ** 2 for u in v) / 10, .7 * sum((u - m7) ** 2 for u in v) / 7, 1e-12)
cerca(1 - sqrt(1.25 / 1.2625), .005, .0002)
comprueba("imputacion-multiple", sqrt(4 + (1 + 1 / 20) * 1), (1 - F(30, 100)) * 100)

# Clasificación
def vpp(se, sp, p):
    return se * p / (se * p + (1 - sp) * (1 - p))


assert F(160, 200) == F(8, 10) and F(720, 800) == F(9, 10) and vpp(F(8, 10), F(9, 10), F(2, 10)) == F(160, 240)
assert F(160 + 720, 1000) == F(88, 100)
comprueba("clasificacion", F(375, 500), vpp(F(8, 10), F(9, 10), F(5, 100)))

# Datos en el tiempo
z = [F(v) for v in (2, 4, 3, 5, 6)]
m = media(z)
assert sum((z[i] - m) * (z[i - 1] - m) for i in range(1, 5)) / sum((v - m) ** 2 for v in z) == F(1, 10)
# el número efectivo, contra la suma exacta de covarianzas en una serie larga
n, r1 = 4000, .6
exacta = (n + 2 * sum((n - h) * r1 ** h for h in range(1, 200))) / n ** 2
cerca(1 / exacta, n * (1 - r1) / (1 + r1), 1.5)
cerca(20 / sqrt(60), 2.6, .02), cerca(20 / sqrt(15), 5.2, .04), cerca(7 / 2.582, 2.7, .02), cerca(7 / 5.164, 1.4, .05)
cerca(.75 * 60 ** (1 / 3), 3, .1)
comprueba("autocorrelacion", 100 * F(1, 2) / F(3, 2))

print("Capítulo 29: tasas, supervivencia, imputación, clasificación y series, sin diferencias.")
