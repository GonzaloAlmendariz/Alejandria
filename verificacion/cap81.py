"""Capítulo 81: ajuste por rondas, límites, visitas, propensión, tardías, esfuerzo, puerta, no sabe y duración."""
from itertools import product
from math import log
from comun import *  # noqa: F403

# Ajuste por rondas, con fracciones.
def filas(w, M): return [[v * F(M[i], 1) / sum(f) for v in f] for i, f in enumerate(w)]
def cols(w, C): return [list(r) for r in zip(*filas([list(r) for r in zip(*w)], C))]
raz = lambda w: F(w[0][0] * w[1][1], 1) / (w[0][1] * w[1][0])
w0 = [[F(20), F(30)], [F(10), F(40)]]
w1 = filas(w0, (60, 40)); w2 = cols(w1, (50, 50)); w3 = filas(w2, (60, 40)); w4 = cols(w3, (50, 50))
assert w1 == [[24, 36], [8, 32]] and all(raz(w) == F(8, 3) for w in (w0, w1, w2, w3, w4))
for w, v in ((w2, (37.5, 26.5, 12.5, 23.5)), (w3, (35.2, 24.8, 13.9, 26.1)), (w4, (35.9, 24.4, 14.1, 25.6))):
    for a, b in zip(w[0] + w[1], v):
        cerca(a, b, .051)
cerca(sum(w2[0]), 64, .05), cerca(sum(w4[0]), 60.2, .05)
D = lambda m, w: sum(a * log(a / b) for f, g in zip(m, w) for a, b in zip(f, g))
for a, b, c, d, r in product((3, 10, 25), (5, 30), (8, 20), (4, 40), (20, 55, 60, 75)):
    w = [[F(a), F(b)], [F(c), F(d)]]
    n = a + b + c + d
    w = [[v * 100 / n for v in f] for f in w]
    M, C = (r, 100 - r), (45, 55)
    for m in ([[F(r * 45, 100), F(r * 55, 100)], [F((100 - r) * 45, 100), F((100 - r) * 55, 100)]], [[F(r * 45, 100) - 2, F(r * 55, 100) + 2], [F((100 - r) * 45, 100) + 2, F((100 - r) * 55, 100) - 2]]):
        W = [sum(f) for f in w]
        baja = sum(x * log(x / y) for x, y in zip(M, W))
        v = filas(w, M)
        assert baja >= -1e-12 and abs(D(m, v) - (D(m, w) - baja)) < 1e-9 and D(m, cols(v, C)) <= D(m, v) + 1e-12
    v = w
    for _ in range(60):
        v = cols(filas(v, M), C)
    assert abs(sum(v[0]) - r) < 1e-6
cerca(60 * log(60 / 50), 10.94, .005), cerca(40 * log(40 / 50), -8.93, .005), cerca(60 * log(1.2) + 40 * log(.8), 2.01, .005)
assert all(log(x / 100) >= 1 - 100 / x - 1e-12 for x in range(1, 1000))
cerca(2 / .3, 6.7, .05)

# Límites, visitas, propensión y tardías.
lim = lambda r, p: (F(r) * p, F(r) * p + 100 * (1 - F(r)))
assert lim(F(7, 10), 40) == (28, 58) and lim(F(8, 10), 65) == (52, 72) and lim(F(3, 4), 60)[0] == 45 and lim(F(85, 100), 60)[0] == 51
assert 52 + F(2, 10) * 45 == 61 and 52 + F(2, 10) * 65 == 65 and 45 + F(1, 4) * 20 == 50
q, vis, fuera = 1.0, 0.0, []
for c in (.52, .42, .38, .33):
    vis += q; q *= 1 - c; fuera.append(q)
cerca(q, .116, .0005), cerca(100 * vis, 193, .5), cerca(fuera[0], .48, .001), cerca(fuera[1], .28, .005), cerca(fuera[2], .17, .005)
assert 50 / F(8, 10) == F(125, 2) and 50 / F(4, 10) == 125 and F(400 * 40 + 200 * 80, 600) == F(160, 3) and F(40 + 80, 2) == 60
tar = lambda v: F(300 * 60 + 200 * 50 + 100 * 40 + 400 * v, 1000)
assert tar(40) == 48 and tar(30) == 44
cerca(F(32000, 600), 53, .5), cerca(.70 + .19 + .11, 1, 1e-9)

# Esfuerzo, puerta, no sabe y duración.
assert (200 * F(1, 2) - 60) / F(1, 10) == 400 and F(130, 200) == F(65, 100) and 200 - 60 == 140
assert F(104, 160) == F(65, 100) and F(64, 80) == F(8, 10) and 64 + 40 == 104
op = lambda s, n: F(100 * s, 100 - n)
assert op(36, 40) == 60
cerca(op(50, 2), 51, .5), cerca(op(42, 18), 51, .5)
mins = lambda *t: sum(F(n * s) * F(p) for n, s, p in t) / 60
assert mins((60, 10, 1), (4, 45, 1), (20, 15, F(3, 10))) == F(145, 10) and mins((60, 10, 1), (4, 45, 1), (20, 15, 1)) == 18 and F(4 * 45, 60) == 3

comprueba("raking", 12 * F(500, 400), 10 * F(12, 10) * F(1, 2))
comprueba("limites-respuesta", *lim(F(6, 10), 50))
comprueba("visitas-contacto", 100 * F(4, 10) * F(1, 2), 200 + 200 * F(1, 2))
comprueba("propension-respuesta", 30 / F(3, 4), F(300 * 80 + 100 * 20, 400))
comprueba("respuestas-tardias", F(100 * (100 + 30 + 200 * 30 // 100), 500))
comprueba("esfuerzo-dirigido", (300 * F(4, 10) - 90) * 5)
comprueba("presentacion-puerta", F(100 * 120, 250 - 50))
comprueba("opcion-no-sabe", op(30, 25))
comprueba("duracion-cuestionario", mins((40, 12, 1), (10, 24, F(1, 2))))
print("Capítulo 81: ajuste por rondas, límites, visitas, propensión, tardías, esfuerzo, puerta, no sabe y duración, sin diferencias.")
