"""Capítulo 13: doble resta, efectos fijos, tendencias, eventos, entrada por etapas y control sintético."""
import random

from cap11 import mco
from comun import *  # noqa: F403

random.seed(13)
dd = lambda a, b, c, d: (b - a) - (d - c)

assert dd(10, 15, 12, 14) == 3 and dd(46, 58, 50, 55) == 7
for _ in range(40):
    m = [random.randint(0, 20) for _ in range(4)]            # (1,0) (1,1) (0,0) (0,1)
    assert mco(m, [1, 1, 0, 0], [0, 1, 0, 1], [0, 1, 0, 0])[3] == dd(*m)
ee = sqrt(sum(p * (1 - p) for p in (.46, .58, .5, .55)) / 400)
cerca(ee ** 2, .00247, .00001), cerca(100 * ee, 5.0, .05), cerca(196 * ee, 9.7, .06)

# Efectos fijos por persona.
x, y, i = [2, 4, 6, 8], [14, 12, 18, 16], [0, 0, 1, 1]
assert mco(y, x)[1] == F(3, 5) and mco(y, x, i)[1] == -1

# Tendencias.
cerca(10 * 14 / 12, 11.67, .005)
assert dd(800, 900, 1040, 1090) == 50 and dd(760, 800, 1000, 1040) == 0
cerca(900 - 800 * 1090 / 1040, 62, .5), cerca(800 / 760 - 1, .053, .0005), cerca(1090 / 1040 - 1, .048, .0005), cerca(800 - 760 * 1.04, 9.6)

# Eventos: la regresión con interacciones da las brechas menos la de referencia.
con, sin = [50, 52, 53, 57, 60, 62], [54, 55, 57, 58, 60, 61]
D = [a - b for a, b in zip(con, sin)]
th = [d - D[2] for d in D]
assert th == [0, 1, 0, 3, 4, 5]
G = [1] * 6 + [0] * 6
col = [[int(k % 6 == j) for k in range(12)] for j in range(6)]
X = [G] + [col[j] for j in range(6) if j != 2] + [[a * b for a, b in zip(G, col[j])] for j in range(6) if j != 2]
assert mco(con + sin, *X)[7:] == [v for j, v in enumerate(th) if j != 2]
cerca(sum(D[3:]) / 3 - sum(D[:3]) / 3, 3.67, .005)

# Entrada por etapas: regresión con efectos fijos de grupo y de año.
def twfe(*filas):
    """Cada fila es (valores, programa) de un grupo en tres años."""
    n = len(filas)
    y, d = sum((f[0] for f in filas), []), sum((f[1] for f in filas), [])
    g = [[int(k // 3 == j) for k in range(3 * n)] for j in range(1, n)]
    t = [[int(k % 3 == j) for k in range(3 * n)] for j in (1, 2)]
    return mco(y, d, *g, *t)[1]


E1, L1 = ([10, 13, 18], [0, 1, 1]), ([10, 11, 14], [0, 0, 1])
assert twfe(E1, L1) == 0 and twfe(E1, L1, ([10, 11, 12], [0, 0, 0])) == 2
for _ in range(60):
    a, b, c, s2, s3 = (random.randint(-5, 9) for _ in range(5))
    e0, l0 = random.randint(0, 9), random.randint(0, 9)
    e = [e0, e0 + s2 + a, e0 + s2 + s3 + b]
    l = [l0, l0 + s2, l0 + s2 + s3 + c]
    per, pro = (e[1] - e[0]) - (l[1] - l[0]), (l[2] - l[1]) - (e[2] - e[1])
    assert (per, pro) == (a, c - (b - a))
    assert twfe((e, [0, 1, 1]), (l, [0, 0, 1])) == F(per + pro, 2) == a + F(c - b, 2)
rara = lambda a, b, c: a + F(c - b, 2)
assert rara(5, 2, 5) - F(12, 3) == F(5 * 3, 6)
cerca((2 + 6 + 2) / 3, 3.33, .005)

# Control sintético.
R, A, B, C = [20, 22, 25, 24, 23], [10, 14, 20, 22, 26], [30, 30, 30, 32, 32], [12, 13, 13, 14, 14]
assert [r - F(a + b, 2) for r, a, b in zip(R, A, B)] == [0, 0, 0, -3, -6]
for k, v in enumerate((17.3, 19, 21)):
    cerca((A[k] + B[k] + C[k]) / 3, v, .05)
cerca(1 / 15, .067, .0005)

cerca((5 - 1.96) / 2, 1.52), cerca(5 - 3.96, 1.0, .05)

comprueba("did", sqrt(4 * 400 * .4 / 200), 20 + (21 - 18))
comprueba("panel", F(15, 14))
comprueba("paralelas", 4 - 1.5, 145 - 100 * 260 / 200)
comprueba("eventos", (71 - 66) - (60 - 59), sqrt(2 * 1.5 ** 2), sqrt(2.25 / 3 + 2.25))
comprueba("prohibidas", rara(1, 4, 3), 10, 2009)
assert rara(2, 10, 2) == -2
comprueba("sintetico", 52 - (.6 * 50 + .4 * 40), .6, sqrt(4 * (1 + 4 * .25 ** 2)))
comprueba("aguanta", (3.5 - 1.96 * .8) / 2.5)
# Los números que aparecen en las notas a mano.
cerca(7 - 1.96 * 4.97, -2.7, .05), cerca(7 + 1.96 * 4.97, 16.7, .05)
assert 260 / 200 == 1.3 and 145 - 130 == 15 and 23 - 29 == -6
print("Capítulo 13: doble resta, efectos fijos, eventos, etapas y control sintético, sin diferencias.")
