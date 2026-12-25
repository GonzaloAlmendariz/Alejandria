"""Capítulo 26: distribuciones."""
from math import erf, exp, factorial, lgamma, log, pi
from statistics import NormalDist

from comun import *  # noqa: F403

N01 = NormalDist()
bi = lambda n, p, k: comb(n, k) * F(p) ** k * (1 - F(p)) ** (n - k)
hi = lambda N, K, n, k: F(comb(K, k) * comb(N - K, n - k), comb(N, n))
po = lambda l, k: exp(-l) * l ** k / factorial(k)


def area(f, a, b, n=4000):  # Simpson
    h = (b - a) / n
    return h / 3 * (f(a) + f(b) + sum((4 if i % 2 else 2) * f(a + i * h) for i in range(1, n)))


# Binomial
p3 = F(3, 10)
cerca(bi(3, F(1, 4), 1), .42, .005), cerca(F(1, 4) * F(3, 4) ** 2, .141, .0005)
d = [bi(3, F(1, 4), k) for k in range(4)]
assert sum(d) == 1 and sum(k * x for k, x in enumerate(d)) == F(3, 4) and sum(k * k * x for k, x in enumerate(d)) - F(9, 16) == F(9, 16)
cerca(bi(10, p3, 0), .028, .0005), cerca(bi(10, p3, 1), .121, .0005), cerca(bi(10, p3, 0) + bi(10, p3, 1), .149, .0005)
cerca(sum(bi(50, p3, k) for k in range(6)), .0007, .00005), cerca(sqrt(50 * .21), 3, .3)
cerca(F(9, 10) ** 10, .35, .005)
for n, p in ((7, F(1, 3)), (12, F(3, 5))):  # las barras suben solo mientras k + 1 < (n + 1) p
    assert all((bi(n, p, k + 1) > bi(n, p, k)) == (k + 1 < (n + 1) * p) for k in range(n))
comprueba("binomial", bi(5, F(1, 5), 2), 1 - F(9, 10) ** 20, sqrt(25))

# Hipergeométrica
assert (comb(15, 4), comb(20, 4)) == (1365, 4845)
cerca(hi(20, 5, 4, 0), .28, .005), cerca(hi(20, 5, 8, 0), .05, .005), cerca(F(3, 4) ** 4, .32, .005)
dist = [hi(20, 5, 4, k) for k in range(5)]
m = sum(k * x for k, x in enumerate(dist))
assert m == 1 and sum(k * k * x for k, x in enumerate(dist)) - m ** 2 == 4 * F(1, 4) * F(3, 4) * F(16, 19)
assert next(n for n in range(1, 46) if hi(50, 5, n, 0) <= F(1, 20)) == 22
comprueba("hipergeometrica", hi(10, 2, 3, 0), F(160, 199))

# Poisson
cerca([po(2, k) for k in range(5)][0], .135, .0005)
for k, v in enumerate((.135, .271, .271, .180, .090)):
    cerca(po(2, k), v, .0005)
cinco = 1 - sum(po(2, k) for k in range(5))
cerca(cinco, .053, .0005), cerca(365 * cinco, 19, .5), cerca(sqrt(14), 3.7, .05), cerca(16 / sqrt(14), 4.3, .05)
cerca(.8 ** 10, .107, .0005), cerca(.998 ** 1000, .135, .0005)
for l in (.7, 2, 5):
    e = sum(k * po(l, k) for k in range(80))
    cerca(e, l, 1e-9), cerca(sum(k * k * po(l, k) for k in range(80)) - e * e, l, 1e-9)
cerca(sum(po(1.5, j) * po(2.5, 3 - j) for j in range(4)), po(4, 3), 1e-12)
cerca(1 - sum(po(6.2, k) for k in range(12)), .025, .001), cerca(sum(po(21.0, k) for k in range(13)), .025, .0006)
cerca(6.2 / 4, 1.6, .06), cerca(21 / 4, 5.2, .06), cerca(exp(-1.5), .22, .005), cerca(exp(-1.5) + exp(-2.5), .305, .0005)
comprueba("poisson", exp(-3), exp(-4), sqrt(3.5), 100 * -log(.05) / 300)

# Binomial negativa
nb = lambda mu, r, k: exp(lgamma(k + r) - lgamma(r) - lgamma(k + 1) + r * log(r / (r + mu)) + k * log(mu / (r + mu)))
cerca(500 * po(2, 0), 68, .5), cerca(500 * nb(2, 1, 0), 167, .5)
cerca(500 * (1 - sum(po(2, k) for k in range(8))), 1, .5), cerca(500 * (1 - sum(nb(2, 1, k) for k in range(8))), 20, .5)
mz = sum(k * nb(5, 10, k) for k in range(200))
cerca(mz, 5, 1e-6), cerca(sum(k * k * nb(5, 10, k) for k in range(200)) - mz ** 2, 7.5, 1e-6)
# la mezcla: una Poisson con tasa gamma da la binomial negativa
gam = lambda t, r, mu: exp(r * log(r / mu) + (r - 1) * log(t) - r * t / mu - lgamma(r))
cerca(area(lambda t: exp(-t) * t ** 3 / 6 * gam(t, 3, 2), 1e-9, 40), nb(2, 3, 3), 1e-6)
cerca(sqrt(2 / 500), .063, .0005), cerca(sqrt(6 / 500), .110, .0005)
comprueba("binomial-negativa", 5 + F(25, 10), .1 * 2)

# Normal
f = lambda x, m=0, s=1: exp(-((x - m) / s) ** 2 / 2) / (s * sqrt(2 * pi))
cerca(area(f, -12, 12), 1, 1e-9), cerca(area(lambda x: f(x, 110, 5), 50, 98), N01.cdf(-2.4), 1e-9), cerca(N01.cdf(-2.4), .008, .0005)
for k, v in ((1, 68.3), (2, 95.4), (1.96, 95.0), (3, 99.7)):
    cerca(100 * erf(k / sqrt(2)), v, .05)
cerca(N01.cdf(-2), .023, .0005), cerca(N01.cdf(-1), .159, .0005), cerca(N01.cdf(-1) / N01.cdf(-2), 7, .05), cerca(110 + 1.645 * 5, 118.2, .05)
h = 1e-3
seg = lambda x: (f(x + h, 3, 2) - 2 * f(x, 3, 2) + f(x - h, 3, 2)) / h ** 2
cerca(seg(1), 0, 1e-5), cerca(seg(5), 0, 1e-5)
assert seg(4.9) < 0 < seg(5.1)
cerca(N01.cdf(1.5), .93, .005), cerca(3 / sqrt(2), 2.12, .005), cerca(1.96 * 2.12, 4.2, .05)
comprueba("normal", F(62 - 50, 8), 500 + 100 * N01.inv_cdf(.95), 20 * N01.inv_cdf(.75))

# Lognormal
g = lambda x, m, s: f((log(x) - m) / s) / (x * s)
cerca(area(lambda x: x * g(x, log(12), .7), 1e-6, 1200, 60000), 12 * exp(.245), 1e-3)
me = 1200 * exp(.245)
de = me * sqrt(exp(.49) - 1)
cerca(me, 1533, .5), cerca(exp(.245), 1.278, .0005), cerca(1200 * exp(-1.96 * .7), 304, .5), cerca(1200 * exp(1.96 * .7), 4732, 1)
cerca(me - 1.96 * de, -856, .5), cerca(me + 1.96 * de, 3923, 1), cerca(2 * N01.cdf(.7 / sqrt(2)) - 1, .38, .005)
cerca(1 - exp(-.245), .22, .005), cerca(exp(7), 1097, .5), cerca(exp(.125), 1.133, .0005)
comprueba("lognormal", 800 * exp(.125), 256 ** (1 / 3))

# Exponencial
cerca(exp(-2), .135, .0005), cerca(1 - exp(-.2), .181, .0005), cerca(5 * log(2), 3.5, .05)
cerca(area(lambda t: t * exp(-t / 5) / 5, 0, 300), 5, 1e-5)
comprueba("exponencial", 10 * log(2), exp(-15 / 5) / exp(-10 / 5))

# Chi cuadrado, t y F
ji = lambda x, v: exp((v / 2 - 1) * log(x) - x / 2 - v / 2 * log(2) - lgamma(v / 2))
cerca(area(lambda x: ji(x, 24), 1e-9, 39.4), .975, .0005), cerca(area(lambda x: ji(x, 24), 1e-9, 12.4), .025, .0002)
cerca(sqrt(24 * 144 / 39.364), 9.4, .05), cerca(sqrt(24 * 144 / 12.401), 16.7, .05)
cerca(area(lambda x: x * ji(x, 6), 1e-9, 200), 6, 1e-6), cerca(area(lambda x: (x - 6) ** 2 * ji(x, 6), 1e-9, 200), 12, 1e-6)
t = lambda x, v: exp(lgamma((v + 1) / 2) - lgamma(v / 2)) / sqrt(v * pi) * (1 + x * x / v) ** (-(v + 1) / 2)
fd = lambda x, a, b: exp(a / 2 * log(a / b) + (a / 2 - 1) * log(x) - (a + b) / 2 * log(1 + a * x / b) + lgamma((a + b) / 2) - lgamma(a / 2) - lgamma(b / 2))
cerca(2 * area(lambda x: t(x, 30), 2.5, 200, 40000), .0181, .0001), cerca(area(lambda x: fd(x, 1, 30), 6.25, 4000, 200000), .0181, .0001)
cerca(area(lambda x: fd(x, 3, 396), 5.2, 200, 20000), .002, .0005)
comprueba("ji-t-f", (3 - 1) * (4 - 1), 2.5 ** 2)

# Ajuste
O, E = [30, 25, 15, 10, 8, 12], [100 * po(2, k) for k in range(5)] + [100 * cinco]
for e, v in zip(E, (13.5, 27.1, 27.1, 18.0, 9.0, 5.3)):
    cerca(e, v, .05)
assert sum(O) == 100
x2 = sum((o - e) ** 2 / e for o, e in zip(O, E))
cerca(x2, 37.9, .05), cerca(area(lambda x: ji(x, 4), 1e-9, 9.488), .95, .0005)
comprueba("ajuste-distribucion", 200 * exp(-1), 5 - 1 - 1)
print("Capítulo 26: distribuciones, sin diferencias.")
