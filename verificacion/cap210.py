"""Capítulo 210: partes de un total."""
from fractions import Fraction as F
from itertools import combinations
from math import exp, log, sqrt

from comun import *  # noqa: F403


def cov(p, q):
    mp, mq = F(sum(p), len(p)), F(sum(q), len(q))
    return sum((a - mp) * (b - mq) for a, b in zip(p, q)) / len(p)


# Parte y cantidad
assert F(600, 1500) == F(4, 10) == F(1, 2) * F(12, 10) / F(15, 10)
assert F(50, 1000) == F(5, 100) and F(50, 625) == F(8, 100)
comprueba("parte-cantidad", F(25, 100) * 700 - F(20, 100) * 1000, 40 * F(110, 125))

# Suma fija
g = [[50, 60, 40, 50], [30, 20, 30, 40], [20, 20, 30, 10]]
assert all(sum(h) == 100 for h in zip(*g))
assert [cov(a, a) for a in g] == [50] * 3 and all(cov(a, b) == -25 for a, b in combinations(g, 2))
y = [3, 1, 4, 9]
assert sum(cov(y, a) for a in g) == 0
comprueba("suma-fija", F(-1, 5), F(5 - 9 - 4, 2), 3 - 1)

# Razón entre partes
assert F(500, 800) == F(625, 1000) and F(500, 800) / F(300, 800) == F(500, 1000) / F(300, 1000) == F(5, 3)
cerca(log(5 / 3), 0.51, 0.005)
cerca(0.10 + 0.12 - 2 * 0.08, 0.06, 1e-9)
comprueba("razon-partes", 100 * F(40, 50), log(4), 0.04 + 0.09 - 0.04)

# Centro de varios repartos
geo = [sqrt(a * b) for a, b in ((90, 40), (5, 40), (5, 20))]
for v, r in zip(geo, (60, 14.1, 10)):
    cerca(v, r, 0.05)
aj = [100 * v / sum(geo) for v in geo]
for v, r in zip(aj, (71.3, 16.8, 11.9)):
    cerca(v, r, 0.05)
cerca(aj[0] / aj[1], sqrt(18), 1e-9)
cerca(65 / 22.5, 2.9, 0.05)
comprueba("centro-partes", sqrt(9 * 1), 100 * F(30, 60))

# Partes en cero
assert F(60) * F(99, 100) == F(594, 10) and F(594, 396) == F(3, 2)
cerca(100 * 61 / 103, 59.2, 0.05)
cerca(100 * 41 / 103, 39.8, 0.05)
cerca(61 / 41, 1.49, 0.005)
cerca(log(39.6), 3.7, 0.05)
cerca(log(399.6), 6.0, 0.05)
cerca(log(399.6) - log(39.6), 2.3, 0.05)
comprueba("cero-partes", 80 * F(98, 100), log(0.5 / 0.05))


# Regresión de un reparto
def partes(x, b=(-0.5, -0.1, 0.0), a=(50, 30, 20)):
    e = [p * exp(c * x) for p, c in zip(a, b)]
    return [100 * v / sum(e) for v in e]


for v, r in zip(partes(1), (39.1, 35.0, 25.8)):
    cerca(v, r, 0.05)
for v, w in zip(partes(1), partes(1, (-0.4, 0, 0.1))):  # otra referencia, las mismas partes
    cerca(v, w, 1e-9)
prom = 0.5 * -0.5 + 0.3 * -0.1
cerca(prom, -0.28, 1e-9)
h = 1e-6
for i, (p, b) in enumerate(((50, -0.5), (30, -0.1), (20, 0))):
    cerca((partes(h)[i] - partes(-h)[i]) / (2 * h), p * (b - prom), 1e-5)
cerca(30 * (-0.1 - prom), 5.4, 1e-9)
comprueba("reparto-resultado", 100 * F(2, 4), 0.6 * -1, 40 * (-0.2 + 0.5))

# Partes que explican: con la suma fija, cambiar la que falta es restar su coeficiente
b = dict(pantalla=0, estudio=F(3), sueno=F(3, 2), resto=F(1, 2))
dia = dict(pantalla=5, estudio=3, sueno=8, resto=8)
nota = lambda d: sum(b[k] * v for k, v in d.items())
otro = {k: v - b["estudio"] for k, v in b.items()}
assert nota(dia) - sum(otro[k] * v for k, v in dia.items()) == 24 * b["estudio"]  # solo cambia la constante
assert b["estudio"] - b["sueno"] == F(3, 2) and b["estudio"] - b["resto"] == F(5, 2) and b["resto"] - b["sueno"] == -1
comprueba("partes-explican", 4 - (-1), otro["sueno"])


# Cambio de minutos
def cambio(m, e=20, s=600, k=4):
    return k * (log((e + m) / (s - m)) - log(e / s))


cerca(cambio(10), 1.7, 0.05)
cerca(cambio(-10), -2.8, 0.05)
cerca(cambio(10) / 4, 0.42, 0.005)
assert 4 < 4 * log(1.5) / (4 * log(1.1)) < 4.5
comprueba("mover-tiempo", 5 * log(2), 4 * log(1.1))


# Diferencia entre dos repartos
def disimilitud(p, q):
    return F(sum(abs(a - c) for a, c in zip(p, q)), 2)


def aitchison(p, q):
    d = [log(a / c) for a, c in zip(p, q)]
    return sqrt(sum((v - sum(d) / len(d)) ** 2 for v in d))


assert disimilitud((50, 30, 20), (40, 30, 30)) == 10
ini, ca, cb = (1, 49, 50), (3, 47, 50), (1, 47, 52)
assert disimilitud(ini, ca) == disimilitud(ini, cb) == 2
cerca(aitchison(ini, ca), 0.91, 0.005)
cerca(aitchison(ini, cb), 0.06, 0.005)
cerca(aitchison(ini, ca) / aitchison(ini, cb), 16, 0.5)
comprueba("distancia-partes", disimilitud((60, 30, 10), (40, 40, 20)), F(6, 2))

# Triángulo: las distancias a los tres lados suman la altura
R = sqrt(3) / 2
for a, c, d in ((80, 10, 10), (34, 33, 33), (50, 50, 0), (5, 50, 45)):
    assert a + c + d == 100
    x, z = (c + d / 2) / 100, d * R / 100
    da = abs(R * (1 - x) - z / 2)  # al lado de B y C
    db = abs(R * x - z / 2)
    cerca(da / R, a / 100, 1e-9)
    cerca(db / R, c / 100, 1e-9)
    cerca(z / R, d / 100, 1e-9)
comprueba("triangulo-partes", 100 - 20 - 50, F(10 + 50, 2))

# Reparto de puntos
assert [100 * F(v, 10) for v in (4, 3, 2, 1)] == [40, 30, 20, 10]
comprueba("repartir-puntos", F(100, 5), F(-1, 4))
