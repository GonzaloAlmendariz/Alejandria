"""Capítulo 202: metaanálisis en detalle."""
from fractions import Fraction as F
from math import comb, log, pi, sqrt

from comun import *  # noqa: F403


def junta(y, v):
    """Promedio con pesos uno entre la varianza y su error."""
    w = [1 / x for x in v]
    return sum(a * b for a, b in zip(w, y)) / sum(w), 1 / sqrt(sum(w)), [x / sum(w) for x in w]


def recta(x, y, w):
    """Recta con pesos: intercepto y pendiente."""
    s = sum(w)
    mx, my = sum(a * b for a, b in zip(w, x)) / s, sum(a * b for a, b in zip(w, y)) / s
    b = sum(p * (q - mx) * (r - my) for p, q, r in zip(w, x, y)) / sum(p * (q - mx) ** 2 for p, q in zip(w, x))
    return my - b * mx, b


def potencia(z, c=1.96):
    return Phi(z - c) + Phi(-z - c)


# Gráfico de bosque
Y, E = [0.10, 0.25, 0.40, 0.05, 0.30], [0.05, 0.10, 0.20, 0.08, 0.15]
m, ee, w = junta(Y, [e * e for e in E])
cerca(sum(1 / e**2 for e in E), 725.7, 0.05)
cerca(m, 0.13, 0.005)
cerca(ee, 0.04, 0.005)
cerca(m - 1.96 * ee, 0.06, 0.005)
cerca(m + 1.96 * ee, 0.21, 0.005)
assert [round(100 * x) for x in w] == [55, 14, 3, 22, 6]
comprueba("grafico-bosque", (8.84 - 1) / 3.92, 100 * F(1) / (1 + 2 * F(1, 4)))

# Efectos aleatorios, con fracciones
y, v = [2, 6, 10], [F(1), F(1), F(4)]
p = [1 / x for x in v]
W = sum(p)
mu = sum(a * b for a, b in zip(p, y)) / W
Q = sum(a * (b - mu) ** 2 for a, b in zip(p, y))
Cc = W - sum(a * a for a in p) / W
assert Q == 16 and Cc == F(4, 3) and (Q - 2) / Cc == F(21, 2)
m, e, w = junta(y, [1 + 10.5, 1 + 10.5, 4 + 10.5])
cerca(m, 5.70, 0.005)
cerca(e, 2.03, 0.005)
assert [round(100 * x) for x in w] == [36, 36, 28]
cerca(m - 4.3027 * e, -3.0, 0.05)
cerca(m + 4.3027 * e, 14.4, 0.05)
cerca(m - 1.96 * e, 1.7, 0.05)
cerca(m + 1.96 * e, 9.7, 0.05)
cerca(float(mu) - 1.96 / 1.5, 3.4, 0.05)
cerca(float(mu) + 1.96 / 1.5, 6.0, 0.05)
# La esperanza de Q, sumando varianza por varianza
tau2, k = F(7, 3), 3
var = [x + tau2 for x in v]
EQ = sum(a * b for a, b in zip(p, var)) - sum(a * a * b for a, b in zip(p, var)) / W
assert EQ == k - 1 + tau2 * Cc
cerca(sqrt(6 / 8), 0.87, 0.005)
comprueba("pesos-aleatorios", F(15 - 5, 20), 100 * F(25, 42), sqrt(F(2 + 6, 8)))

# Conversiones
cerca((2.56 - 0.60) / 3.92, 0.50, 1e-9)
cerca(2.5 * sqrt(1 / 50 + 1 / 50), 0.5, 1e-9)
lo = log((0.6 / 0.4) / (0.45 / 0.55))
cerca(lo, 0.61, 0.005)
cerca(sqrt(3) / pi, 0.551, 0.0005)
cerca(lo * sqrt(3) / pi, 0.33, 0.005)
cerca(3 / (4 * 20 - 9), 0.04, 0.005)
cerca(0.5 * (1 - 3 / 391), 0.496, 0.0005)
comprueba("convertir-efectos", 3 * sqrt(1 / 40 + 1 / 60), (log(4) - log(1)) / (2 * 1.96))

# Eventos raros
def mh(tablas):
    """Cada tabla: casos y total con programa, casos y total sin él."""
    return sum(F(a * (n2 - c), n1 + n2) for a, n1, c, n2 in tablas) / sum(F((n1 - a) * c, n1 + n2) for a, n1, c, n2 in tablas)


cerca(mh([(0, 100, 2, 100), (1, 200, 3, 200), (0, 50, 0, 50)]), 0.20, 0.005)
cerca((0.1 * 36.1) / (40.1 * 4.1), 0.02, 0.005)
comprueba("sucesos-raros-meta", (0.5 / 40.5) / (4.5 / 36.5), mh([(1, 100, 4, 100), (0, 100, 3, 100)]))

# Metarregresión
x, y = [1, 2, 3, 4, 5], [1, 6, 4, 9, 10]
a, b = recta(x, y, [F(1)] * 5)
var = F(sum((q - 6) ** 2 for q in y), 4)
res = sum((q - a - b * h) ** 2 for h, q in zip(x, y)) / 3
assert var == F(27, 2) and b == F(21, 10) and res == F(33, 10)
cerca(1 - float((res - 1) / (var - 1)), 0.82, 0.005)
comprueba("metarregresion", 100 * (1 - F(6, 9)), (0.40 - 0.25) / sqrt(0.06**2 + 0.08**2))

# Resultados repetidos: varianza del promedio, sumando la tabla de covarianzas
def ee_m(e, m, r):
    return sqrt(sum(e * e * (1 if i == j else r) for i in range(m) for j in range(m))) / m


cerca(ee_m(0.2, 4, 1), 0.2, 1e-9)
cerca(ee_m(0.2, 4, 0), 0.1, 1e-9)
cerca(ee_m(0.2, 4, 0.6), 0.167, 0.0005)
cerca((ee_m(0.2, 4, 0.6) / 0.1) ** 2, 2.8, 1e-9)
comprueba("efectos-repetidos", ee_m(0.2, 2, 0.5), F(90, 3))

# Comparación indirecta
V = 2 * 100**2 / 500
assert V == 40
cerca(sqrt(V), 6.3, 0.05)
cerca(sqrt(2 * V), 8.9, 0.05)
cerca(30 - 1.96 * sqrt(V), 17.6, 0.05)
cerca(20 + 1.96 * sqrt(V), 32.4, 0.05)
cerca(10 - 1.96 * sqrt(2 * V), -7.5, 0.05)
cerca(10 + 1.96 * sqrt(2 * V), 27.5, 0.05)
assert 4 * F(1, 500) == 2 * F(1, 250)
comprueba("comparacion-indirecta", sqrt(0.06**2 + 0.08**2), F(1600, 4))

# Red
m, e, w = junta([4, 10], [36, 64])
cerca(m, 6.2, 0.05)
cerca(e, 4.8, 0.05)
cerca(w[0], 0.64, 0.005)
cerca(m - 1.96 * e, -3.2, 0.05)
cerca(m + 1.96 * e, 15.6, 0.05)
comprueba("red-comparaciones", junta([0, 0], [9, 16])[1], 12 / sqrt(9 + 16))

# Egger, PET y PEESE
E5, Y5 = [0.1, 0.2, 0.3, 0.4, 0.5], [0.14, 0.30, 0.36, 0.50, 0.60]
W5 = [1 / e**2 for e in E5]
a, b = recta([1 / e for e in E5], [q / e for q, e in zip(Y5, E5)], [1] * 5)
cerca(a, 1.19, 0.005)
cerca(b, 0.03, 0.005)
cerca(junta(Y5, [e * e for e in E5])[0], 0.21, 0.005)
cerca(recta(E5, Y5, W5)[0], b, 1e-9)
cerca(recta([e * e for e in E5], Y5, W5)[0], 0.14, 0.005)
comprueba("prueba-egger", 1.5 * 0.2 + 0.05, 1.8 / 0.6)
comprueba("corregir-embudo", 0.25 - 0.10 * (0.45 - 0.25) / (0.30 - 0.10), F(10 + 20 + 30 + 40 + 50 + 60 - 10 + 0, 800))

# Curva p: con potencia de 80 % el estadístico está centrado en 2.8016
pot = {q: potencia(2.8016, z) for q, z in ((1, 2.575829), (4, 2.053749), (5, 1.959964))}
cerca(pot[5], 0.80, 0.0005)
cerca(pot[1] / pot[5], 0.74, 0.005)
cerca((pot[5] - pot[4]) / pot[5], 0.03, 0.005)
assert [comb(12, i) for i in (9, 10, 11, 12)] == [220, 66, 12, 1]
cerca(299 / 4096, 0.073, 0.0005)
comprueba("curva-p", 60 * F(1, 5), F(1, 2) ** 6)

# Dejar uno fuera
for i, r in enumerate([0.17, 0.11, 0.12, 0.16, 0.12]):
    cerca(junta(Y[:i] + Y[i + 1:], [e * e for e in E[:i] + E[i + 1:]])[0], r, 0.005)
comprueba("dejar-uno-fuera", F(4 * 5 - 14, 3), (0.14 - 0.8 * 0.10) / (1 - 0.8))

# Potencia
for k, e, q in ((5, 0.110, 0.45), (10, 0.077, 0.73), (15, 0.063, 0.89)):
    cerca(sqrt(0.06 / k), e, 0.0005)
    cerca(potencia(0.2 / sqrt(0.06 / k)), q, 0.005)
cerca(sqrt(4 / 1000 + 0.02), 0.155, 0.0005)
comprueba("potencia-meta", sqrt((0.05 + 0.04) / 9), 0.2 / sqrt(4))
