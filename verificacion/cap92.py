"""Capítulo 92: teoremas y distribuciones."""
from fractions import Fraction as F
from itertools import product
from math import comb, erf, erfc, exp, factorial, log, log10, sqrt

from comun import *  # noqa: F403

prom = lambda v: sum(v) / F(len(v))  # noqa: E731
dentro = lambda k: erf(k / sqrt(2))  # noqa: E731
cola = lambda z: erfc(z / sqrt(2)) / 2  # noqa: E731
poi = lambda k, m: exp(-m) * m ** k / factorial(k)  # noqa: E731

# Chebyshev
for k, g, c in ((1.5, 55.6, 86.6), (2, 75, 95.4), (3, 88.9, 99.7)):
    cerca(100 * (1 - 1 / k ** 2), g, .05), cerca(100 * dentro(k), c, .1)
for k in (F(1), F(2), F(5, 2)):
    v = {-k: 1 / (2 * k * k), k: 1 / (2 * k * k), F(0): 1 - 1 / (k * k)}
    assert sum(v.values()) == 1 and sum(x * p for x, p in v.items()) == 0 and sum(x * x * p for x, p in v.items()) == 1
cerca(exp(-3), .05, .001)
assert F(1, 4) / (F(1, 400) * F(1, 20)) == 2000
comprueba("chebyshev", 100 * 10 / 40, 100 * (1 - 1 / 9), 2000)

# Grandes números
cerca(.25 / (10000 * .02 ** 2), .0625, 1e-9), cerca(sqrt(100 * .25), 5), cerca(sqrt(10000 * .25), 50)
for n, c in ((10, 10), (100, 55), (1000, 505)):
    assert 10 + (n - 10) // 2 == c and c - n // 2 == 5
comprueba("grandes-numeros", 100 * (14 + 490) / 1000, 10 * sqrt(16))

# Jensen
f = lambda x: F(120) / x  # noqa: E731
assert (f(4) + f(12)) / 2 == 20 and f(8) == 15 and F(-120, 64) == F(-15, 8)
recta = lambda x: 15 - F(15, 8) * (x - 8)  # noqa: E731
assert (recta(4), recta(12)) == (F(45, 2), F(15, 2))
assert F(240, 512) * 16 / 2 == F(15, 4)
cerca(exp((log(1000) + log(4000)) / 2), 2000, 1e-6), cerca(10 ** 2 + 2 ** 2, 104)
comprueba("jensen", (4 + 16) / 2, sqrt(900 * 1600))

# Dos campanas
cerca(60 + .6 * 8 * 2, 69.6, 1e-9), cerca(8 * sqrt(1 - .36), 6.4, 1e-9)
cerca(100 * cola(10 / 8), 10.6, .05), cerca(100 * cola(10 / 6.4), 5.9, .05), cerca(100 * cola(.4 / 6.4), 47.5, .05)
cerca(sqrt(1 - .81), .44, .005), cerca(1.96 * 6.4, 13, .6)
comprueba("normal-dos", 156 + .5 * 1.5 * 6, 10 * sqrt(1 - .64))

# Suma con cantidad al azar: caso chico, a mano, contra la fórmula
N, X = {1: F(1, 2), 3: F(1, 2)}, {2: F(1, 3), 5: F(2, 3)}
tot = {}
for n, p in N.items():
    for v in product(X, repeat=n):
        q = p
        for x in v:
            q *= X[x]
        tot[sum(v)] = tot.get(sum(v), 0) + q
mom = lambda d: (sum(k * p for k, p in d.items()), sum(k * k * p for k, p in d.items()) - sum(k * p for k, p in d.items()) ** 2)  # noqa: E731
(en, vn), (mu, s2), (es, vs) = mom(N), mom(X), mom(tot)
assert es == en * mu and vs == en * s2 + vn * mu ** 2
cerca(sqrt(68000), 261, .5), cerca(sqrt(18000), 134, .5), cerca(1000 + 2 * 134, 1268), cerca(1000 + 2 * sqrt(68000), 1522, .5), cerca(50 / 68, .74, .005)
comprueba("suma-azar", sqrt(10 * 20 ** 2 + 4 * 100 ** 2), 200 * .6 * 3)

# Nivel estable
a, b, p = F(1, 10), F(3, 10), F(6, 10)
pi_ = a / (a + b)
for t, e in enumerate((.46, .376, .326), 1):
    p = p * (1 - b) + (1 - p) * a
    cerca(float(p), e, .0006)
    assert p - pi_ == (1 - a - b) ** t * (F(6, 10) - pi_)
assert pi_ == F(1, 4) and pi_ * b == (1 - pi_) * a == F(75, 1000)
assert F(1, 5) == F(10, 50)
cerca(100 * .05 / .35, 14.3, .05), cerca(1 / .3, 3.3, .05)
comprueba("estado-estable", 100 * .06 / .30, 20 + 30 * .7 ** 2)

# Resumen suficiente
for p, u, t in ((.3, .0309, .3087), (.6, .0230, .2304)):
    cerca(p ** 2 * (1 - p) ** 3, u, .0001), cerca(comb(5, 2) * p ** 2 * (1 - p) ** 3, t, .0001)
comprueba("suficiente", 100 / comb(6, 2))

# Valor estimado en lugar del real
comprueba("reemplazar-estimacion", 100 * sqrt(.2 * .8 / 400), sqrt(6 ** 2 + 8 ** 2))

# Intentos
for n, e in ((1, 20), (4, 59), (10, 89), (14, 96)):
    cerca(100 * (1 - .8 ** n), e, .5)
cerca(100 * .8 ** 5, 33, .5), cerca(.8 ** 9, .13, .005), cerca(100 * (1 - .9 ** 10), 65, .5), cerca(100 * (1 - .9 ** 28), 94.8, .05)
assert .8 ** 13 > .05 > .8 ** 14 and .9 ** 28 > .05 > .9 ** 29
comprueba("intentos", 100 * .75 ** 8, 29)

# Colección
colec = lambda n: n * sum(F(1, k) for k in range(1, n + 1))  # noqa: E731
cerca(float(colec(6)), 14.7, .001), cerca(float(colec(12)), 37.2, .05)
assert 3 + 6 == 9 and 9 / colec(6) > F(3, 5)
completa = lambda n, m: sum((-1) ** j * comb(n, j) * (1 - F(j, n)) ** m for j in range(n + 1))  # noqa: E731
cerca(float(1 - completa(6, 22)), .10, .01)
for q, e in ((.5, 99.98), (.25, 97), (.1, 72), (.05, 46)):
    cerca(100 * (1 - (1 - q) ** 12), e, .5)
comprueba("coleccion", colec(4), 100 * (1 - .8 ** 10))

# Mínimo y máximo
for n, x, y in ((1, 15, 15), (2, 13.3, 16.7), (5, 11.7, 18.3), (9, 11, 19)):
    cerca(10 + 10 / (n + 1), x, .05), cerca(10 + 10 * n / (n + 1), y, .05)
cerca(.9 ** 5, .59, .001), cerca(.5 ** 5, .03, .002)
comprueba("minimo-maximo", 30 * 4 / 5, 100 * .95 ** 10)

# Beta: con a y b enteros, la cola es una binomial
assert F(21, 100) / F(1, 100) - 1 == 20
cerca(sum(comb(19, j) * .45 ** j * .55 ** (19 - j) for j in range(6)), .08, .005)
assert F(6 * 14, 20 ** 2 * 21) == F(1, 100)
cerca(100 * sqrt(.01 + .2 / 30), 12.9, .05)
comprueba("beta-porcentajes", .4 * (.24 / .04 - 1), 100 * sqrt(.030 - .014))

# Gamma
cerca(sum(poi(k, 6) for k in range(4)), .151, .0005), cerca(cola(1), .16, .005), cerca(cola(2), .02, .005)
cerca(sum(poi(k, 7) for k in range(4)), .09, .01)
comprueba("gamma-esperas", sqrt(9) * 4, 100 / sqrt(25))

# Weibull
S = lambda t, g, e=10: exp(-(t / e) ** g)  # noqa: E731
for g, x, y in ((.5, 49, 80), (1, 61, 61), (2, 78, 29)):
    cerca(100 * S(5, g), x, .5), cerca(100 * S(15, g) / S(10, g), y, .5)
cerca(100 * (1 - S(10, 2)), 63, .5)
comprueba("weibull", 100 * S(4, 2, 8), 10 * sqrt(log(2)))

# Colas largas (la simulación sale del código de R)
for al, x, y in ((3, 34, 5), (2, 45, 10), (1.5, 58, 22), (1.16, 80, 53)):
    cerca(100 * .2 ** (1 - 1 / al), x, .6), cerca(100 * .01 ** (1 - 1 / al), y, .6)
comprueba("cola-larga", 100 * .2 ** 2, 100 * .04 ** .5)

# Benford
ben = [log10(1 + 1 / d) for d in range(1, 10)]
for v, e in zip(ben, (30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6)):
    cerca(100 * v, e, .05)
ee = sqrt(ben[0] * (1 - ben[0]) / 500)
cerca(100 * ee, 2.05, .005), cerca((.18 - ben[0]) / ee, -5.9, .05)
assert 1.1 ** 7 < 2 and 1 < log(10 / 9) / log(1.1) < 1.2
comprueba("benford", 100 * log10(4), 200 * ben[4])

# Puestos al azar
for u, e in ((.1, .5), (.5, 3.5), (.9, 11.5)):
    cerca(-5 * log(1 - u), e, .05)
comprueba("desde-uniforme", -10 * log(.2), 1000 * .1)
