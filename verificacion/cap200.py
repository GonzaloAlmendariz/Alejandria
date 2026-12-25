"""Capítulo 200: epidemiología."""
from datetime import date, timedelta
from fractions import Fraction as F
from math import exp, log, sqrt

from comun import *  # noqa: F403

rr = lambda a, n, c, m: F(a, n) / F(c, m)  # noqa: E731
om = lambda a, b, c, d: F(a * d, b * c)  # noqa: E731


def margen(centro, *celdas):
    e = sqrt(sum(1 / x for x in celdas))
    return e, centro * exp(-1.96 * e), centro * exp(1.96 * e)


# Tasa de ataque: el almuerzo y el banquete de los CDC
P = {(1, 1): (36, 60), (1, 0): (6, 10), (0, 1): (1, 10), (0, 0): (2, 20)}
junta = lambda f: tuple(sum(v[i] for k, v in P.items() if f(k)) for i in (0, 1))  # noqa: E731
assert junta(lambda k: k[0]) == (42, 70) and junta(lambda k: not k[0]) == (3, 30) and junta(lambda k: k[1]) == (37, 70) and junta(lambda k: not k[1]) == (8, 30)
assert junta(lambda k: True) == (45, 100) and rr(42, 70, 3, 30) == 6
cerca(rr(37, 70, 8, 30), 1.98, 0.005), cerca(F(37, 70), 0.53, 0.005), cerca(F(8, 30), 0.27, 0.005)
cerca(F(53, 81), 0.65, 0.005), cerca(F(4, 35), 0.11, 0.005), cerca(F(43, 78), 0.55, 0.005), cerca(F(14, 38), 0.37, 0.005)
comprueba("tasa-ataque", rr(30, 48, 5, 40), 100 * F(36, 45))

# Curva epidémica
assert date(2026, 7, 3) - timedelta(20) == date(2026, 6, 13) and date(2026, 6, 24) - timedelta(10) == date(2026, 6, 14)
assert date(2026, 6, 24) + timedelta(20) == date(2026, 7, 14) and F(12, 4) == F(36, 12) == 3 and 31 - 17 == 17 - 3 == 14
comprueba("curva-brote", 30 - 12, F(12, 4))

# Casos y controles
a, b, c, d = 60, 9940, 80, 39920
assert (a + b, c + d) == (10000, 40000) and rr(a, a + b, c, c + d) == 3
cerca(om(a, b, c, d), 3.01, 0.005), cerca(F(280, b + d), 0.0056, 0.00005)
assert om(60, 56, 80, 224) == 3 == om(60, 112, 80, 448)
cerca(F(60, 116), 0.52, 0.005), cerca(F(60, 172), 0.35, 0.005), cerca(F(80, 304), 0.26, 0.005)
for f1, f0 in ((1, F(1, 50)), (F(1, 2), F(1, 9))):
    assert om(f1 * a, f0 * b, f1 * c, f0 * d) == om(a, b, c, d)
    assert om(f1 * a, f0 * (a + b), f1 * c, f0 * (c + d)) == 3
e, lo, hi = margen(3, 60, 56, 80, 224)
cerca(e, 0.227, 0.0005), cerca(lo, 1.92, 0.005), cerca(hi, 4.68, 0.005)
assert [1 + F(1, m) for m in (1, 2, 4, 10)] == [2, F(3, 2), F(5, 4), F(11, 10)] and F(45, 45) / F(45, 135) == 3
comprueba("casos-controles", om(45, 45, 45, 135), 100 * (2 - F(5, 4)) / 2, om(48, 60, 72, 240))

# Pares
assert 20 + 30 == 50 and 20 + 10 == 30 and 20 + 30 + 10 + 40 == 100
cerca(om(50, 30, 50, 70), 2.33, 0.005)
e, lo, hi = margen(3, 30, 10)
cerca(e, 0.365, 0.0005), cerca(lo, 1.47, 0.005), cerca(hi, 6.14, 0.005)
assert 30 + 28 + 8 + 54 == 120
comprueba("pares-casos", F(28, 8), F((25 - 15) ** 2, 25 + 15))

# Sesgo de admisión
pob, s = (100, 900, 900, 8100), (F(28, 100), F(1, 10), F(1, 5), F(1, 100))
assert sum(pob) == 10000 and F(100 * 8100, 900 * 900) == 1 and [x * y for x, y in zip(pob, s)] == [28, 90, 180, 81]
cerca(F(28 * 81, 90 * 180), 0.14, 0.0005)
assert F(28 * 81, 90 * 180) == s[0] * s[3] / (s[1] * s[2]) and F(120, 80) / F(100, 100) == 1.5
comprueba("controles-hospital", F(30 * 5, 10 * 5), F(120, 80) / F(60, 140))


# Errores de memoria
def declarada(ec, eo, rc, ro, falso=0, n=200):
    A, B = rc * ec + falso * (n - ec), ro * eo + falso * (n - eo)
    return A, B, (A / (n - A)) / (B / (n - B))


A, B, r = declarada(100, 50, F(4, 5), F(4, 5), F(1, 10))
assert (A, B) == (90, 55) and om(100, 50, 100, 150) == 3
cerca(r, 2.16, 0.005)
A, B, r = declarada(60, 60, F(95, 100), F(7, 10))
assert (A, B) == (57, 42)
cerca(r, 1.50, 0.005)
comprueba("error-exposicion", F(4, 5) * 90 + F(1, 10) * 210, declarada(80, 80, 1, F(3, 4))[2])


# Razón común
def mh(*T):
    return sum(F(a * d, a + b + c + d) for a, b, c, d in T) / sum(F(b * c, a + b + c + d) for a, b, c, d in T)


def mhr(*T):
    """Cada tabla: enfermos y total con exposición, enfermos y total sin ella."""
    return sum(F(a * m, n + m) for a, n, c, m in T) / sum(F(c * n, n + m) for a, n, c, m in T)


T1, T2 = (40, 40, 20, 40), (6, 44, 20, 360)
TJ = tuple(x + y for x, y in zip(T1, T2))
assert TJ == (46, 84, 40, 400) and sum(TJ) == 570 and om(*T1) == 2 and TJ[0] + TJ[1] == 130 and 60 + 380 == 440
cerca(om(*T2), 2.45, 0.005), cerca(om(*TJ), 5.48, 0.005), cerca(mh(T1, T2), 2.12, 0.005)
w = [F(t[1] * t[2], sum(t)) for t in (T1, T2)]
cerca(w[0], 5.71, 0.005), cerca(w[1], 2.05, 0.005), cerca(F(1600, 140), 11.43, 0.005), cerca(F(2160, 430), 5.02, 0.005)
assert mh(T1, T2) == (w[0] * om(*T1) + w[1] * om(*T2)) / sum(w) and mh(T1, T2, (0, 0, 7, 93)) == mh(T1, T2)
assert mh((40, 40, 20, 40), (5, 45, 20, 360)) == 2 and om(45, 85, 40, 400) > 5      # iguales por dentro, más de 5 juntas
cerca(mhr((40, 80, 20, 60), (6, 50, 20, 380)), 1.63, 0.005)
# Error estándar de Robins, Breslow y Greenland
R, S = [F(t[0] * t[3], sum(t)) for t in (T1, T2)], w
P1, Q1 = [F(t[0] + t[3], sum(t)) for t in (T1, T2)], [F(t[1] + t[2], sum(t)) for t in (T1, T2)]
v = sum(p * x for p, x in zip(P1, R)) / (2 * sum(R) ** 2) + sum(p * y + q * x for p, q, x, y in zip(P1, Q1, R, S)) / (2 * sum(R) * sum(S)) + sum(q * y for q, y in zip(Q1, S)) / (2 * sum(S) ** 2)
g = float(mh(T1, T2))
cerca(g * exp(-1.96 * sqrt(v)), 1.20, 0.005), cerca(g * exp(1.96 * sqrt(v)), 3.75, 0.005)
assert rr(12, 40, 6, 60) == 3 and rr(5, 100, 4, 200) == 2.5
comprueba("mantel-haenszel", mh((20, 30, 10, 40), (10, 40, 30, 120)), mhr((12, 40, 6, 60), (5, 100, 4, 200)))


# Fracción atribuible
def fap(p, r):
    return p * (r - 1) / (1 + p * (r - 1))


p, R1, R0 = F(3, 10), F(24, 100), F(8, 100)
RT = p * R1 + (1 - p) * R0
assert RT == F(128, 1000) and 300 * R1 == 72 and 700 * R0 == 56 and fap(p, 3) == (RT - R0) / RT == F(3, 8) and fap(p, 3) * 128 == 48
assert F(72, 128) == 0.5625 and F(72, 128) * (1 - F(1, 3)) == F(3, 8) and 300 * R0 == 24
cerca(fap(F(1, 100), 10), 0.083, 0.0005), cerca(fap(F(3, 5), F(3, 2)), 0.231, 0.0005)
assert F(15, 100) * 2 / F(16, 10) == 0.1875 and 0.1875 * 128 == 24
assert F(25 * 5, 25 * 5 + 75) == 0.625
comprueba("fraccion-atribuible", 100 * fap(F(1, 4), 5), 100 * F(7, 10) * F(1, 2), 60 * F(3, 4))

# Indicios: lo más que puede engañar un factor oculto
sesgo = lambda p1, p0, k: (1 + p1 * (k - 1)) / (1 + p0 * (k - 1))  # noqa: E731
assert all(sesgo(F(35, 100), F(1, 5), k) < F(7, 4) < 3 for k in (2, 5, 10, 1000, 10**6)) and 3 * 20 == 60
comprueba("senales-causa", F(5, 2) * 30, F(9, 4))

# Letalidad
cerca(100 * F(3, 555), 0.5, 0.05), cerca(2 ** 1.5, 2.8, 0.05)
C = [100 * 2**i for i in range(4)]
assert [F(4, 100) * x for x in C[:2]] == [4, 8] and F(4, C[2]) == F(8, C[3]) == F(1, 100)
comprueba("letalidad", 100 * F(100, 900 + 100), F(3, 2) * 2 ** (20 // 10))

# Número de reproducción
assert [3**k for k in range(5)] == [1, 3, 9, 27, 81] and 50 / (1 - F(4, 5)) == 250
cerca(1 - F(1, 3), 0.667, 0.0005), cerca(F(2, 3) / F(9, 10), 0.74, 0.005)
assert 1 - F(6, 10) * F(9, 10) == F(46, 100) and 3 * F(46, 100) == F(138, 100)
cerca(1.38**4, 3.6, 0.05), cerca(1.5**10, 58, 0.5)
cerca(sum(0.8**k for k in range(400)), 5, 1e-9)
comprueba("reproduccion", 100 * (1 - F(1, 5)), 12 / (1 - F(3, 4)), 100 * F(3, 4) / F(9, 10))

# Vacuna
vac = lambda c, e: c * (1 - e) / (1 - c * e)  # noqa: E731
assert 900 * F(2, 100) == 18 and 1 - F(18, 10) / F(900, 100) == F(4, 5) == 1 - rr(18, 900, 10, 100)
cerca(vac(F(9, 10), F(4, 5)), 0.64, 0.005), cerca(1 - F(18, 10) / F(85, 15), 0.68, 0.005)
cerca(vac(F(68, 100), F(4, 5)), 0.30, 0.005), cerca(vac(F(92, 100), F(4, 5)), 0.70, 0.005)
comprueba("efectividad-vacuna", 100 * (1 - rr(12, 400, 30, 200)), 100 * vac(F(4, 5), F(3, 4)))

# Notificación
q = 1000
quedan = [q := q * x for x in (F(2, 5), F(1, 2), F(9, 10), F(4, 5))]
assert quedan == [400, 200, 180, 144] and 1000 * F(2, 5) * F(3, 4) * F(9, 10) * F(4, 5) == 216 == 144 * F(3, 2)
cerca(F(1000, 144), 6.9, 0.05)
comprueba("notificacion", 250 / (F(1, 2) * F(2, 5)), 100 * F(9, 60))
