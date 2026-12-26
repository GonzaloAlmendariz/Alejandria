"""Capítulo 209: controles según un diagrama causal."""
from fractions import Fraction as F
from itertools import product
from math import comb, sqrt

from comun import *  # noqa: F403


def parcial(xy, xm, my):
    return (xy - xm * my) / sqrt((1 - xm * xm) * (1 - my * my))


# Caminos: con flechas a y b, la correlación es ab y se anula al fijar el medio
for a, b in product((0.2, 0.5, 0.8), repeat=2):
    cerca(parcial(a * b, a, b), 0, 1e-12)
    assert parcial(0, a, b) < 0
    for c in (0.3, 0.9):  # X <- Z -> W -> Y con W fija
        cerca(parcial(a * c * b, a * c, b), 0, 1e-12)
cerca(parcial(0, 0.6, 0.6), -0.5625, 1e-9)
cerca(0.2 + 0.6 * 0.5, 0.5, 1e-9)
# el choque, con todas las combinaciones de dos causas de una moneda: Z sube si alguna de las dos está
casos_z = [(x, y) for x, y in product((0, 1), repeat=2) if x or y]
px = sum(x for x, _ in casos_z) / 3
assert sum(x * y for x, y in casos_z) / 3 - px * px < 0
comprueba("camino-abierto", 0.3 + 0.4 * 0.5, parcial(0, 0.5, 0.6), 0.8 * 0.5 * 0.5)

# Puerta trasera
gente, recibe = (F(6, 10), F(4, 10)), (F(2, 10), F(7, 10))
con, sin = (F(6, 10), F(3, 10)), (F(5, 10), F(2, 10))
aj1, aj0 = sum(g * y for g, y in zip(gente, con)), sum(g * y for g, y in zip(gente, sin))
assert (aj1, aj0) == (F(48, 100), F(38, 100))
t = sum(g * r for g, r in zip(gente, recibe))
mez1, mez0 = [g * r / t for g, r in zip(gente, recibe)], [g * (1 - r) / (1 - t) for g, r in zip(gente, recibe)]
assert mez1 == [F(3, 10), F(7, 10)] and mez0 == [F(8, 10), F(2, 10)]
sim1, sim0 = sum(m * y for m, y in zip(mez1, con)), sum(m * y for m, y in zip(mez0, sin))
assert (sim1, sim0) == (F(39, 100), F(44, 100))
# lo mismo con pesos: cada capacitado pesa 1 entre su probabilidad de serlo
assert sum(g * r * y / r for g, r, y in zip(gente, recibe, con)) == aj1
comprueba("puerta-trasera", F(3, 10) * 20 + F(7, 10) * 10, F(90 + 3 * 50, 4))

# Listas de controles
comprueba("conjunto-control", 3 * 2, 0.3 * 0.2)


# Control previo con forma de M: T <- A -> Z <- B -> Y
def eme(c):
    xz, zy = c * c, c * c
    return (0 - xz * zy) / (1 - xz * xz)


for c, v in ((0.3, -0.01), (0.5, -0.07), (0.65, -0.22), (0.7, -0.316)):
    assert 2 * c * c <= 1  # Z no puede quedar explicada en más de 100 %
    cerca(eme(c), v, 0.005)
assert eme(0.65) / eme(0.5) > 3 and 2 * 0.71**2 > 1 > 2 * 0.7**2
comprueba("control-antes", eme(0.7), 0.25 / 0.0667)


# Control que solo explica la participación
def agranda(s, a):
    # coeficiente de X al controlar Z, con r_xy = s, r_xz = a, r_zy = 0 porque X no tiene efecto
    return (s - a * 0) / (1 - a * a)


for a, v in ((0, 0.20), (0.3, 0.22), (0.6, 0.31), (0.8, 0.56)):
    cerca(agranda(0.4 * 0.5, a), v, 0.005)
comprueba("control-instrumento", agranda(0.1, 0.5), 1 / sqrt(1 - 0.36))

# Coeficientes de los controles
assert 200 + F(2, 10) * 300 == 260
comprueba("coeficientes-controles", 120 + F(5, 100) * 400, 100 * F(20, 140))

# Puerta delantera: se rehace con la causa común a la vista. U vale 0 o 1 y no se usa en la fórmula
pm, base = (F(1, 10), F(7, 10)), {(0, 0): 16, (0, 1): 56, (1, 0): 34, (1, 1): 74}
frente = [sum((pm[t] if m else 1 - pm[t]) * (F(base[0, m]) + base[1, m]) / 2 for m in (0, 1)) for t in (0, 1)]
assert frente == [29, 53] and [(base[0, m] + base[1, m]) / 2 for m in (0, 1)] == [25, 65]
simple = [sum((pm[t] if m else 1 - pm[t]) * base[t, m] for m in (0, 1)) for t in (0, 1)]
assert simple == [20, 62]
# con U: P(U=1|T) = 0.2 o 0.8 y vacuna = u0 + 40 M + 30 U reproduce la tabla
for (s, m), v in base.items():
    assert 10 + 40 * m + 30 * F(2 + 6 * s, 10) == v
assert (F(7, 10) - F(1, 10)) * 40 == 24
comprueba("puerta-delantera", F(1, 2) * 30, F(4, 10) * 70 + F(6, 10) * 50)

# Programa por etapas
bien, sin2, con2 = (F(4, 10), F(7, 10)), (80, 40), (90, 50)
siempre, nunca = bien[1] * 90 + (1 - bien[1]) * 50, bien[0] * 80 + (1 - bien[0]) * 40
assert (siempre, nunca) == (78, 56)
a = (F(7, 10) * F(3, 10), F(3, 10) * F(8, 10))
b = (F(4, 10) * F(7, 10), F(6, 10) * F(2, 10))
cerca((a[0] * 90 + a[1] * 50) / sum(a) - (b[0] * 80 + b[1] * 40) / sum(b), 1, 0.5)
comprueba("confusor-cambia", F(6, 10) * 90 + F(4, 10) * 50, 100 * F(12, 22))

# Efecto en otra población
assert F(7, 10) * 4 + F(3, 10) * 10 == F(58, 10) and F(4, 10) * 4 + F(6, 10) * 10 == F(76, 10)
cerca(0.4 / 0.7, 0.57, 0.005)
assert F(7, 10) * 4 * F(4, 7) + F(3, 10) * 10 * 2 == F(76, 10)
comprueba("trasladar-efecto", F(2, 10) * 3 + F(8, 10) * 9, F(60, 25))

# Comprobación de un diagrama
cerca(parcial(0.45, 0.6, 0.5), 0.22, 0.005)
assert parcial(0.45, 0.6, 0.5) * 20 > 4
comprueba("probar-diagrama", 0.7 * 0.4, parcial(0.5, 0.6, 0.5))

# Construcción de un diagrama
assert comb(6, 2) == 15 and 15 - 8 == 7
comprueba("dibujar-diagrama", comb(5, 2) - 6, comb(8, 2))

# Causa de un caso: el mínimo, con todas las formas de repartir 1000 personas
r1, r0 = 12, 4  # por mil
minimo = min(F(dano, r1) for dano in range(r1 + 1) if r1 - dano <= r0)  # con dano = casos que solo ocurren con la exposición
assert minimo == F(2, 3) == 1 - F(r0, r1)
cerca(1 - 1 / 1.5, 0.33, 0.005)
cerca(1 - 1 / 6, 0.83, 0.005)
comprueba("causa-de-un-caso", 100 * (1 - 1 / 2.5), 1 / 0.25)
