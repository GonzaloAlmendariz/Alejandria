"""Capítulo 94: cuánta muestra pide cada análisis y qué se puede decir con ella."""
import random
from fractions import Fraction as F
from math import atanh, ceil, exp, lgamma, log, sqrt, tanh

from comun import *  # noqa: F403

Z8 = 2.8016


def chi_acum(x, v):
    """Probabilidad de que una ji cuadrado con v grados quede por debajo de x, por serie."""
    a, h = v / 2, x / 2
    t = s = 1 / a
    for k in range(1, 2000):
        t *= h / (a + k)
        s += t
    return s * exp(-h + a * log(h) - lgamma(a))


def chi_cuantil(p, v):
    a, b = 0.0, 10.0 * v + 50
    for _ in range(100):
        m = (a + b) / 2
        a, b = (m, b) if chi_acum(m, v) < p else (a, m)
    return a


# Correlación
assert [ceil((Z8 / atanh(r)) ** 2 + 3) for r in (.1, .2, .3, .5)] == [783, 194, 85, 30]
for n, a, b in ((50, .02, .53), (85, .09, .48), (200, .17, .42), (1000, .24, .36)):
    e = 1.96 / sqrt(n - 3)
    cerca(tanh(atanh(.3) - e), a, .005), cerca(tanh(atanh(.3) + e), b, .005)
cerca(.31 - 1.96 / sqrt(197), .17, .005), cerca(.31 + 1.96 / sqrt(197), .45, .005), cerca(atanh(.2), .2027, .0001)
comprueba("muestra-correlacion", (2.8 / .2027) ** 2 + 3, tanh(.196))

# Regresión
m = lambda b, s, x, r: 7.84 * s * s / (b * b * x * x * (1 - r))  # noqa: E731
cerca(m(30, 600, 4, 0), 196, .01), cerca(m(30, 600, 4, .3), 280, .01), cerca(m(30, 500, 4, .3), 194, .5), cerca(16 * .7, 11.2)
# El coeficiente con control es la suma de los residuos por y: se comprueba con datos inventados.
random.seed(3)
z = [random.gauss(0, 1) for _ in range(40)]
x = [.6 * a + random.gauss(0, 1) for a in z]
mz, mx = sum(z) / 40, sum(x) / 40
szz, sxz = sum((a - mz) ** 2 for a in z), sum((a - mz) * (b - mx) for a, b in zip(z, x))
r = [b - mx - sxz / szz * (a - mz) for a, b in zip(z, x)]
srr, sxx = sum(e * e for e in r), sum((b - mx) ** 2 for b in x)
cerca(srr, sxx * (1 - sxz ** 2 / (szz * sxx)), 1e-9)
y = [2 * b + 5 * a + 1 for a, b in zip(z, x)]
cerca(sum(e * v for e, v in zip(r, y)) / srr, 2, 1e-9)
comprueba("muestra-regresion", m(1, 10, 2, .5), 7.84 * 100 / (16 * .2 * .8))

# Modelo de predicción
R = lambda p, r2, S=.9: p / ((S - 1) * log(1 - r2 / S))  # noqa: E731
for p, r2, v in ((5, .1, 425), (10, .1, 849), (20, .1, 1698), (20, .2, 796), (1, .1, 84.9)):
    cerca(R(p, r2), v, .6)
cerca(log(1 - .1 / .9), -.118, .0003)
assert ceil(1.96 ** 2 * .25 / .05 ** 2) == 385
comprueba("muestra-modelo", R(12, .1), 3 + 24)

# Comparación de efectos, con la varianza de cada celda
def var_dif(q, n=F(1)):
    return sum(1 / (n * g / 2) for g in (q, 1 - q) for _ in range(2))


assert var_dif(F(1, 2)) == 16 and var_dif(F(1, 5)) / 16 == F(25, 16)
for d, n in ((F(1, 2), 12544), (F(1), 3136), (F(2), 784)):
    assert 784 * 4 / d ** 2 == n
cerca(2 / sqrt(784), .071, .0005), cerca(4 / sqrt(784), .143, .0005), cerca(Phi(.2 * 14 - 1.96), .8, .001), cerca(Phi(.1 * 7 - 1.96), .10, .005), cerca(Phi(.1 * 28 - 1.96), .8, .001)
cerca(sqrt(.02), .14, .002), cerca(.1 - 1.96 / 7, -.18, .001), cerca(.1 + 1.96 / 7, .38, .001)
comprueba("muestra-interaccion", 500 * 4, float(var_dif(F(1, 5)) / 16))

# Reparto entre programa y comparación
v = lambda k: (1 + F(1, k)) * (400 + 100 * k) / 100000  # noqa: E731
assert v(1) == v(4) == F(1, 100) and v(2) == F(9, 1000) == min(v(k) for k in range(1, 12))
assert [round(100000 / (400 + 100 * k)) for k in (1, 2, 4)] == [200, 167, 125]
assert [F((1 + k) ** 2, 4 * k) for k in (1, 2, 4)] == [1, F(9, 8), F(25, 16)]
cerca((sqrt(400) + sqrt(100)) ** 2 / 100000, .009)
comprueba("reparto-grupos", sqrt(225 / 25), 25 / 16)

# Poder por simulación: 20 colegios de 25, correlación de 0.1
random.seed(2)
N = 4000
for efecto, sueltos, colegios in ((.3, .78, .42), (0, .28, .06)):
    a = b = 0
    for _ in range(N):
        med = [efecto * (i >= 10) + random.gauss(0, sqrt(.1 + .9 / 25)) for i in range(20)]
        # Dentro de cada colegio la suma de cuadrados sigue una ji cuadrado con 24 grados.
        den = .9 * 2 * random.gammavariate(480 / 2, 1)
        g = [med[:10], med[10:]]
        p = [sum(x) / 10 for x in g]
        ent = sum((x - q) ** 2 for x, q in zip(med, [p[0]] * 10 + [p[1]] * 10))
        a += abs(p[1] - p[0]) / sqrt((25 * ent + den) / 498 * 2 / 250) > 1.965
        b += abs(p[1] - p[0]) / sqrt(ent / 18 * 2 / 10) > 2.101
    cerca(a / N, sueltos, .025), cerca(b / N, colegios, .025)
cerca(831 / 2000, .42, .005), cerca(.28 * 2000, 560)
comprueba("poder-simulacion", 196 * sqrt(.78 * .22 / 1000), .05 * 2000)

# Poder observado
for p, o in ((.5, 10), (.2, 25), (.05, 50), (.01, 73)):
    a, b = 0.0, 9.0
    for _ in range(80):
        c = (a + b) / 2
        a, b = (c, b) if 2 * Phi(-c) > p else (a, c)
    cerca(100 * (Phi(a - 1.96) + Phi(-a - 1.96)), o, .5)
cerca(2 * Phi(-1.5), .13, .005), cerca(100 * Phi(1.5 - 1.96), 32, .5), cerca(100 * Phi(2.5 - 1.96), 71, .5), cerca(3 - 3.92, -.9, .03), cerca(3 + 3.92, 6.9, .03)
comprueba("poder-observado", 100 * Phi(0), 100 * Phi(3 - 1.96))

# Ningún caso
tope = lambda n: 100 * (1 - .05 ** (1 / n))  # noqa: E731
for n, t in ((30, 9.5), (60, 4.9), (100, 3), (300, 1)):
    cerca(tope(n), t, .05)
cerca(.9 ** 60, .002, .0003), cerca(.95 ** 60, .05, .005)
assert ceil(log(.05) / log(.99)) == 299 and ceil(log(.05) / log(.995)) == 598
comprueba("ningun-caso", tope(150), log(.05) / log(.995))

# Desviación de un piloto
for n, a, b, c in ((10, .69, 1.83, 1.29), (20, .76, 1.46, 1.18), (30, .80, 1.34, 1.14), (50, .84, 1.25, 1.10), (100, .88, 1.16, 1.07)):
    for p, v in ((.975, a), (.025, b), (.2, c)):
        cerca(sqrt((n - 1) / chi_cuantil(p, n - 1)), v, .0051)
for s, n in ((12, 139), (14.1, 191), (17.5, 295)):
    assert ceil((1.96 * s / 2) ** 2) == n
cerca(12 * 1.18, 14.1, .07), cerca(12 * 1.46, 17.5, .05), cerca(191 / 139, 1.37, .005), cerca(1.96 * sqrt(2 / 20), .62, .001)
comprueba("desviacion-piloto", 40 * 1.14, 100 * (25 / 20) ** 2)

# Una cola
cerca(2 * Phi(-4 / 2.2), .069, .0005), cerca(Phi(-4 / 2.2), .035, .0005), cerca(4 - 1.96 * 2.2, -.3, .02), cerca(4 + 1.96 * 2.2, 8.3, .02), cerca((1.6449 + .8416) ** 2 / Z8 ** 2, .79, .003)
comprueba("una-cola", .08 / 2, 400 * 2.48 ** 2 / 2.8 ** 2)

# Precisión
g = lambda w: 2 * (1.96 / w) ** 2  # noqa: E731
cerca(g(.1), 768, .5), cerca(g(.05), 3073, .5), cerca(2 * 7.84 / .04, 392), cerca(1.96 * sqrt(2 / 392), .14, .001), cerca(1.96 / 2.8 * 80, 56), cerca(.7 * 30, 21)
comprueba("muestra-precision", 1.96 / 2.8 * 10, 9)

# Rango de casi todos
k = lambda n: 1.96 * sqrt((n - 1) * (1 + 1 / n) / chi_cuantil(.05, n - 1))  # noqa: E731
for n, v in ((10, 3.38), (20, 2.75), (50, 2.38), (100, 2.23)):
    cerca(k(n), v, .0051)
cubre = lambda n, p: 1 - n * p ** (n - 1) + (n - 1) * p ** n  # noqa: E731
assert cubre(93, .95) >= .95 > cubre(92, .95)
cerca(2.01 * 10 / sqrt(50), 3, .2), cerca(2.01 * 10 * sqrt(1.02), 20, .4), cerca(100 * (1 - Phi(.3)), 38, .3)
assert ceil(log(.05) / log(.95)) == 59
comprueba("rango-casi-todos", 100 - 2.75 * 8, 100 * (1 - .95 ** 30))
