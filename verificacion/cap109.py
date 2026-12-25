"""Capítulo 109: votaciones, talleres, encuentros, metodología Q y quejas."""
from itertools import permutations, product
from random import Random
from statistics import mean, median
from comun import *  # noqa: F403

az = Random(109)
# --- votante mediano: preferencias de un solo pico cualesquiera, no solo por distancia ---
def pico(x, op):
    """Orden al azar de las opciones, con pico en x: las de cada lado empeoran al alejarse."""
    iz, de = [o for o in op if o < x][::-1], [o for o in op if o > x]
    r = [x] if x in op else []
    while iz or de:
        l = iz if iz and (not de or az.random() < .5) else de
        r.append(l.pop(0))
    return r
for _ in range(3000):
    q = az.choice((1, 3, 5, 7, 9)); op = sorted(az.sample(range(60), 12)); xs = [az.choice(op) for _ in range(q)]
    M = median(xs); pr = [pico(x, op) for x in xs]
    v = lambda a, b: sum(p.index(a) < p.index(b) for p in pr)
    assert all(2 * v(M, y) >= q + 1 for y in op if y != M)
    assert [a for a in op if all(2 * v(a, b) > q for b in op if b != a)] == [M]
    s = sorted(xs); s[-1] += 1000; assert median(s) == M or q == 1
I5 = [5, 8, 10, 15, 30]
vo = lambda I, a, b: sum(abs(x - a) < abs(x - b) for x in I)
assert [vo(I5, 10, y) for y in (5, 8, 15, 30)] == [4, 3, 3, 4] and mean(I5) == 13.6 and mean([5, 8, 10, 15, 300]) == 67.6
o = ["parque posta pista".split(), "posta pista parque".split(), "pista parque posta".split()]
ga = lambda a, b: sum(x.index(a) < x.index(b) for x in o)
assert ga("parque", "posta") == ga("posta", "pista") == ga("pista", "parque") == 2
S7 = [4, 6, 9, 12, 15, 20, 50]
comprueba("votante-mediano", median(S7), vo(S7, 12, 20), median([10, 12, 14, 20, 240]))

# --- reglas ---
G = {("losa", "agua", "posta"): 40, ("posta", "agua", "losa"): 35, ("agua", "posta", "losa"): 25}
w = lambda a, b: sum(n for r, n in G.items() if r.index(a) < r.index(b))
bo = {x: sum(n * (2 - r.index(x)) for r, n in G.items()) for x in ("losa", "posta", "agua")}
assert bo == {"losa": 80, "posta": 95, "agua": 125} and w("posta", "losa") == 60 and w("agua", "losa") == 60 and w("agua", "posta") == 65
comprueba("reglas-votacion", 2 * 30 + 45, 30 + 25)

# --- créditos ---
assert 64 + 25 + 9 == 98 and 81 - 64 == 17 and 1095 + 1048 + 1055 == 3198
comprueba("puntos-intensidad", 100 - 49 - 25 - 16, 36 - 25)

# --- grupo nominal ---
assert sum((5, 5, 4, 3)) == sum((3, 3, 3, 2, 2, 2, 1, 1)) == 17 and 100 * F(17, 40) == F(85, 2)
comprueba("grupo-nominal", 5 + 4 + 4 + 2 + 1, 100 * F(27, 45))

# --- deliberativa ---
assert (58 - 40) - (46 - 42) == 14
comprueba("encuesta-deliberativa", (60 - 35) - (43 - 38), 100 * F(50 - 20, 200))

# --- sorteo ---
assert 30 * 8 / F(6, 100) == 4000 and 24 + 126 + 90 == 240 and 7 + 16 + 7 == 30 and round(.22 * 30) == 7
assert [round(100 * a / b, 1) for a, b in ((7, 24), (16, 126), (7, 90))] == [29.2, 12.7, 7.8] and 3.5 < 29.2 / 7.8 < 4
comprueba("asamblea-sorteo", 50 * 10 / F(4, 100), 100 * F(9, 24))

# --- consulta previa ---
assert 10 + 60 + 30 + 30 == 130 and 10 + 50 + 30 + 30 == 120
comprueba("consulta-previa", min(30, 120 - 85))

# --- tarjeta ---
T = {"trato": ((1.8, 3.2, 2.5), 4.1, 2.5, 1.6), "medicinas": ((2, 2.2, 2.1), 2, 2.1, -.1), "horario": ((3, 1.6, 2), 3.4, 2.2, 1.2)}
for u, p, m, b in T.values():
    cerca(mean(u), m, 1e-9), cerca(p - mean(u), b, 1e-9)
assert F(45, 60) == F(3, 4)
comprueba("tarjeta-comunitaria", F(9, 2) - 3, 100 * F(52, 80))

# --- Q: la fórmula corta contra la correlación, en muchas plantillas ---
P = [2, 1, 1, 0, 0, 0, -1, -1, -2]
def r(a, b): return F(sum(x * y for x, y in zip(a, b)), sum(x * x for x in a))
for _ in range(500):
    a, b = P[:], P[:]; az.shuffle(a); az.shuffle(b)
    assert r(a, b) == 1 - F(sum((x - y) ** 2 for x, y in zip(a, b)), 2 * 12)
A, B = [2, 1, 1, -2, -1, 0, 0, 0, -1], [1, 2, 0, -1, -2, 1, 0, 0, -1]
assert sorted(A) == sorted(B) == sorted(P) and r(A, B) == F(3, 4) and sum(x * x for x in P) == 12
comprueba("metodo-q", 1 - F(18, 24), sum(x * x * n for x, n in zip(range(-3, 4), (1, 2, 3, 4, 3, 2, 1))))

# --- quejas ---
assert 300 / F(3, 10) == 1000 and 40 / F(2, 100) == 2000 and 40 / F(1, 100) == 4000 and round(40 / .03) == 1333
cerca(19317 / 139993, .138, .001)
comprueba("quejas-dato", 30 / F(5, 100), (40 / F(8, 100)) / (60 / F(20, 100)))
