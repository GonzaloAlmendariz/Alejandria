"""Capítulo 201: evaluaciones de aprendizaje."""
from fractions import Fraction as F
from math import comb, exp, sqrt

from comun import *  # noqa: F403

prom = lambda x: F(sum(x), len(x))  # noqa: E731
var = lambda x: F(sum((F(v) - prom(x)) ** 2 for v in x), len(x) - 1)  # noqa: E731
binom = lambda n, k, p: comb(n, k) * p**k * (1 - p) ** (n - k)  # noqa: E731

# Redacción: al azar y tiempo
cerca(sum(binom(24, k, 1 / 3) for k in range(12, 25)), 0.068, 0.0005)
assert (1000 + 1000 + 1200 + 1300 + 9000) / 5 == 2700
comprueba("redactar-preguntas", F(24, 3), F(2400, 12 + 3 * 12) - F(2400, 12 + 4 * 12))

# Corte de Angoff
J = [(95, 80, 60, 50, 35), (90, 70, 50, 40, 30), (95, 85, 70, 60, 50)]
S = [F(sum(j), 100) for j in J]
assert S == [F(32, 10), F(28, 10), F(36, 10)] and prom(S) == F(32, 10) and var(S) == F(16, 100)
cerca(0.4 / sqrt(3), 0.23, 0.005)
comprueba("corte-jueces", F(9 + 8 + 6 + 6 + 4 + 3, 10), 3 / sqrt(12))

# Grupos de contraste
listos, de = (10, 18, 33, 40), (40, 45, 55, 50)
assert [F(a, b) for a, b in zip(listos, de)] == [F(1, 4), F(2, 5), F(3, 5), F(4, 5)] and sum(de) == 190
assert 24 + 3 * F(50 - 40, 60 - 40) == 25.5 and 27 + 3 * (F(200, 3) - 60) / 20 == 28
comprueba("corte-grupos", 40 + 10 * F(50 - 35, 60 - 35), 100 * F(3, 4))

# Errores cerca del corte
assert abs(10 * sqrt(1 - 0.84) - 4) < 1e-9
for real, mal in ((50, 0.6), (56, 16), (58, 31), (62, 31), (64, 16), (70, 0.6)):
    p = Phi((60 - real) / 4)
    cerca(100 * (1 - p if real < 60 else p), mal, 0.5 if mal > 1 else 0.05)
cerca(1 - Phi(0.5) ** 3, 0.67, 0.005), cerca(Phi(0.5), 0.69, 0.005)
comprueba("error-corte", 15 * sqrt(1 - 0.91), 100 * Phi((60 - 66) / 4))


# Equiparación
def eq(x, mx, sx, my, sy):
    return my + F(sy, sx) * (x - mx)


assert [eq(x, 22, 6, 26, 8) for x in (13, 22, 31)] == [14, 26, 38] and eq(38, 26, 8, 22, 6) == 31 and eq(40, 22, 6, 26, 8) == 50
r = F(8, 10)
ida = 26 + r * 8 * F(3, 2)
vuelta = 22 + r * F(6, 8) * (ida - 26)
assert ida == F(356, 10) and vuelta == 22 + r * r * 6 * F(3, 2) == F(2776, 100)
cerca(sqrt(64 / 500 + 36 / 500), 0.45, 0.005)
for x in (3, 17, 29):      # la cadena da lo mismo que ir directo
    assert eq(eq(x, 22, 6, 26, 8), 26, 8, 31, 5) == eq(x, 22, 6, 31, 5)
comprueba("equiparar", eq(62, 46, 8, 50, 10), eq(52, 40, 12, 45, 9), sqrt(100 / 400 + 100 / 400))


# Ancla
def antigua(m1, s1, a1, sa1, a2):
    return m1 + s1 * F(a2 - a1) / F(sa1)


assert antigua(30, 6, 10, F(5, 2), 11) == F(324, 10) and 33 - antigua(30, 6, 10, F(5, 2), 11) == F(6, 10) and F(1) / F(5, 2) == F(4, 10)
comprueba("preguntas-ancla", antigua(40, 8, 12, 2, 13), 48 - antigua(50, 10, 20, 4, 18))

D = [b - a for a, b in zip((62, 48, 71, 35, 55, 58), (66, 52, 75, 40, 59, 78))]
assert D == [4, 4, 4, 5, 4, 20] and sorted(D)[2] == sorted(D)[3] == 4
cerca(prom(D), 6.8, 0.05), cerca(prom(D[:-1]), 4.2, 0.005)
comprueba("ancla-cambia", prom((3, 2, 4, 3)), F(19 * 2 + 25, 20) - 2)

# Prueba adaptativa
info = [p * (1 - p) for p in (1 / (1 + exp(d)) for d in (0, 1, 2))]
cerca(info[1], 0.197, 0.0005), cerca(info[2], 0.105, 0.0005), cerca(1 / (1 + exp(1)), 0.27, 0.005), cerca(1 / (1 + exp(2)), 0.12, 0.005)
assert [-int(-(6.25 / i) // 1) for i in info] == [25, 32, 60] and abs(1 / 0.4**2 - 6.25) < 1e-9
cerca(1 / sqrt(30 * 0.25), 0.37, 0.005)
comprueba("prueba-adaptativa", F(4) / F(1, 4), 1 / sqrt(30 * info[1]))

# Generalizabilidad: cinco ensayos y tres correctores
X = ((7, 7, 10), (7, 10, 13), (10, 13, 13), (13, 14, 15), (13, 16, 19))
G, P, C = prom(sum(X, ())), [prom(f) for f in X], [prom([f[j] for f in X]) for j in range(3)]
assert P == [8, 10, 12, 14, 16] and C == [10, 12, 14] and G == 12
cmp_, cmc = 3 * sum((p - G) ** 2 for p in P) / 4, 5 * sum((c - G) ** 2 for c in C) / 2
cmr = sum((X[i][j] - P[i] - C[j] + G) ** 2 for i in range(5) for j in range(3)) / 8
assert (cmp_, cmc, cmr) == (30, 20, F(5, 4))
sp, sc, se = (cmp_ - cmr) / 3, (cmc - cmr) / 5, cmr
cerca(sp, 9.58, 0.005)
assert sc == F(15, 4) and sc / (sc + se) == F(3, 4) and sp / (sp + se / 3) == 1 - cmr / cmp_
cerca(1 - cmr / cmp_, 0.958, 0.0005)
orden, minimo = (lambda m: sp / (sp + se / m)), (lambda m: sp / (sp + (sc + se) / m))
for m, a, b in ((1, 0.88, 0.66), (2, 0.94, 0.79), (3, 0.96, 0.85), (5, 0.97, 0.91)):
    cerca(orden(m), a, 0.0051), cerca(minimo(m), b, 0.005)
cerca(sqrt(5), 2.2, 0.05)
necesarios = next(m for m in range(1, 50) if F(12) / (12 + F(8, m)) >= F(9, 10))
assert next(m for m in range(1, 50) if F(12) / (12 + F(5, m)) >= F(9, 10)) == 4
comprueba("generalizabilidad", F(50 - 10, 4), F(12) / (12 + F(3 + 5, 2)), necesarios)

# Exigencia
cerca(3 / sqrt(60), 0.39, 0.005), cerca(1.6 / 0.39, 4, 0.15), cerca(3 / sqrt(10), 0.95, 0.005)
assert 5 * 60 == 300
comprueba("correctores", 11 + (14 - F(25, 2)), 14 + 3 * F(17 - 14) / F(3, 2))


# Puntajes por tema, rehecho con las covarianzas una por una
def total(k, r, c):
    con_tema = r + sum(c * r for _ in range(k - 1))
    del_total = sum(1 if i == j else c * r for i in range(k) for j in range(k))
    return con_tema**2 / (r * del_total)


assert all(total(k, r, c) == r * (1 + (k - 1) * c) ** 2 / (k * (1 + (k - 1) * c * r)) for k in (2, 4, 7) for r in (F(1, 2), F(4, 5)) for c in (F(1, 3), F(9, 10)))
cerca(total(4, F(6, 10), F(9, 10)), 0.78, 0.005), cerca(total(4, F(85, 100), F(7, 10)), 0.73, 0.005)
comprueba("subpuntajes", total(2, F(7, 10), F(9, 10)), 2 * sqrt(0.5))

# Equivalente de grado
cerca(1 - Phi(0.8), 0.21, 0.005), cerca(30 * (1 - Phi(0.8)), 6, 0.5)
assert F(20, 40) == 0.5 and F(20, 15) > 1 and abs(0.2 / 0.3 * 12 - 8) < 1e-9 and abs(0.2 / 0.8 * 12 - 3) < 1e-9
comprueba("equivalente-grado", 4 + F(25, 2) / 25, 100 * (1 - Phi(0.4)))

# Copia
p12 = sum(binom(15, k, 0.4) for k in range(12, 16))
cerca(p12, 0.0019, 0.00005), cerca(comb(200, 2) * p12, 38, 0.5), cerca(sqrt(15 * 0.4 * 0.6), 1.9, 0.005)
assert comb(200, 2) == 19900
comprueba("copia-examen", comb(30, 2), comb(60, 2) * F(1, 100))
