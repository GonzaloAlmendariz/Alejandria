"""Capítulo 69: más modelos de regresión."""
from math import erf, exp, log, pi

from comun import *  # noqa: F403

prom = lambda v: sum(v) / F(len(v))  # noqa: E731
phi = lambda z: exp(-z * z / 2) / sqrt(2 * pi)  # noqa: E731
Phi = lambda z: (1 + erf(z / sqrt(2))) / 2  # noqa: E731
logit = lambda p: log(p / (1 - p))  # noqa: E731
logis = lambda t: 1 / (1 + exp(-t))  # noqa: E731


def cov(x, y):
    a, b = prom(x), prom(y)
    return sum((p - a) * (q - b) for p, q in zip(x, y)) / len(x)


def pend(x, y, w=None):
    w = w or [F(1)] * len(x)
    a = sum(p * q for p, q in zip(w, x)) / F(sum(w))
    return sum(p * (q - a) * r for p, q, r in zip(w, x, y)) / F(sum(p * (q - a)**2 for p, q in zip(w, x)))


# Puntos con distinta precisión
x, y, w = [F(0), F(3), F(6)], [F(10), F(16), F(10)], [F(3), F(2), F(1)]
assert pend(x, y, w) == F(2, 5) and pend(x, y) == 0 and pend(x, y, [k * 7 for k in w]) == F(2, 5)
assert sum(p * q for p, q in zip(w, x)) / 6 == 2 and sum(p * q for p, q in zip(w, y)) / 6 == 12
c, o = [F(-6, 30), F(2, 30), F(4, 30)], [F(-3, 18), F(0), F(3, 18)]
for v in (c, o):
    assert sum(v) == 0 and sum(p * q for p, q in zip(v, x)) == 1
assert sum(p * q for p, q in zip(c, y)) == F(2, 5)
va, vo = sum(p * p / q for p, q in zip(c, w)), sum(p * p / q for p, q in zip(o, w))
d = [q - p for p, q in zip(c, o)]
assert va == F(1, 30) and vo == F(12, 324) and vo == va + sum(p * p / q for p, q in zip(d, w))
cerca(vo / va, 1.11, .002)
comprueba("varianza-desigual", F(400 * 20 + 100 * 30, 500), F(1, 4) / F(1, 16))

# Error en la variable explicativa
real, err, cons = [F(v) for v in (10, 10, 20, 20)], [F(v) for v in (-5, 5, -5, 5)], [F(v) for v in (20, 20, 40, 40)]
dijo = [a + b for a, b in zip(real, err)]
assert cov(real, cons) == cov(dijo, cons) == 50 and cov(real, real) == cov(err, err) == 25 and cov(dijo, dijo) == 50 and cov(real, err) == cov(err, cons) == 0
assert pend(real, cons) == 2 and pend(dijo, cons) == 1 and pend(real, [a + b for a, b in zip(cons, err)]) == 2
assert F(3) / F(6, 10) == 5 and 1 / F(125, 100) == F(8, 10)
comprueba("error-en-x", F(3) / F(3, 4), F(40, 50) * 4)


# Control mal medido
def queda(rho, r):
    """Resuelve las dos ecuaciones normales: x y el control z' = z + u, con y = z."""
    a, b, d, e, f = F(1), rho, 1 / r, rho, F(1)
    return (e * d - b * f) / (a * d - b * b)


for rho in (F(3, 10), F(6, 10)):
    for r in (F(1, 5), F(1, 2), F(8, 10), F(1)):
        assert queda(rho, r) == rho * (1 - r) / (1 - rho**2 * r)
cerca(queda(F(6, 10), F(1, 2)), .37, .005), cerca(queda(F(6, 10), F(8, 10)), .17, .005), cerca(queda(F(6, 10), F(1)), 0, 1e-12)
comprueba("control-mal-medido", queda(F(1, 2), F(1, 2)), 100 * F(30, 50))

# Correlación parcial
par = lambda a, b, c: (a - b * c) / sqrt((1 - b * b) * (1 - c * c))  # noqa: E731
cerca(par(.48, .8, .6), 0, 1e-12), cerca(par(.72, .8, .6), .5, 1e-12), cerca(par(.1, .5, -.5), .47, .004)
u1, u2, z = [F(v) for v in (1, 1, -1, -1, 1, 1, -1, -1)], [F(v) for v in (1, -1, 1, -1, 1, -1, 1, -1)], [F(v) for v in (1, 1, 1, 1, -1, -1, -1, -1)]
zap, pal = [.8 * float(a) + .6 * float(b) for a, b in zip(z, u1)], [.6 * float(a) + .8 * (.5 * float(b) + sqrt(.75) * float(c)) for a, b, c in zip(z, u1, u2)]
co = lambda a, b: sum(p * q for p, q in zip(a, b)) / 8  # noqa: E731
cerca(par(co(zap, pal), co(zap, z), co(pal, z)), .5, 1e-9), cerca(co(zap, pal), .72, 1e-9)
comprueba("correlacion-parcial", par(.6, .6, .6), .9 * .5)

# Recta para sí o no
assert F(90 - 60, 200) == F(15, 100) and 20 + 15 * 4 == 80 and 20 + 15 * 6 == 110
comprueba("recta-si-no", 25 + 12 * 7, 100 * F(112 - 80, 400))

# Proporciones
assert prom([0, 0, 20, 60]) == 20 and prom([0, 40, 60, 100]) == 50
cerca(logit(.5) - logit(.2), 1.39, .005), cerca(exp(logit(.5) - logit(.2)), 4, 1e-9)
comprueba("regresion-proporcion", 100 * F(3, 4), 100 * F(9 + 95, 200))

# Máximo
top = lambda v, m=20: [min(k, m) for k in v]  # noqa: E731
assert prom([18, 26]) - prom([14, 18]) == 6 and prom(top([18, 26])) - prom([14, 18]) == 3
cerca(100 * (1 - Phi(.5)), 31, .2)
comprueba("valor-tope", 100 * (1 - Phi(1)), prom(top([17, 19, 23, 25])))

# Corte por el resultado
ta, no = [F(k) for k in (0, 1, 2) for _ in range(3)], [F(4 + 2 * k + e) for k in (0, 1, 2) for e in (-2, 0, 2)]
f1, f2 = [(a, b) for a, b in zip(ta, no) if b >= 6], [(a, b) for a, b in zip(ta, no) if a >= 1]
assert pend(ta, no) == 2 and pend(*zip(*f1)) == 1 and pend(*zip(*f2)) == 2
comprueba("cortar-resultado", F(20 + 30, 2) - 20, 100 * F(100, 200))

# Heckman
lam = lambda c: phi(c) / Phi(c)  # noqa: E731
n = 200000
for c in (0, 1, -1.3):  # la integral del plan, por rectángulos
    h = (10 + c) / n
    cerca(sum((-c + (i + .5) * h) * phi(-c + (i + .5) * h) for i in range(n)) * h / Phi(c), lam(c), 1e-6)
    cerca((lam(c + 1e-5) - lam(c - 1e-5)) / 2e-5, -lam(c) * (c + lam(c)), 1e-6)
cerca(lam(0), .798, .0005), cerca(lam(1), .288, .0005), cerca(2000 + 500 * lam(0), 2399, .5), cerca(2000 + 500 * lam(1), 2144, .5), cerca(Phi(1), .841, .0005), cerca(phi(1), .242, .0005)
comprueba("heckman", lam(0), 2300 - 400 * F(1, 2))

# Curvas suaves
assert [a + 2 * b for a, b in ((100, 0), (60, 4), (50, 20))] == [100, 68, 90] and [a + 20 * b for a, b in ((100, 0), (60, 4), (50, 20))] == [100, 140, 450]
comprueba("curva-suave", 40 + 5 * 12, F(40, 4))

# Persona y población
m9 = lambda p: 9 * p / (1 - p) / (1 + 9 * p / (1 - p))  # noqa: E731
assert m9(F(1, 10)) == F(1, 2) and m9(F(9, 10)) == F(81, 82)
pob = (m9(F(1, 10)) + m9(F(9, 10))) / 2
cerca(100 * pob, 74.4, .05), cerca(pob / (1 - pob), 2.9, .02), cerca(100 * F(81, 82), 98.8, .03)
comprueba("efecto-poblacion", F(80 + 40, 2) - F(50 + 10, 2), F(75, 25))


# Eventos que se excluyen
def cif(h, k):
    s, i, o, g = F(1), F(0), F(0), F(1)
    for a, b in zip(h, k):
        i, o, s, g = i + s * a, o + s * b, s * (1 - a - b), g * (1 - a)
        assert i + o + s == 1 and 1 - g >= i
    return i, o, s, 1 - g


h, k = [F(1, 10), F(2, 10)], [F(4, 10), F(4, 10)]
assert cif(h, k) == (F(2, 10), F(6, 10), F(2, 10), F(28, 100)) and cif(k, h)[3] == F(64, 100)
i, _, _, g = cif(h, [F(0)] * 2)
assert i == g
comprueba("riesgos-competidores", 100 * F(20 + 20, 200), 100 * F(6, 10) * F(1, 10))

# Selección automática
cerca(100 * (1 - .95**20), 64, .2)
comprueba("seleccion-por-pasos", 60 * F(5, 100), 100 * (1 - .95**10))
