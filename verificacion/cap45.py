"""Capítulo 45: valor de una evaluación, varias mediciones, efecto inflado, casos y revisión de estudios."""
import random
from fractions import Fraction as F
from itertools import product
from math import erfc, exp, pi, sqrt

from comun import cerca, comprueba

random.seed(45)


# Valor de la información: se recorren los estados del programa y del estudio, y se elige la mejor regla de decisión.
def vale(p, G, L, poder, alfa):
    """Lo mejor que se logra si la decisión puede depender del resultado del estudio."""
    casos = [(p * poder, G, 1), (p * (1 - poder), G, 0), ((1 - p) * alfa, -L, 1), ((1 - p) * (1 - alfa), -L, 0)]
    return max(sum(q * g * regla[r] for q, g, r in casos) for regla in product((0, 1), repeat=2))
azar = lambda: F(random.randint(1, 99), 100)
for _ in range(300):
    p, G, L, poder, alfa = azar(), F(random.randint(1, 30)), F(random.randint(1, 30)), azar(), azar()
    hoy = max(p * G - (1 - p) * L, 0)
    assert vale(p, G, L, 1, 0) - hoy == min(p * G, (1 - p) * L)
    if poder >= alfa:  # un estudio que acierta más de lo que se equivoca: ampliar con resultado positivo, o ignorarlo
        ve = max(p * poder * G - (1 - p) * alfa * L, hoy) - hoy
        assert vale(p, G, L, poder, alfa) - hoy == ve and 0 <= ve <= min(p * G, (1 - p) * L)
    q = L / (G + L)
    assert q * G == (1 - q) * L == G * L / (G + L) >= min(p * G, (1 - p) * L)
ve = lambda p, G=10, L=6, b=.8, a=.05: vale(p, G, L, b, a) - max(p * G - (1 - p) * L, 0)
for p, v, e in ((.1, 1, .53), (.5, 3, 1.85), (.9, .6, 0)):
    cerca(min(p * 10, (1 - p) * 6), v), cerca(ve(p), e, 1e-9)
# Con 0.9, un resultado negativo viene más veces de un estudio equivocado que de un programa que falla.
assert .9 * .2 > .1 * .95 and 1.85 / .4 > 4
cerca(6 / 16, .375), cerca(60 / 16, 3.75)


# Varias mediciones: se arma la matriz de covarianzas ronda por ronda y se suma.
def varianza(m, r, rho, b):
    pesos = [-b / m] * m + [F(1, r)] * r
    return sum(x * y * (1 if i == j else rho) for i, x in enumerate(pesos) for j, y in enumerate(pesos))
def ajustada(m, r, rho):
    return (1 + (r - 1) * rho) / r - m * rho ** 2 / (1 + (m - 1) * rho)
for m, r in product(range(1, 5), range(1, 6)):
    for rho in (F(1, 10), F(3, 10), F(1, 2), F(4, 5)):
        mejor = rho / ((1 + (m - 1) * rho) / m)
        assert varianza(m, r, rho, F(0)) == (1 + (r - 1) * rho) / r and varianza(m, r, rho, F(1)) == (1 - rho) * (F(1, r) + F(1, m))
        assert varianza(m, r, rho, mejor) == ajustada(m, r, rho) <= min(varianza(m, r, rho, mejor + d) for d in (F(-1, 50), F(1, 50)))
        assert ((1 + rho) / 2 < 1 - rho ** 2) == (rho < F(1, 2))
ee = lambda f: 1000 * sqrt(2 / 400 * f)
for f, e in ((1, 70.7), (1.4, 83.7), (.91, 67.5), (.65, 57.0), (float(ajustada(1, 3, F(3, 10))), 47.1)):
    cerca(ee(f), e, .06)
cerca(float(varianza(1, 3, F(3, 10), F(1))), .933, .001), cerca(1 - .65 / .91, .29, .005), cerca(1.4 / .65, 2.15, .005)

# Efecto inflado: fórmula de la normal cortada, y además sumando la curva en pasos chicos.
fi, Fi = lambda z: exp(-z * z / 2) / sqrt(2 * pi), lambda z: erfc(-z / sqrt(2)) / 2
def inflado(l, c=1.96):
    a, b = 1 - Fi(c - l), Fi(-c - l)
    return a + b, (fi(c - l) + l * a + fi(c + l) - l * b) / (a + b) / l, b / (a + b)
for l, po, ex, sg in ((2.8, .80, 1.1, 0), (2, .52, 1.4, 0), (1, .17, 2.5, .01), (.5, .08, 4.8, .09)):
    a, b, c = inflado(l)
    cerca(a, po, .005), cerca(b, ex, .05), cerca(c, sg, .005)
    Z = [l - 9 + k / 500 for k in range(9001)]
    S = [z for z in Z if abs(z) > 1.96]
    cerca(sum(abs(z) * fi(z - l) for z in S) / sum(fi(z - l) for z in S) / l, b, .01)
cerca(5 * inflado(1)[1], 12.5, .06), cerca(1.96 * 5, 9.8), cerca(1 / inflado(1)[0], 6, .2)

# Respuestas para agradar, efecto por contexto e historias.
assert (80 - 50, 42 - 34, (80 - 42) - (50 - 34)) == (30, 8, 22) and (16 * 6 + 24) / 40 == 3 and 9 / 60 == .15

# Doce municipios: la tabla de verdad, contada caso por caso.
M = [(1, 1, 1, 1)] * 2 + [(1, 1, 0, 1)] * 3 + [(1, 0, 1, 0), (0, 1, 1, 0)] + [(0, 0, 1, 1)] * 2 + [(0, 0, 1, 0)] + [(0, 0, 0, 0)] * 2
exitos = [m for m in M if m[3]]
ae, solos = [m for m in M if m[0] and m[1]], [m for m in M if m[:3] == (0, 0, 1)]
assert len(M) == 12 and len(exitos) == 7 and len(ae) == sum(m[3] for m in ae) == 5 and (len(solos), sum(m[3] for m in solos)) == (3, 2)
assert all(any(not m[i] for m in exitos) for i in range(3)) and sum(m[0] for m in exitos) == 5
assert {c for c in product((0, 1), repeat=3)} - {m[:3] for m in M} == {(1, 0, 0), (0, 1, 0)}
cerca(5 / 7, .71, .005)

# Revisión de estudios.
assert 640 - 140 == 500 and 500 - 440 == 60 and 60 - 30 - 18 == 12

comprueba("valor-informacion", min(.7 * 20, .3 * 10), 3 / 12, vale(.5, 8, 8, .6, .1))
comprueba("varias-mediciones", 100 * float(varianza(1, 3, F(1, 10), F(0))), float(ajustada(1, 2, F(1, 2))), .6)
comprueba("efecto-inflado", 1.96 * 3, 10 / 5)
comprueba("complacencia", (70 - 50) - (45 - 40))
comprueba("evaluacion-realista", 30 * 40 / 120)
comprueba("cambio-significativo", 6 * 2)
comprueba("comparacion-cualitativa", 6 / 8, 2 ** 5)
comprueba("revision-estudios", 900 - 200 - 610 - 75)
print("Capítulo 45: valor de una evaluación, varias mediciones, efecto inflado y casos, sin diferencias.")
