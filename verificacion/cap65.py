"""Capítulo 65: leer y presentar un modelo."""
from math import exp, log

from comun import *  # noqa: F403

mom = lambda p: p / (1 - p)  # noqa: E731
inv = lambda o: o / (1 + o)  # noqa: E731
prom = lambda v: sum(v) / len(v)  # noqa: E731

# Efecto marginal promedio
p0 = [.1, .5, .9]
p1 = [inv(mom(p) * exp(1)) for p in p0]
for p, q, con, ef in zip(p0, p1, (23.2, 73.1, 96.1), (13.2, 23.1, 6.1)):
    cerca(100 * q, con, .06), cerca(100 * (q - p), ef, .05)
cerca(100 * prom(p1), 64.1, .05), cerca(100 * (prom(p1) - .5), 14.1, .05)
comprueba("efecto-promedio", F(2 + 8 + 12 + 6, 4), F(10 + 30, 2))

# Momios y probabilidades
a, b = F(3, 4), F(1, 2)
RP = lambda r, p: r / (1 - p + p * r)  # noqa: E731
assert a / b == F(3, 2) and mom(a) / mom(b) == 3 == a / b * (1 - b) / (1 - a) and RP(3, b) == F(3, 2)
assert (1 - a) / (1 - b) == F(1, 2) and mom(1 - a) / mom(1 - b) == F(1, 3)
for i in range(1, 20):
    for j in range(1, 20):
        x, y = F(i, 20), F(j, 20)
        r, q = mom(x) / mom(y), x / y
        assert RP(r, y) == q and mom(1 - x) / mom(1 - y) == 1 / r and (r > q > 1 if x > y else r < q < 1 if x < y else r == q == 1)
x, y = F(70, 100), F(45, 100)
cerca(mom(x) / mom(y), 2.85, .005), cerca(x / y, 1.56, .005), cerca(mom(.03) / mom(.02), 1.52, .005), cerca(.7 / .3, 2.33, .005)
assert mom(F(6, 10)) / mom(F(4, 10)) == F(9, 4)
cerca(40 * RP(4, .4), 72.7, .05), cerca(mom(.99) / mom(.8), 24.75, .01), cerca(RP(2.7, .5), 1.46, .005), cerca(50 * RP(2.7, .5), 73, .1), cerca(1 / .9, 1.11, .002)
comprueba("momios-riesgo", F(6, 4), 4 / 2.2, 1 / .8)

# Interacción en puntos y en veces
assert mom(F(6, 10)) / mom(F(4, 10)) == mom(F(2, 10)) / mom(F(1, 10)) == F(9, 4)
assert F(45, 30) == F(3, 2) and F(60, 50) == F(6, 5)
comprueba("interaccion-escala", (45 - 30) - (60 - 50), F(30, 20))

# Coeficientes entre modelos logísticos
assert mom(F(8, 10)) / mom(F(1, 2)) == mom(F(1, 2)) / mom(F(2, 10)) == 4
junto = mom(F(65, 100)) / mom(F(35, 100))
cerca(junto, 3.45, .005)
assert mom(F(9, 10)) / mom(F(6, 10)) == mom(F(4, 10)) / mom(F(1, 10)) == 6
comprueba("coeficientes-logit", junto, F(3, 4) * 10 + F(1, 4) * 20)

# Coeficientes estandarizados
assert F(2 * 1, 10) == F(1, 5) and F(2 * 3, 10) == F(3, 5) and 2 * 2 == 4
comprueba("coeficiente-estandarizado", F(80 * 4, 800), 5 / F(2, 100))

# Importancia de cada variable


def corr(x, y):
    mx, my = prom(x), prom(y)
    return sum((p - mx) * (q - my) for p, q in zip(x, y)) / sqrt(sum((p - mx) ** 2 for p in x) * sum((q - my) ** 2 for q in y))


def reparto(r1, r2, r12):
    R = (r1**2 + r2**2 - 2 * r1 * r2 * r12) / (1 - r12**2)
    return R, (r1**2 + R - r2**2) / 2, (r2**2 + R - r1**2) / 2


x1, x2, y = [0, 0, 1, 1], [0, 1, 1, 1], [1, 2, 2, 5]
r1, r2, r12 = corr(x1, y), corr(x2, y), corr(x1, x2)
R, s1, s2 = reparto(r1, r2, r12)
for v, w in ((r1, .67), (r2, .58), (r12, .58), (r1**2, .444), (r2**2, .333), (R, .5), (s1, .306), (s2, .194), (R - r2**2, .167), (R - r1**2, .056), (s1 - s2, .111)):
    cerca(v, w, .0051 if w in (.67, .58) else .0006)
R, s1, s2 = reparto(.6, .5, .5)
for v, w in ((R, .413), (s1, .262), (s2, .152), (R - .25, .163), (R - .36, .053), (s1 / R, .63), (s2 / R, .37)):
    cerca(v, w, .005 if w in (.63, .37) else .0006)
for c in (.1, .4, .8):  # sin efecto propio: r1 = c · r2
    R, s1, s2 = reparto(c * .7, .7, c)
    cerca(R, .49, 1e-9), cerca(s1, (c * .7) ** 2 / 2, 1e-9), cerca(s1 + s2, R, 1e-12)
R, s1, s2 = reparto(.5, .3, 0)
cerca(s1, .25, 1e-12)
comprueba("importancia-variables", (.30 + .36 - .20) / 2, s1, .16 / 2)

# Resultados con muchos ceros
assert F(4, 10) * 80 == 32 and F(1, 2) * 72 == 36
comprueba("muchos-ceros", F(25, 100) * 6, F(3, 10) * 40 - F(2, 10) * 50)

# Vuelta del logaritmo a los soles
g = exp((log(100) + log(900)) / 2)
f = (100 / g + 900 / g) / 2
cerca(g, 300, 1e-9), cerca(f, 1.67, .005), cerca(g * f, 500, 1e-9), cerca(log(3), 1.10, .002)
cerca(exp(.32), 1.38, .005), cerca(1 - exp(-.32), .27, .005), cerca(exp(.18), 1.197, .0005)
comprueba("volver-logaritmo", 1000 * exp(.18), F(7, 2) / 3)

# Trayectorias
A, B = [40, 50, 60], [6, 5, 4]
fin = [p + 5 * q for p, q in zip(A, B)]
assert fin == [70, 75, 80] and prom(A) == 50 and prom(B) == 5 and prom(fin) == 75 and 20 - 2 * 5 == fin[2] - fin[0] == 10
comprueba("trayectorias", 58 + 4 * 3, F(48 - 30, 7 - 4))

# Efecto dentro y entre grupos
G = [[(1, 5), (3, 3)], [(5, 13), (7, 11)]]
todas = [v for h in G for v in h]
mx, my = F(sum(v[0] for v in todas), 4), F(sum(v[1] for v in todas), 4)
Sd = Pd = Se = Pe = F(0)
for h in G:
    gx, gy = F(sum(v[0] for v in h), 2), F(sum(v[1] for v in h), 2)
    for p, q in h:
        Sd += (p - gx) ** 2
        Pd += (p - gx) * (q - gy)
        Se += (gx - mx) ** 2
        Pe += (gx - mx) * (gy - my)
assert Sd == 4 and Se == 16 and Pd / Sd == -1 and Pe / Se == 2
simple = sum((p - mx) * (q - my) for p, q in todas) / sum((p - mx) ** 2 for p, q in todas)
assert simple == (Pd + Pe) / (Sd + Se) == F(14, 10)
assert F(6000 * 3 + 2000 * 8, 8000) == F(17, 4)
comprueba("dentro-entre", F(300 * 2 + 100 * 10, 400), F(9, 10) + F(4, 10))

# Tabla de una regresión
cerca(4.1986 - 1.96 * 1.4977, 1.3, .05), cerca(4.1986 + 1.96 * 1.4977, 7.1, .05), cerca(4.2 - 1.96 * 1.5, 1.3, .05), cerca(4.2 + 1.96 * 1.5, 7.1, .05)
cerca(100 * (.00302 - 1.96 * .00098), .1, .02), cerca(100 * (.00302 + 1.96 * .00098), .5, .02), cerca(-6.3301 - 1.96 * 1.8012, -9.9, .05), cerca(-6.3301 + 1.96 * 1.8012, -2.8, .05)
comprueba("tabla-regresion", .0125 * 500, 12 + 1.96 * 5)
