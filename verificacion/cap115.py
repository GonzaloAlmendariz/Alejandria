"""Capítulo 115: respuestas falsas, enlaces, anuncios, llamadas grabadas, paneles, video y recordatorios."""
from fractions import Fraction as F
from itertools import product
from comun import *  # noqa: F403

# --- relación inventada: se arma la población entera y se mide la covarianza ---
def cov(f, p1, p2, q1, q2):
    P = {}
    for (w, a, b) in ((1 - f, p1, p2), (f, q1, q2)):
        for x, y in product((0, 1), repeat=2):
            P[x, y] = P.get((x, y), 0) + w * (a if x else 1 - a) * (b if y else 1 - b)
    assert sum(P.values()) == 1
    ex = sum(x * v for (x, _), v in P.items()); ey = sum(y * v for (_, y), v in P.items())
    return sum((x - ex) * (y - ey) * v for (x, y), v in P.items())
d = lambda z: F(z, 100)
for v in [(10, 10, 10, 90, 90), (20, 30, 10, 80, 60), (5, 50, 2, 10, 70), (0, 10, 20, 90, 90), (30, 40, 40, 40, 90)]:
    f, p1, p2, q1, q2 = map(d, v)
    assert cov(f, p1, p2, q1, q2) == f * (1 - f) * (q1 - p1) * (q2 - p2)
assert cov(d(10), d(10), d(10), d(90), d(90)) == F(576, 10000) == F(9, 100) - F(18, 100) ** 2
assert cov(d(10), d(50), d(50), d(90), d(90)) == F(144, 10000)
assert (9 + 81, 90 + 90, F(90, 180), round(9000 / 820)) == (90, 180, F(1, 2), 11) and F(9, 90) == F(81, 810)
assert F(1, 100) + F(1, 10) * F(80, 100) == F(9, 100) and .5 / (90 / 820) > 4
comprueba("relacion-inventada", .2 * .8 * .25, 4500 / 93, -.1 * .9 * .24)

# --- filtros ---
F_, V_ = 50, 950
assert (F_ * .3, V_ * .02, F_ * .7, V_ * .98) == (15, 19, 35, 931) and round(3500 / 966, 1) == 3.6 and 19 / 34 > .5
comprueba("filtros-falsas", F(100 * 100, 1900), F(4700, 77))

# --- enlace: se cuentan las respuestas una por una ---
lista = [1] * 240 + [0] * 360 + ([1] * 80 + [0] * 20) * 3
assert len(lista) == 900 and round(100 * sum(lista) / 900, 1) == 53.3 and round(100 * (240 + 80) / 700, 1) == 45.7
assert round(100 * 512 / 690) == 74 and (120 + 90) / 500 == .42
comprueba("enlace-unico", F(100 * (120 + 180), 600), 180 * 15)

# --- sintéticas ---
assert F(25, 10) ** 2 == F(625, 100) and 10 / 10000 ** .5 == .1 and round(16.1 / 31.4, 1) == .5
comprueba("respuestas-sinteticas", 80 * (2.84 / 1.25) ** 2, 48 * .32)

# --- anuncios ---
nef = lambda w: sum(w) ** 2 / sum(x * x for x in w)
assert nef([.625] * 400 + [2.5] * 100) == 320 == 4 * 400 * 100 / 500 and (1200 / 500, 1200 / 320) == (2.4, 3.75)
comprueba("anuncios-redes", 900 / (150000 * .02 * .15), nef([2 / 3] * 300 + [2] * 100))

# --- voz grabada ---
costo = lambda n, fijo, ll, t: (fijo + ll * n / t) / n
assert (round(costo(1000, 4000, .2, .025), 9), round(costo(200, 4000, .2, .025), 9)) == (12, 28) and 1000 / .025 == 40000 and round(101200 / 40000, 1) == 2.5
comprueba("voz-automatica", 600 / .04, (3000 + 20000 * .15) / (20000 * .03))

# --- abandono ---
L = [1000, 920, 900, 720, 700]
assert [round(100 * (a - b) / a, 1) for a, b in zip(L, L[1:])] == [8.0, 2.2, 20.0, 2.8] and 180 / 300 == .6
assert 900 * .97 == 873 and round(873 * 700 / 720) == 849 and (60 / 1000, 90 / 500) == (.06, .18)
comprueba("abandono-cuestionario", F(22500, 1500), 1000 * F(9, 10) ** 3)

# --- panel ---
assert F(3, 10) * F(6, 10) * F(8, 10) == F(144, 1000) and F(3, 10) * F(6, 10) * F(9, 10) == F(162, 1000) and F(4, 10) * F(48, 100) == F(192, 1000)
assert 2160 / 2400 == .9 and 2160 / 10000 == .216 and round(100 * 9720 / 10645) == 91 and F(3, 10) * F(9, 10) == F(27, 100)
comprueba("respuesta-acumulada", 100 * F(1, 4) * F(4, 5) * F(3, 5), 9 / (F(9, 10) * F(1, 2)))

# --- video ---
assert 270 / (F(4, 10) * F(6, 10) * F(9, 10)) == 1250 and 270 / (F(4, 10) * F(3, 4) * F(9, 10)) == 1000 and (1250 * .4, 1250 * .4 * .4, 1250 * .24) == (500, 200, 300)
comprueba("entrevista-video", 90 / (F(3, 10) * F(3, 4)), F(80 * 35 * 15, 6000))

# --- recordatorios ---
r, p = [190, 120, 70, 30], [80, 70, 60, 50]
ac = [round(sum(a * b for a, b in zip(r[:i], p[:i])) / sum(r[:i]), 1) for i in range(1, 5)]
assert ac == [80, 76.1, 73.2, 71.5] and round(41000 / 1900, 1) == 21.6 and 190 / 1900 == .1
comprueba("recordatorios-correo", F(100 * 300, 1200), F(100 * (150 + 45), 300))
