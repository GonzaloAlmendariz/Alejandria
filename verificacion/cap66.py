"""Capítulo 66: predecir con aprendizaje automático."""
from math import ceil

from comun import *  # noqa: F403

mom = lambda p: p / (1 - p)  # noqa: E731
inv = lambda o: o / (1 + o)  # noqa: E731
prom = lambda v: sum(v) / F(len(v))  # noqa: E731

# Comparación con un modelo simple
assert [100 - e for e in (100, 72, 64, 61)] == [0, 28, 36, 39]
cerca(100 * (1 - 61 / 64), 5, .4)
comprueba("comparar-simple", 100 * (1 - F(40, 50)), 95 - 94)

# Bosque de árboles
var = lambda v, r, b: r * v + (1 - r) * v / b  # noqa: E731
for y, a, b, m in ((10, 8, 14, 11), (20, 24, 18, 21), (30, 30, 30, 30), (40, 34, 44, 39)):
    T = [F(a), F(b)]
    assert prom(T) == m and (m - y) ** 2 == prom([(t - y) ** 2 for t in T]) - prom([(t - m) ** 2 for t in T])
assert prom([4, 16]) == 10 and prom([9, 9]) == 9
for v, r, b in ((36, F(1, 4), 2), (36, F(1, 4), 100), (40, F(6, 10), 10), (50, F(4, 10), 20)):
    assert var(v, r, b) == (b * v + b * (b - 1) * r * v) / F(b * b)
assert var(36, F(1, 4), 2) == F(45, 2)
cerca(var(36, .25, 100), 9.27, .001), cerca(var(36, .25, 100) - var(36, .25, 10000), .27, .003)
for r, b, w in ((.6, 10, 25.6), (.6, 500, 24.0), (.2, 10, 11.2), (.2, 500, 8.1)):
    cerca(var(40, r, b), w, .05)
cerca(var(40, .2, 500), 8.06, .005), cerca((1 - 1 / 1000) ** 1000, .37, .003), cerca(100 * var(1, .3, 500), 30.14, .001), cerca(100 * var(1, .3, 5000), 30.01, .005)
comprueba("bosque", var(50, F(4, 10), 20), 100 * (1 - F(4, 10)), 30 - 18)

# Árboles en secuencia
Y = [F(v) for v in (10, 20, 30, 60)]


def corte(r):
    """El corte que deja menos error, y lo que dice a cada lado."""
    op = []
    for k in (1, 2, 3):
        a, b = prom(r[:k]), prom(r[k:])
        op.append((sum((v - a) ** 2 for v in r[:k]) + sum((v - b) ** 2 for v in r[k:]), k, [a] * k + [b] * (4 - k)))
    return min(op)


f, pasos = [prom(Y)] * 4, []
for _ in range(3):
    r = [a - b for a, b in zip(Y, f)]
    pasos.append((list(map(int, f)), sum(v * v for v in r), r, corte(r)[1]))
    f = [a + b / 2 for a, b in zip(f, corte(r)[2])]
assert [p[:2] for p in pasos] == [([30] * 4, 1400), ([25, 25, 25, 45], 500), ([20, 20, 30, 50], 200)]
assert pasos[0][2] == [-20, -10, 0, 30] and pasos[0][3] == 3 and pasos[1][2] == [-15, -5, 5, 15] and pasos[1][3] == 2
cerca(100 * .9 ** 3, 72.9, 1e-9)
comprueba("impulso", 40 + .1 * 12, 100 * F(1, 2) ** 3)

# Fuga de información
assert F(95 - 81, 100) == F(14, 100) and F(79 - 70, 100) == F(9, 100) and 60 * F(1, 5) == 12
comprueba("fuga-datos", F(1, 4) * 80, 1500 * F(8, 10))

# Resultados poco frecuentes
assert 98000 / 2000 == 49 and inv(F(1, 49) * 49) == F(1, 2) and mom(F(2, 100)) == F(1, 49)
for p, o, dice in ((.01, .0101, 33), (.02, .0204, 50), (.10, .111, 84)):
    cerca(mom(p), o, .0005), cerca(100 * inv(49 * mom(p)), dice, .5)
cerca(49 * mom(.1), 5.44, .005), cerca(mom(.84) / 49, .11, .005), cerca(100 * inv(mom(.84) / 49), 10, .5)
assert 500 * F(2, 100) == 10 and 150 / 10 == 15
comprueba("resultado-raro", 100 * inv(mom(F(6, 10)) / 10), 100 * inv(F(1, 19)))

# Calibración de un modelo
for p, o, q in ((.1, .056, 5), (.3, .214, 18), (.6, .75, 43)):
    cerca(mom(p) / 2, o, .0005), cerca(100 * inv(mom(p) / 2), q, .5)
assert 100 + 300 + 600 == 1000 and 50 + 180 + 430 == 660
cerca(mom(.3), .43, .002)
comprueba("calibrar-modelo", 100 * inv(mom(F(8, 10)) / 4), F(12, 100) * 2500 - 200)

# Importancia al desordenar
assert [v - 100 for v in (140, 108, 110, 165, 100)] == [40, 8, 10, 65, 0]
comprueba("importancia-desordenar", prom([31, 29, 33, 31]) - 25, F(60, 40))

# Forma de un efecto en un modelo
assert [prom(v) for v in ((5, 25), (15, 15), (25, 5))] == [15] * 3 and prom([20, 50, 80]) == 50
comprueba("efecto-en-modelo", prom([10, 14, 20, 8]), F(7, 10) * 30 - F(3, 10) * 20)

# Explicación de una predicción
parte = lambda n, a, b, t: (F(a - n + t - b, 2), F(b - n + t - a, 2))  # noqa: E731
assert parte(300, 400, 350, 500) == (125, 75) and parte(600, 640, 620, 700) == (60, 40)
comprueba("explicar-caso", parte(600, 640, 620, 700)[0], .35 - (.10 + .22 - .02))

# Margen para cualquier modelo
puesto = lambda n, c: ceil(F(c, 100) * (n + 1))  # noqa: E731
assert [abs(a - b) for a, b in ((50, 51), (62, 60), (40, 43), (75, 69))] == [1, 2, 3, 6]
assert puesto(4, 80) == 4 and puesto(4, 70) == 4 and puesto(4, 90) == 5 and puesto(99, 90) == 90
for c, n in ((80, 4), (90, 9), (95, 19), (98, 49)):
    assert puesto(n, c) <= n < puesto(n - 1, c) + 1 and puesto(n - 1, c) > n - 1 and F(c, 100 - c) == n
for n in range(1, 60):
    for c in (50, 70, 80, 90, 95):
        assert 0 <= F(puesto(n, c), n + 1) - F(c, 100) < F(1, n + 1)
comprueba("intervalo-conforme", puesto(199, 95), F(98, 2), F(2300, 25))

# Errores en dos grupos
v = lambda p, s, f: p * s / (p * s + (1 - p) * f)  # noqa: E731
ferr = lambda p, s, w: p / (1 - p) * (1 - w) / w * s  # noqa: E731
s, f = F(3, 4), F(1, 4)
assert v(F(6, 10), s, f) == F(45, 55) and v(F(2, 10), s, f) == F(15, 35)
cerca(F(45, 55), .82, .002), cerca(F(15, 35), .43, .002), cerca(ferr(F(2, 10), s, F(45, 55)), .042, .0005), cerca(1 / 1.22, .82, .001), cerca(1 / 2.33, .43, .001)
assert f / ferr(F(2, 10), s, F(45, 55)) == 6
cerca(100 * v(.2, .8, .1), 67, .4), cerca(100 * v(.5, .8, .1), 89, .2)
for p in range(1, 20):
    q = F(p, 20)
    assert ferr(q, s, v(q, s, f)) == f and v(q, s, 0) == 1 and (p == 1 or v(q, s, f) > v(q - F(1, 20), s, f))
assert ferr(F(2, 10), F(8, 10), F(8, 10)) == F(1, 20)
comprueba("equidad-modelo", 100 * v(F(1, 10), F(9, 10), F(1, 10)), ferr(F(1, 2), F(8, 10), F(8, 10)))

# Vigilancia de un modelo
cerca(sqrt(1000 * .2 * .8), 12.6, .06), cerca(100 / sqrt(160), 7.9, .01), cerca(mom(.3) / mom(.2), 1.71, .005), cerca(100 * inv(mom(.3) / mom(.2)), 63, .2)
comprueba("modelo-envejece", 19 / sqrt(90), 100 * inv(mom(F(8, 10)) * mom(F(2, 10)) / mom(F(1, 2))))
