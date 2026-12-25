"""Capítulo 102: velocidad media, tráfico diario, peatones, pasajeros por tramo, viajes entre zonas, rating, tiempo confiable y muertes en las pistas."""
from math import sqrt
from random import Random
from comun import *  # noqa: F403

# --- velocidad media: el teorema con fracciones, para muchos repartos de autos ---
def medias(q, v):
    d = [F(a, b) for a, b in zip(q, v)]
    t = F(sum(a * b for a, b in zip(q, v)), sum(q))
    e = sum(a * b for a, b in zip(d, v)) / sum(d)
    s2 = sum(a * (b - e) ** 2 for a, b in zip(d, v)) / sum(d)
    return t, e, s2, sum(d)


az = Random(102)
for _ in range(300):
    k = az.randint(1, 5)
    q, v = [az.randint(1, 90) for _ in range(k)], [az.randint(5, 110) for _ in range(k)]
    t, e, s2, d = medias(q, v)
    assert t == e + s2 / e and t >= e and e == F(sum(q)) / d and (t == e) == (len(set(v)) == 1)
assert medias([60, 60], [30, 60]) == (45, 40, 200, 3)
assert F(2 * 900 + 3600, 3) == 1800 and 1800 - 1600 == 200


def foto():
    """Los mismos autos vistos de verdad: se sueltan a intervalos iguales y se cuenta cuántos hay en 60 km."""
    n = {30: 0, 60: 0}
    for v in n:
        for salida in range(1, 241):
            pos = F(v * (240 - salida), 60)
            n[v] += pos < 60
    return n


assert foto()[30] == 2 * foto()[60]
r = [20, 30, 40, 50, 60]
arm = 5 / sum(F(1, a) for a in r)
cerca(arm, 34.5, .05), cerca(60 / arm, 1.74, .005)
assert F(60, 40) == F(3, 2) and sum(F(60, a) for a in r) / 5 == 60 / arm
comprueba("velocidad-media", F(240, 5), F(900, 45), 50 + F(100, 50))

# --- tráfico diario ---
sem = [900, 850, 880, 900, 1100, 1300, 1070]
assert sum(sem) == 7000 and F(7000, 7) * F(4500, 5000) == 900
comprueba("trafico-diario", F(4200, 7) * F(105, 100), F(6000, 7500))

# --- peatones ---
c = [20, 35, 60, 45, 30]
assert 6 * sum(c) == 1140 and round(6 * sqrt(sum(c))) == 83 and round(100 * 83 / 1140) == 7 and round(100 * (1800 / 1140 - 1)) == 58
comprueba("conteo-peatones", 4 * sum([40, 70, 55, 35]), 880 * F(500, 440))

# --- pasajeros por tramo: también uno por uno, con el que sube primero baja primero ---
suben, bajan, km = [20, 25, 5, 0], [0, 5, 30, 15], [2, 3, 1]
bordo, x = [], 0
for a, b in zip(suben, bajan):
    x += a - b
    bordo.append(x)
cola, recorrido, pos = [], 0, 0
for j in range(4):
    for _ in range(bajan[j]):
        recorrido += pos - cola.pop(0)
    cola += [pos] * suben[j]
    pos += km[j] if j < 3 else 0
assert bordo == [20, 40, 15, 0] and not cola and recorrido == sum(a * b for a, b in zip(bordo, km)) == 175 and sum(suben) == 50
comprueba("pasajeros-km", 18 + 12 - 7, F(360, 80) * 5000)

# --- viajes entre zonas ---
M = [[50, 30, 10], [28, 40, 25], [12, 25, 60]]
assert M[0][1] + M[0][2] + M[1][0] + M[2][0] == 80 and F(100, 80) == F(5, 4) and 1 - F(80, 100) == F(1, 5)
for enc, con, f in ((3.2, 6.3, 1.98), (4.1, 1.6, .39), (156.1, 345.6, 2.21), (978.5, 1005.3, 1.03), (285.9, 751.4, 2.63)):
    cerca(con / enc, f, .013)
comprueba("origen-destino", F(90, 60), F(18000, 3600))

# --- rating ---
assert F(1, 10) == F(4, 10) * F(1, 4) and F(12, 60) == F(1, 5) and F(12, 100) == F(6, 10) * F(1, 5)
cerca(1.96 * sqrt(8 * 92 / 3000), .97, .01)
comprueba("rating-share", 35 * F(1, 5), 1.96 * sqrt(10 * 90 / 2500))

# --- tiempo confiable ---
assert F(26, 40) == F(65, 100) and round(100 * 10 / 45) == 22 and 20 * F(14, 10) == 28 and 15 * F(16, 10) == 24
comprueba("tiempo-confiable", 30 * F(3, 2), F(50, 20))

# --- muertes en las pistas ---
assert F(120, 12000) * 100 == 1 and F(90, 900) * 100 == 10
cerca(1.10 / 1.25, .88, 1e-9)
comprueba("muertes-transito", F(120, 8), F(4, 100) / F(6, 300))
