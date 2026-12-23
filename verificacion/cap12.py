"""Capítulo 12: errores agrupados, pesos, logística, escalas ordenadas, multinivel y áreas pequeñas."""
import random
from math import exp, log

from comun import *  # noqa: F403

random.seed(12)

# Varianza de la pendiente con correlación dentro del grupo: forma directa contra la fórmula.
for _ in range(40):
    C, B, rho = random.randint(3, 6), random.randint(2, 5), F(random.randint(0, 9), 10)
    x = [[F(random.randint(0, 5)) for _ in range(B)] for _ in range(C)]
    if _ % 3 == 0:
        x = [[f[0]] * B for f in x]
    m = media(sum(x, []))
    u = [[v - m for v in f] for f in x]
    q = sum(v * v for f in u for v in f)
    if q == 0:
        continue
    cr = sum(f[i] * f[j] for f in u for i in range(B) for j in range(B) if i != j)
    rx = cr / ((B - 1) * q)
    directa = sum(f[i] * f[j] * (1 if i == j else rho) for f in u for i in range(B) for j in range(B)) / q ** 2
    assert directa == (1 + (B - 1) * rx * rho) / q
    if _ % 3 == 0:
        assert rx == 1
u = [[-1, 0, 1], [-2, 2, 0]]
q = sum(v * v for f in u for v in f)
assert F(sum(f[i] * f[j] for f in u for i in range(3) for j in range(3) if i != j), 2 * q) == F(-1, 2)
falsas = lambda f: 2 * (1 - Phi(1.96 / sqrt(f)))
cerca(falsas(5.8), .42, .005), cerca(falsas(2.2), .19, .005), cerca(1000 / 5.8, 172, .5)
ee = 30 / sqrt(1000)
cerca(ee, .95, .002), cerca(ee * sqrt(5.8), 2.28, .006), cerca(ee * sqrt(.8), .85, .002), cerca(3 / ee, 3.2, .05), cerca(3 / (ee * sqrt(5.8)), 1.3, .02)
cerca(1 + 49 * .2, 10.8), cerca(1 - (10.8 / 2000) / (5.8 / 1000), .07, .002)

# Pesos: la mezcla de zonas y la recta ponderada igual a repetir personas.
mez = lambda n, v, b: sum(p * q * r for p, q, r in zip(n, v, b)) / sum(p * q for p, q in zip(n, v))
assert mez((800, 200), (1, 4), (1, 3)) == 2 and mez((50, 50), (1, 4), (1, 3)) == 2.6
cerca(.8 * 1 + .2 * 3, 1.4)
for _ in range(30):
    x, y, w = ([random.randint(a, 6) for _ in range(5)] for a in (0, 0, 1))
    if len(set(x)) == 1:
        continue
    xx, yy = (sum(([F(v)] * k for v, k in zip(z, w)), []) for z in (x, y))
    W, mx = sum(w), F(sum(a * b for a, b in zip(w, x)), sum(w))
    assert Sxy(xx, yy) / S2(xx) == sum(k * (a - mx) * b for k, a, b in zip(w, x, y)) / sum(k * (a - mx) ** 2 for k, a in zip(w, x))

# Logística.
G = lambda t: 1 / (1 + exp(-t))
mom = lambda p: p / (1 - p)
for p0 in (.02, .1, .5, .85, .98):
    for r in (.3, 2, 9):
        p1 = r * mom(p0) / (1 + r * mom(p0))
        cerca(p1 - p0, p0 * (1 - p0) * (r - 1) / (1 + p0 * (r - 1)))
cerca(mom(.5) / mom(.1), 9), cerca(mom(.9) / mom(.5), 9), cerca(mom(.7) / mom(.3), 5.4, .05)
cerca(.98 * .02 * 8 / (1 + .98 * 8), .018, .0005)
p0, p1 = G(-1.2), G(-.5)
cerca(p0, .231, .0006), cerca(p1, .378, .0006), cerca(100 * (p1 - p0), 14.6, .05), cerca(p1 / p0, 1.63, .005), cerca(exp(.7), 2.01, .005)
cerca(2 * mom(.85) / (1 + 2 * mom(.85)), .919, .0005), cerca(mom(.85), 5.67, .005), cerca(2 * mom(.85), 11.3, .05)

# Escala ordenada.
cerca(G(.6), .65, .005), cerca(G(-.2), .45, .005)
def escala(m, s):
    K = [0] + [Phi((k - m) / s) for k in (1.5, 2.5, 3.5, 4.5)] + [1]
    P = [b - a for a, b in zip(K, K[1:])]
    pr = sum((i + 1) * p for i, p in enumerate(P))
    cerca(pr, 1 + sum(1 - k for k in K[1:-1]))
    return pr, P[4]
a, b = escala(4.2, .6), escala(4.6, 2)
cerca(a[0], 4.18, .005), cerca(a[1], .31, .005), cerca(b[0], 4.02, .006), cerca(b[1], .52, .005)

# Multinivel y áreas pequeñas.
lam = lambda n, r: n * r / (1 + (n - 1) * r)
for n, icc in ((5, F(1, 10)), (25, F(1, 10)), (7, F(1, 3))):
    t2, s2 = icc, 1 - icc
    l = t2 / (t2 + s2 / n)
    ecm = lambda k: k * k * s2 / n + (1 - k) ** 2 * t2
    assert l == lam(n, icc) and ecm(l) == l * s2 / n and all(ecm(l + F(d, 20)) > ecm(l) for d in (-1, 1))
cerca(60 + 20 * lam(5, .1), 67.1, .05), cerca(60 + 20 * lam(25, .1), 74.7, .05)
for n, y, l, e in ((8, 74, .47, 66.6), (90, 69, .91, 68.2), (6, 44, .4, 53.6)):
    k = 25 / (25 + 225 / n)
    cerca(k, l, .005), cerca(60 + k * (y - 60), e, .05)
cerca(60 + 25 * lam(5, .1), 68.9, .05), cerca(60 + 13 * lam(25, .1), 69.6, .05)
def area(y, e, m, a):
    g = a * a / (a * a + e * e)
    return g * y + (1 - g) * m, sqrt(g) * e
cerca(area(30, 3, 38, 4)[0], 32.9, .05), cerca(area(30, 3, 38, 4)[1], 2.4), cerca(area(50, 8, 38, 4)[0], 40.4), cerca(area(50, 8, 38, 4)[1], 3.6, .03)
cerca(1.96 * 1.6, 3.2, .1), cerca(4.8 - 2.0227 * 1.9, .96, .005)

# Los números de las notas a mano.
for v, r, d in ((2 * 15 / sqrt(1000), .95, .005), (.95 * sqrt(1 + 24 * .2), 2.28, .01), ((1 + 24 * .2) / 1000, .0058, 1e-9), ((1 + 24 * .2) / 2000, .0029, 1e-9), ((1 + 49 * .2) / 2000, .0054, 1e-9),
                (50 + 1200 * .1, 170, 1e-9), (225 / 8, 28.1, .05), (25 / (25 + 225 / 8), .47, .005), (60 + .47 * 14, 66.6, .05), (2 / 2.8, .714, .0005), (60 - .714 * 10, 52.9, .05),
                (16 / 80, .2, 1e-9), (.2 * 50 + .8 * 38, 40.4, 1e-9), (sqrt(.2 * 64), 3.6, .05), (.5 * 44 + .5 * 38, 41, 1e-9), (.8 + .2 * 3, 1.4, 1e-9), (650 / 250, 2.6, 1e-9),
                ((4.5 - 4.6) / 2, -.05, 1e-9), (.4 + .1 + .3 + .2 + 2, 3, 1e-9), (1 / (1 + exp(-.5)), .622, .0005), (1 / (1 + exp(.4)), .401, .0005),
                (1 / (1 + exp(1.2)), .231, .0005), (1 / (1 + exp(.5)), .378, .0005), (.75 / 1.75, .429, .0005), ((120 / 80) / (80 / 120), 2.25, 1e-9),
                (54 + 3.1 + 1.2 + 2.5, 60.8, 1e-9), (4.8 - 1.96 * 1.9, 1.08, .005)):
    cerca(v, r, d)

comprueba("agrupados", 1 + 24 * .05, 1 + 24 * .1 * .2)
comprueba("pesos-regresion", mez((800, 200), (1, 1), (1, 3)), mez((50, 50), (1, 1), (1, 3)))
comprueba("si-no", 3 * .25 / (1 + 3 * .25), mom(.6) / mom(.4))
comprueba("likert", (40 + 10 + 30 + 20 + 200) / 100, exp(.5), G(.5))
comprueba("multinivel", 60 - 10 * lam(10, .2), .9 / .1, sqrt(.6 * 16))
comprueba("tabla", 54 + 3.1 + 1.2 + 2.5, 4.8 - 1.96 * 1.9)
comprueba("areas", area(44, 4, 38, 4)[0])
# errores comunes, en "Se confunde con"
cerca(9 * (.5 / .5) / (1 + 9 * (.5 / .5)), .9), dice("si-no", "50 %, pasa a 90 %")
print("Capítulo 12: conglomerados, pesos, sí o no, escalas y grupos chicos, sin diferencias.")
