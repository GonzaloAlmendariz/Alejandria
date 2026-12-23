"""Capítulo 11: recta, controles, variable omitida, malos controles, error robusto, interacción y logaritmo."""
import random
from math import exp, log

from comun import *  # noqa: F403

random.seed(11)


def resuelve(A, b):
    """Gauss con fracciones."""
    M = [list(f) + [c] for f, c in zip(A, b)]
    n = len(M)
    for i in range(n):
        p = next(j for j in range(i, n) if M[j][i] != 0)
        M[i], M[p] = M[p], M[i]
        M[i] = [v / M[i][i] for v in M[i]]
        for j in range(n):
            if j != i:
                M[j] = [v - M[j][i] * w for v, w in zip(M[j], M[i])]
    return [f[-1] for f in M]


def mco(y, *X, w=None):
    """Coeficientes por ecuaciones normales, con intercepto y pesos opcionales."""
    y, X = [F(v) for v in y], [[F(1)] * len(y)] + [[F(v) for v in c] for c in X]
    w = [F(v) for v in w] if w else X[0]
    s = lambda a, b: sum(p * q * r for p, q, r in zip(a, b, w))
    return resuelve([[s(a, b) for b in X] for a in X], [s(a, y) for a in X])


assert mco([4, 3, 8], [1, 2, 3]) == [1, 2]
e = [4 - 3, 3 - 5, 8 - 7]
cerca(1 - sum(v * v for v in e) / 14, .57, .005)
b = mco([14, 20, 30], [6, 11, 16], w=[20, 50, 30])
cerca(b[0], 2.93, .005), cerca(b[1], 1.64, .005)
assert b[1] == F(2010, 1225)
for _ in range(80):
    n = random.randint(5, 9)
    x, z, y = ([random.randint(0, 6) for _ in range(n)] for _ in range(3))
    try:
        a, be, ga = mco(y, x, z)
        dx = mco(x, z)
        co, de = mco(y, x), mco(z, x)
    except StopIteration:
        continue
    assert co[1] == be + ga * de[1]                          # variable omitida
    xt = [p - dx[0] - dx[1] * q for p, q in zip(x, z)]        # residuo de x
    ss = sum(v * v for v in xt)
    assert be == sum(p * q for p, q in zip(xt, y)) / ss
    mx = media([F(v) for v in x])
    r2 = Sxy([F(v) for v in x], [F(v) for v in z]) ** 2 / S2([F(v) for v in x]) / S2([F(v) for v in z])
    assert ss == (1 - r2) * sum((v - mx) ** 2 for v in x)
    # Bastan los promedios de cada x.
    g = {v: [q for p, q in zip(x, y) if p == v] for v in set(x)}
    assert co == mco([F(sum(v), len(v)) for v in g.values()], list(g), w=[len(v) for v in g.values()])
    # Grupos: restar el promedio de cada uno equivale a poner sus indicadoras.
    if len(set(z)) > 1:
        niv = sorted(set(z))
        try:
            con = mco(y, x, *[[int(q == k) for q in z] for k in niv[1:]])[1]
        except StopIteration:
            continue
        mg = {k: media([F(p) for p, q in zip(x, z) if q == k]) for k in niv}
        d = [p - mg[q] for p, q in zip(x, z)]
        assert con == sum(p * q for p, q in zip(d, y)) / sum(p * p for p in d)

casas = dict(x=[6, 10, 10, 14], z=[0, 0, 1, 1], y=[16, 20, 28, 32])
assert mco(casas["y"], casas["x"], casas["z"]) == [10, 1, 8]
assert mco(casas["y"], casas["x"])[1] == 2 and mco(casas["z"], casas["x"])[1] == F(1, 8)
aulas = ([2, 4, 6, 6, 8, 10], [0, 0, 0, 1, 1, 1], [10, 11, 15, 8, 12, 13])
cerca(mco(aulas[2], aulas[0])[1], .35, .005)

# Quienes contestan.
conf = (60 / 80, 80 / 140)
cerca(conf[0] - conf[1], .18, .003), cerca((80 / 60) / (60 / 20), .16 / .36)

# Error de la diferencia: verdadero y común, con las fórmulas generales.
def errores(n1, s1, n0, s0):
    n = n1 + n0
    u = [n0 / n] * n1 + [-n1 / n] * n0
    v = [s1 ** 2] * n1 + [s0 ** 2] * n0
    q = sum(a * a for a in u)
    ver, com = sum(a * a * b for a, b in zip(u, v)) / q ** 2, sum(v) / n / q
    cerca(ver, s1 ** 2 / n1 + s0 ** 2 / n0), cerca(com, s1 ** 2 / n0 + s0 ** 2 / n1)
    return sqrt(ver), sqrt(com)


v, c = errores(40, 3, 360, 1)
cerca(v, .48, .005), cerca(c, .22, .005), cerca(2 * (1 - Phi(1.96 * c / v)), .36, .005)
v, c = errores(50, 200, 450, 80)
cerca(v, 28.5, .05), cerca(c, 14.7, .05), cerca(60 / v, 2.1, .01), cerca(60 / c, 4.1, .03)
cerca(60 - 1.96 * v, 4, .2), cerca(60 + 1.96 * v, 116, .2)
al_reves = errores(40, 1, 360, 3)
iguales = errores(200, 3, 200, 1)

assert mco([60, 64, 50, 62], [0, 1, 0, 1], [0, 0, 1, 1], [0, 0, 0, 1]) == [60, 4, -10, 8]
assert (100 * .1 * 10, 50 + 1000 * .10) == (100, 150)
for b, p in ((.08, 8.3), (.4, 49.2), (-.4, -33.0)):
    cerca(100 * (exp(b) - 1), p, .05)
cerca(log(1.1), .095, .0005)

# Los números de las notas a mano.
fil = [(20, 6, 14), (50, 11, 20), (30, 16, 30)]
xm, ym = F(sum(n * x for n, x, _ in fil), 100), F(sum(n * y for n, _, y in fil), 100)
assert (xm - 6, ym - 14) == (F(11, 2), F(39, 5)) and sum(n * (x - xm) * (y - ym) for n, x, y in fil) == 2010 and sum(n * (x - xm) ** 2 for n, x, _ in fil) == 1225
for v, r, d in ((2010 / 1225, 1.64, .005), (21.8 - 1.64 * 11.5, 2.93, .015), (200 ** 2 / 450, 88.9, .05), (80 ** 2 / 50, 128, 1e-9), (sqrt(200 ** 2 / 450 + 128), 14.7, .05),
                (200 ** 2 / 50, 800, 1e-9), (80 ** 2 / 450, 14.2, .05), (sqrt(800 + 80 ** 2 / 450), 28.5, .05), (sqrt(1 / 40 + 9 / 360), .224, .0005),
                (log(1100 / 1000), .095, .0005), (log(5500 / 5000), .095, .0005), (100 * (exp(.4) - 1), 49, .5), (1.1 ** .6, 1.0589, .00005)):
    cerca(v, r, d)
assert F(60, 80) == F(3, 4) and round(100 * F(80, 140)) == 57 and 10 - 20 * F(4, 10) == 2 and 6 - F(3, 10) * 10 == 3 and (62 - 50) - (64 - 60) == 8
assert F(-4 * 16 + 4 * 32, 32) == 2 and F((-20 + 30) + (-16 + 26), 16) == F(5, 4)

comprueba("recta", mco([10, 12, 20], [0, 1, 2])[1], 30 - 1.5 * 12, 4 / 14)
comprueba("residuos", mco(aulas[2], aulas[0], aulas[1])[1], 200, F(8, 16))
comprueba("omitida", (.10 - .25) / .3, 0)
comprueba("malos", 10 - 20 * .4, 1)
comprueba("coeficiente", 50 + 1200 * .1)
comprueba("robusto", al_reves[0], iguales[0] - iguales[1], sqrt(1 * 1 + 0 + 1 * 1) / 2)
comprueba("interaccion", 3 - .1 * 40, 800 * 16)
comprueba("log", 100 * (exp(.7) - 1), 100 * (1.1 ** .6 - 1))
# errores comunes, en "Se confunde con"
cerca(exp(.5), 1.65, .005), dice("log", "0.50", "65 %", "1.65")
print("Capítulo 11: regresión, controles, sesgo, error robusto y logaritmo, sin diferencias.")
