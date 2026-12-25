"""Capítulo 106: respuesta de otra persona, mayores, lenguas, ajustes, migrantes, cárceles, directivos y médicos."""
from itertools import product
from math import ceil, sqrt
from random import Random
from comun import *  # noqa: F403

# --- respuesta de otra persona: las dos fórmulas contra poblaciones al azar, persona por persona ---
az = Random(106)
for _ in range(400):
    pueden = [F(az.randint(0, 100)) for _ in range(az.randint(1, 30))]
    no = [F(az.randint(0, 100)) for _ in range(az.randint(1, 15))]
    dicen = [y + az.randint(-40, 40) for y in no]
    media = lambda v: sum(v) / len(v)
    w = F(len(no), len(no) + len(pueden)); real = media(pueden + no)
    D = media(no) - media(pueden); e = media(dicen) - media(no)
    assert media(pueden) - real == -w * D and media(pueden + dicen) - real == w * e
    assert (abs(w * e) < abs(w * D)) == (abs(e) < abs(D))
tot = lambda w, a, b: (1 - w) * a + w * b
w = F(1, 10)
assert tot(w, 8, 60) == F(132, 10) and tot(w, 8, 70) == F(142, 10) and 8 - tot(w, 8, 60) == F(-52, 10)
assert tot(w, 20, 40) == 22 and 20 - 22 == -2 and tot(w, 20, 15) - 22 == F(-25, 10)
assert tot(F(2, 10), 30, 70) == 38
comprueba("respuesta-por-otro", F(15, 100) * 12, 38 - 30, F(5, 100) * 30 - F(5, 100) * 20)

# --- mayores ---
med = lambda real, r: real + F(r, 2)
assert med(40, 31) == F(555, 10) and med(40, 14) == 47 and med(40, 31) - med(40, 14) == F(85, 10)
assert (med(40, 31) + med(40, -31)) / 2 == 40
comprueba("encuesta-mayores", F(58 + 36, 2), med(40, 26) - med(40, 10))

# --- lenguas: la fórmula contra todas las combinaciones de un conglomerado de 6 ---
una = lambda p, b: 1 - (1 - p) ** b
t = F(0)
for s in product((0, 1), repeat=6):
    q = F(1)
    for x in s:
        q *= F(1, 10) if x else F(9, 10)
    t += q * max(s)
assert t == una(F(1, 10), 6)
cerca(100 * una(.1, 12), 71.8, .05), cerca(.9 ** 12, .282, .0005)
comprueba("varias-lenguas", 100 * una(.05, 20), F(18 * 1200, 100) / (6 * 12))

# --- accesible ---
fuera = lambda a, b, c: F(2, 100) * a + F(3, 100) * b + F(2, 100) * c
assert [fuera(*x) for x in ((90, 0, 50), (20, 60, 60), (20, 0, 50))] == [F(28, 10), F(34, 10), F(14, 10)]
comprueba("encuesta-accesible", F(4, 100) * 75 + F(2, 100) * 50, 150 * F(3, 2) * 2 * 60)

# --- migrantes ---
gr = lambda n, b, p, t: F(n) / (b * F(p, 100) * F(t, 100))
assert ceil(gr(600, 5, 60, 90)) == 223 and ceil(gr(600, 5, 45, 90)) == 297
cerca(gr(600, 5, 60, 90), 222.2, .05), cerca(gr(600, 5, 45, 90), 296.3, .05), cerca(F(3680, 1228), 3, .01)
comprueba("encuesta-migrantes", gr(400, 4, 50, 80), F(100 * 330, 120 * 5))

# --- cárceles ---
cerca(98.4 * .7, 68.9, .05), cerca(100 * F(76180, 77086), 98.8, .05), cerca(100 * F(24848, 35509), 70, .05)
assert F(1, 2) * 70 == 35 and 100 * F(490, 9800) == 5 and 100 * F(490, 10000) == F(49, 10)
cerca(.9 * 74, 67, .5)
comprueba("encuesta-carceles", 100 * F(40, 50) * F(1500, 2500), 100 * F(490 + 200, 10000))

# --- directivos ---
mar = lambda r, N: 196 * sqrt(.25 / r * (1 - r / N))
cerca(mar(102, 300), 7.9, .05), cerca(mar(102, 1e12), 9.7, .05)
assert 300 * F(34, 100) == 102 and round(.6 * 102) == 61
cerca(100 * F(61, 300), 20, .5), cerca(100 * F(61 + 198, 300), 86, .5)
comprueba("encuesta-directivos", mar(80, 200), F(90 * 10, 3))

# --- profesionales ---
def pesos(inv, con, si):
    return 100 * sum(F(i, c) * s for i, c, s in zip(inv, con, si)) / sum(inv)


assert pesos([600, 400], [240, 80], [72, 48]) == 42 and 100 * F(120, 320) == F(375, 10)
assert [F(600, 240), F(400, 80)] == [F(5, 2), 5] and F(5, 2) * 72 + 5 * 48 == 420
comprueba("encuesta-profesionales", pesos([500, 500], [250, 125], [50, F(125, 2)]), F(400, 80))
