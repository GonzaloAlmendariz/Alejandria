"""Capítulo 2: condicional, independencia, promedios por grupo y la varianza partida en dos."""
import json
import random

from comun import *  # noqa: F403

random.seed(2)
CASAS = [F(v) for v in (2, 4, 6, 8)]
M = muestras(4, 2)
P = lambda s, dado=lambda m: True: F(sum(s(m) for m in M if dado(m)), sum(dado(m) for m in M))
A, D = (lambda m: 0 in m), (lambda m: 3 in m)
assert P(D, A) == F(1, 3) == P(A, D) and P(D) == F(1, 2) and P(D, lambda m: 0 not in m) == F(2, 3)
assert P(D) == P(A) * P(D, A) + F(1, 2) * F(2, 3)

# Reglas sobre poblaciones al azar, con grupos de tamaños distintos.
for _ in range(80):
    g = [[F(random.randint(-9, 20)) for _ in range(random.randint(1, 5))] for _ in range(random.randint(1, 5))]
    y = [v for a in g for v in a]
    N, mu = len(y), media(y)
    total = sum((v - mu) ** 2 for v in y)
    dentro = sum((v - media(a)) ** 2 for a in g for v in a)
    entre = sum(len(a) * (media(a) - mu) ** 2 for a in g)
    assert total == dentro + entre and mu == sum(F(len(a), N) * media(a) for a in g)
    V = lambda a: media([(v - media(a)) ** 2 for v in a])
    assert V(y) == sum(F(len(a), N) * V(a) for a in g) + sum(F(len(a), N) * (media(a) - mu) ** 2 for a in g)
    fino = [p for a in g for p in ((a[:1], a[1:]) if len(a) > 1 else (a,))]
    assert sum((v - media(a)) ** 2 for a in fino for v in a) <= dentro
    h = [F(random.randint(-9, 20)) for _ in g]
    assert sum((v - media(a)) * k for a, k in zip(g, h) for v in a) == 0
    assert sum((v - k) ** 2 for a, k in zip(g, h) for v in a) == dentro + sum(len(a) * (media(a) - k) ** 2 for a, k in zip(g, h))

bayes = lambda p, s, f: p * s / (p * s + (1 - p) * f)
assert bayes(F(4, 100), F(9, 10), F(1, 10)) == F(36, 132)
comprueba("condicional", F(9800, 262), F(800, 38), 100 * F(36 * 9, 36 * 9 + 96 * 1))
for N in range(3, 12):
    assert F(6, N * (N - 1) * (N - 2)) == F(1, comb(N, 3))
comprueba("independencia", 1 - F(6, 10) ** 3)
# Las causas que nombran los errores previstos.
assert round((50 - 0.7 * 36) / 0.3, 2) == 82.67 and round(50 + 0.3 * (50 - 36), 1) == 54.2
assert 26 + 6 ** 2 == 62 and 26 + (3 ** 2 + 3 ** 2) / (2 - 1) == 44
comprueba("promedio-grupo", (50 - F(3, 10) * 36) / F(7, 10), F(34, 10) * 12)
assert F(30 * 14 + 10 * 18, 40) == 15 and F(50 * 10 + 50 * 16, 100) == 13 and F(90 * 11 + 10 * 17, 100) == F(116, 10)
comprueba("entre-dentro", F(16 + 36, 2) + F(9 + 9, 2), F(500 - 380, 500))
notas = [[10, 12, 14], [13, 15, 17], [16, 18, 20]]
assert sum((v - 15) ** 2 for a in notas for v in a) == 78 and round(100 * 54 / 78) == 69

# La Ciudad: los números que citan los textos.
gasto = json.loads((RAIZ / "src/figuras/ciudad.json").read_text())["parecidos"]
distrito = lambda k: k // 450 * 2 + k % 30 // 15
G = [[gasto[k] for k in range(900) if distrito(k) == d] for d in range(4)]
medias = [sum(a) / 225 for a in G]
assert [round(m, 1) for m in medias] == [12.5, 17.1, 25.2, 31.7]
assert [sum(v < 16 for v in a) for a in G] == [158, 98, 6, 0]
assert round(sum(medias) / 4, 1) == 21.6 and round(sum(w * m for w, m in zip((0.4, 0.4, 0.1, 0.1), medias)), 1) == 17.5
assert (round(100 * 158 / 225), round(100 * 158 / 262), round(100 * 158 / 900), round(100 * 262 / 900)) == (70, 60, 18, 29)
# Los números de las notas a mano.
assert F(225, 900) * F(158, 225) == F(158, 900) and F(9, 10) * 40 == 36 and F(1, 10) * 960 == 96 and round(36 / 132, 2) == 0.27
assert round(98 / 262, 3) == 0.374 and F(20, 100) * 40 == 8 and F(50, 100) * 60 == 30 and round(8 / 38, 2) == 0.21
assert 3 * 9 + 0 + 3 * 9 == 54 and F(16 + 36, 2) + F(9 + 9, 2) == 35 and F(500 - 380, 500) == F(24, 100) and round(1 - 0.6**3, 3) == 0.784
print("Capítulo 2: reglas, tablas y problemas, sin diferencias.")
