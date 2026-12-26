"""Capítulo 114: parcelas, trabajo, semillas, ganado, pesca, tierra y energía."""
from fractions import Fraction as F
from itertools import product
from comun import *  # noqa: F403

# --- parcela chica: cruce completo de tamaños y errores, en duplicaciones ---
def pendiente(xs, us, k=F(10)):
    P = [(x + u, (k + x) - (x + u)) for x, u in product(xs, us)]
    m = sum(a for a, _ in P) / F(len(P)); r = sum(b for _, b in P) / F(len(P))
    return sum((a - m) * (b - r) for a, b in P) / sum((a - m) ** 2 for a, _ in P)
def var(z):
    m = F(sum(z), len(z)); return sum((x - m) ** 2 for x in z) / F(len(z))
for xs, us in [((0, 2), (-1, 1)), ((0, 1, 5), (-1, 1)), ((1, 2, 3, 9), (-2, 0, 2)), ((0, 4), (-3, 1, 2))]:
    assert pendiente(xs, us) == -var(us) / (var(xs) + var(us))
assert pendiente((0, 2), (-1, 1)) == F(-1, 2) and pendiente((0, 2), (0,)) == 0
filas = [(1, F(1, 2)), (1, 2), (4, 2), (4, 8)]
assert [1000 * a / F(d) for a, d in filas] == [2000, 500, 2000, 500] and round(100 * (1 - 2 ** -.5)) == 29
comprueba("parcela-chica", F(-1, 4), 480 / .3, -.30 + .20)

# --- trabajo ---
assert (4 * 5 * 40, 3 * 2 * 130) == (800, 780) and (round(2400 / 800, 1), round(2400 / 780, 1)) == (3.0, 3.1)
assert (600 / 160, round(600 / 390, 2)) == (3.75, 1.54)
comprueba("jornales-recuerdo", 5 * 3 * 30, 100 * (1 - 2.6 / 4.2))

# --- semillas ---
r = lambda m, l: F(2000 * m + 1400 * l, m + l)
assert 90 + 30 + 36 + 44 == 200 and (r(90, 30), r(36, 44)) == (1850, 1670) and F(134, 200) == F(67, 100) and F(126, 200) == F(63, 100)
assert 43 + 20 == 63 and 43 + 19 == 62 and 20 + 19 == 39
comprueba("variedad-sembrada", F(100 * 102, 150), .8 * 2000 + .2 * 1500)

# --- medidas ---
alta, baja = (6, 7, 8, 7, 7), (11, 13, 12, 12, 12)
assert (sum(alta) / 5, sum(baja) / 5, sum(alta + baja) / 10) == (7, 12, 9.5)
assert (40 * 7, 25 * 12, 40 * 9.5, 25 * 9.5) == (280, 300, 380, 237.5) and round(380 / 237.5, 2) == 1.6
comprueba("unidades-locales", 18 * 85, 100 * (F(10, 8) - 1))

# --- ganado ---
T = {"v": F(7, 10), "o": F(1, 10), "g": F(1, 100)}
G = lambda v, o, g: v * T["v"] + o * T["o"] + g * T["g"]
assert G(2, 20, 30) == F(37, 10) and G(5, 0, 0) == F(35, 10) and 2 + 20 + 30 == 52 and G(0, 0, 70) == T["v"]
assert [250 * x for x in (.8, .7, .5, .2, .1, .01)] == [200, 175, 125, 50, 25, 2.5] and 60 / 250 == .24
assert (5 * 200, 3 * 450, round(3 * .7, 1)) == (1000, 1350, 2.1)
comprueba("unidades-ganaderas", G(3, 12, 20), F(110, 250))

# --- pesca: se cuentan las salidas una por una ---
assert 120 * F(3, 5) * 26 == 1872 and 45 * 1872 == 84240 and round(1872 * 38.25, -2) == 71600 and round(100 * (1 / .85 - 1)) == 18
assert sum([45] * 85 + [0] * 15) / 100 == 38.25
comprueba("desembarque-pesca", 30 * 80 * F(1, 2) * 20, F(40 * 50, 50))

# --- pérdidas ---
def llega(k, *p):
    out = [k]
    for x in p: out.append(out[-1] * (1 - F(x, 1000)))
    return out
assert [round(float(x)) for x in llega(1000, 73, 15, 77, 0, 35)] == [1000, 927, 913, 843, 843, 813] and round(7.3 + 1.5 + 7.7 + 3.5, 1) == 20.0
q = llega(2000, 100, 200, 50); assert q == [2000, 1800, 1440, 1368] and [q[i] - q[i + 1] for i in range(3)] == [200, 360, 72]
assert 1 - q[3] / 2000 == F(316, 1000) and llega(2000, 100, 100, 50)[3] == 1539 and F(360, 632) > F(1, 2)
comprueba("perdida-cosecha", 100 * (1 - F(8, 10) * F(9, 10)), llega(5000, 80, 50)[2])

# --- tierra, cocina y energía ---
assert (F(90, 400), F(190, 380), round(100 * 90 / 280, 1)) == (F(9, 40), F(1, 2), 32.1)
comprueba("tierra-mujeres", F(100 * 140, 500), F(100 * 140, 350))
assert 780 - 330 == 450 and 1000 - 780 + 330 == 550
comprueba("combustible-cocina", F(100 * 240, 600), F(100 * 3, 21))
h = [(900, 90), (800, 20), (2500, 75)]
assert [(100 * e / y, e / y > .08, e < 30) for y, e in h] == [(10, True, False), (2.5, False, True), (3, False, False)]
comprueba("pobreza-energetica", 1200 * 2 * F(5, 100), F(100 * 145, 500))
