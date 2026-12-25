"""Capítulo 51: modos, incentivos, mensajes, tiempos, panel, viñetas, permisos y codificación con un modelo."""
from itertools import combinations
from statistics import median

from comun import *  # noqa: F403

# Seis personas con sus dos respuestas posibles.
T, I = [F(x) for x in (2, 4, 3, 5, 7, 6)], [F(x) for x in (3, 5, 4, 7, 8, 9)]
t, i = (0, 1, 2), (3, 4, 5)
en = lambda v, s: media([v[k] for k in s])
D, S, M = en(I, i) - en(T, t), en(T, i) - en(T, t), en(I, i) - en(T, i)
assert (D, S, M) == (5, 3, 2) and D == S + M
sorteos = [en(I, s) - en(T, [k for k in range(6) if k not in s]) for s in combinations(range(6), 3)]
assert len(sorteos) == 20 and media(sorteos) == media([b - a for a, b in zip(T, I)]) == F(3, 2)
mixta = media([T[k] for k in t] + [I[k] for k in i])
assert mixta == F(11, 2) and media(T) == F(9, 2) and mixta - media(T) == F(1, 2) * M
cerca(.6 * 8 + .4 * 10, 8.8), cerca(.6 * 8 + .4 * 14, 10.4), cerca(.4 * 4, 1.6)

# Incentivos y mensajes.
cerca(12 / .3, 40), cerca(17 / .4, 42.5), cerca(12 / .36 + 5, 38.33, .004), cerca(17 / 40, .425)
for a, b, c in ((60, 92, 55), (55, 77, 43), (33, 82, 27)):
    cerca(a * b / 100, c, .7)
cerca(600 / (.85 * .6 * .92), 1278.8, .06), cerca(60 * .92 * .85, 46.9, .1)

# Tiempos.
q = [2.5, 4, 7, 8, 9, 10, 11, 13, 30]
assert median(q) == 9 and sum(x < 4.5 for x in q) == 2 == sum(x < 5.25 for x in q)
cerca(sum(q) / 9, 10.5), cerca((sum(q) + 270) / 9, 40.5)
assert sum(x < 20.25 for x in q[:-1] + [300]) == 8

# Panel.
cerca(100 * F(80 + 378, 740), 61.9, .02), cerca(100 * (2 * 80 + F(10, 9) * 378) / 1000, 58), cerca(.6 + .4 * .7, .88)
assert .4 * 200 == 80 and round(.7 * 540) == 378 and 2 * 200 + F(10, 9) * 540 == 1000

# Viñetas: la fórmula da lo mismo que la definición por casos, con todos los órdenes de dos personajes.
C = lambda y, z: 1 + 2 * sum(k < y for k in z) + sum(k == y for k in z)
for y in range(1, 6):
    for a, b in combinations(range(1, 6), 2):
        assert C(y, (a, b)) == (1 if y < a else 2 if y == a else 3 if y < b else 4 if y == b else 5)
assert C(3, (1, 2)) == 5 and C(3, (3, 5)) == 2

# Permisos.
cerca(1000 * .35 * .8 * .9, 252), cerca(1000 * .35 * .8, 280), cerca(.8 * .9, .72)

# Codificación: corrección y margen, con la varianza de las 400 diferencias una por una.
d = [1] * 36 + [-1] * 12 + [0] * 352
m = F(sum(d), 400)
v = F(sum(x * x for x in d), 400) - m * m
assert 88 + 36 == 124 and 12 + 264 == 276 and 88 + 12 == 100 and m == F(6, 100) == F(124 - 100, 400) and F(88 + 264, 400) == F(88, 100)
cerca(196 * sqrt(v / 400), 3.3, .05), cerca(196 * sqrt(.31 * .69 / 400), 4.5, .05), cerca(24 + 31 - 25, 30)

comprueba("separar-modo", 9 - 5, .5 * 6)
comprueba("incentivos", 20 / .5)
comprueba("encuesta-mensajes", 4000 * .45 * .8)
comprueba("respuestas-apuradas", .6 * 12)
comprueba("perdidas-panel", F(80) / F(240, 300))
comprueba("vinetas", C(4, (2, 4)))
comprueba("entrevista-menores", 270 / (.4 * .75 * .9))
# Dos preguntas de opciones. El plazo: martes más 48 horas es jueves a la misma hora.
assert ["martes", "miércoles", "jueves"][48 // 24] == "jueves"
comprueba("datos-personales")
comprueba("codificacion-automatica", 40 + 36 - 42)
print("Capítulo 51: modos, costos, pérdidas, viñetas, permisos y corrección de un modelo, sin diferencias.")
