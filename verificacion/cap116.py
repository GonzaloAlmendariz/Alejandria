"""Capítulo 116: segunda vuelta, votante probable, indecisos, simulacro, boca de urna, voto anterior, voto oculto, ventaja, valla y aprobación."""
from fractions import Fraction as F
from math import sqrt
from statistics import NormalDist
from comun import *  # noqa: F403
Phi = NormalDist().cdf

# --- traspaso: se enumeran todas las votaciones que dan las mismas actas ---
def limites(N, A, Cc):
    posibles = [k for k in range(A + 1) if 0 <= Cc - k <= N - A]
    assert posibles == list(range(posibles[0], posibles[-1] + 1))
    return posibles[0], posibles[-1]
for N in (10, 25, 40):
    for A in range(1, N + 1):
        for C_ in range(N + 1):
            g, m = F(A, N), F(C_, N); lo, hi = limites(N, A, C_)
            assert (F(lo, A), F(hi, A)) == (max(0, (m - (1 - g)) / g), min(1, m / g))
assert limites(200, 160, 120) == (80, 120) and limites(200, 40, 60) == (0, 40) and limites(400, 200, 180) == (0, 180)
assert F(80, 200) == F(2, 5) and F(160, 200) == F(4, 5) and F(180, 200) == F(9, 10) and F(8, 10) * F(65, 100) + F(2, 10) * F(4, 10) == F(6, 10)
assert round(100 * .05 / .95) == 5
comprueba("traspaso-votos", 100 * (F(5, 10) - F(3, 10)) / F(7, 10), 100 * F(45, 100) / F(6, 10), limites(250, 200, 170)[0])

# --- votante probable ---
g = [(700, .77, .45), (200, .36, .60), (100, .13, .65)]
assert [round(n * v) for n, v, _ in g] == [539, 72, 13] and round(sum(n * a for n, _, a in g)) == 500
assert round(100 * sum(n * v * a for n, v, a in g) / sum(n * v for n, v, _ in g), 1) == 47.1
comprueba("votante-probable", 400 * .8 + 100 * .4, 100 * (320 * .5 + 40 * .8) / 360)

# --- indecisos ---
necesita = lambda a, V, i: 100 * (F(V, 2) - a) / i
assert round(float(necesita(38, 88, 14)), 1) == 42.9 and round(float(necesita(36, 88, 14)), 1) == 57.1
assert [round(100 * (38 + 14 * s) / 88, 1) for s in (38 / 74, .5, 1 / 3)] == [51.4, 51.1, 48.5]
comprueba("reparto-indecisos", necesita(34, 90, 16), F(3300, 60))

# --- simulacro ---
assert 18 + 15 + 35 + 20 + 12 == 100 == 17 + 13 + 35 + 35 and (round(1800 / 68, 1), round(1700 / 65, 1)) == (26.5, 26.2) and 20 + 12 == 32
assert (round(2400 / 70), round(1900 / 55)) == (34, 35)
comprueba("simulacro-voto", F(2100, 100 - 18 - 12), F(100 * (390 - 240), 1200))

# --- boca de urna ---
assert 3600 / 120 == 30 and F(33, 60) == F(55, 100) and F(1, 2) * F(27, 45) + F(1, 2) * F(6, 15) == F(1, 2)
comprueba("boca-urna", F(2400, 80), F(4, 10) * 70 + F(6, 10) * 45)

# --- voto anterior ---
real, dice, hoy = (45, 40, 15), (54, 34, 12), (60, 20, 30)
assert [round(a / b, 3) for a, b in zip(real, dice)] == [.833, 1.176, 1.25]
assert sum(a * b for a, b in zip(dice, hoy)) == 4280 and sum(a * b for a, b in zip(real, hoy)) == 3950
comprueba("voto-recordado", F(36, 30), F(50 * 70 + 50 * 20, 100))

# --- voto oculto ---
z = lambda l, el, d, ed: (l - d) / sqrt(el ** 2 + ed ** 2)
assert round(z(36, 4, 30, 1.5), 1) == 1.4 and round(sqrt(16 + 2.25), 2) == 4.27 and round(32.5 - 29.6, 1) == 2.9 and 2.9 / 3.4 < 1.96
comprueba("voto-oculto", z(35, 4, 24, 2), 1200 * 4)

# --- ventaja ---
ee = lambda a, b, n: sqrt((a + b - (a - b) ** 2) / n)
assert round(ee(.52, .48, 1000), 4) == .0316 and round(.04 / ee(.52, .48, 1000), 2) == 1.27 and round(100 * Phi(1.265)) == 90 and round(100 * Phi(.6325)) == 74
assert [round(100 * Phi(x)) for x in (0, .5, 1, 1.64, 2)] == [50, 69, 84, 95, 98] and round(1.64 * 3.16, 1) == 5.2 and round(2 * 1.64 * 3.16, 1) == 10.4
assert round(100 * Phi(1.97)) == 98
comprueba("ventaja-probabilidad", .06 / ee(.45, .39, 900), F(6, 6))

# --- valla ---
p = 48 / 840; e = sqrt(p * (1 - p) / 840)
assert 1200 * .7 == 840 and (round(100 * p, 1), round(100 * e, 2), round((p - .05) / e, 2), round(100 * Phi((p - .05) / e))) == (5.7, .80, .89, 81)
assert [round(100 * (p + s * 1.96 * e), 1) for s in (-1, 1)] == [4.1, 7.3] and (-(-130 * 5 // 100), 60 * 5 // 100) == (7, 3)
m = 196 * sqrt(.07 * .93 / 900); assert (round(7 - m, 1), round(7 + m, 1)) == (5.3, 8.7) and sqrt(.05 * .95) / .5 < .5
comprueba("valla-electoral", F(300, 60), m)

# --- aprobación ---
sal = lambda a, d, n: 100 * sqrt((a + d - (a - d) ** 2) / n)
assert round(sal(.3, .6, 1200), 1) == 2.6 and round(1.96 * sal(.3, .6, 1200), 1) == 5.1 and round(196 * sqrt(.3 * .7 / 1200 + .32 * .68 / 1200), 1) == 3.7
assert round(1.96 ** 2 * 2 * .31 * .69 / .02 ** 2, -2) == 4100
comprueba("aprobacion-gestion", sal(.45, .45, 800), (38 + 3) - (50 - 3))
