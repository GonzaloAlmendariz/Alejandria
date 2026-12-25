"""Capítulo 111: visitas y personas, turismo, eventos, museos, parques y lectura."""
from fractions import Fraction as F
from random import Random
from comun import *  # noqa: F403

az = Random(111)
# --- personas distintas: se arma la lista de visitas, una fila por visita ---
for _ in range(400):
    f = [az.randint(1, 12) for _ in range(az.randint(2, 40))]
    L = [x for x in f for _ in range(x)]; N, V = len(f), len(L)
    h = sum(F(1, x) for x in L) / V; mu = F(V, N); va = sum((x - mu) ** 2 for x in f) / N
    assert h == F(N, V) and V * h == N and F(sum(L), V) == mu + va / mu and V / F(sum(L), V) <= N
b = [1] * 100 + [9] * 100
assert sum(b) == 1000 and F(sum(x * x for x in b), 1000) == F(82, 10) and round(1000 / 8.2) == 122
t = {1: 40, 2: 40, 5: 60, 10: 60}
S = sum(F(n, k) for k, n in t.items()); m = F(sum(k * n for k, n in t.items()), 200)
assert [F(n, k) for k, n in t.items()] == [40, 20, 12, 6] and S == 78 and 6000 * S / 200 == 2340 and m == F(51, 10) and int(6000 / m) == 1176
vr = sum(n * (F(1, k) - S / 200) ** 2 for k, n in t.items()) / 200; ee = 6000 * (float(vr) / 200) ** .5
assert round(2340 - 1.96 * ee, -2) == 2100 and round(2340 + 1.96 * ee, -2) == 2600
assert round(451702 / 1.25, -3) == 361000
comprueba("personas-distintas", 8000 * .75, (5 + 5 * F(1, 5)) / 10, 4 + F(12, 4))

# --- visitante, turista y excursionista ---
assert 400 + 220 + 30 + 210 + 140 == 1000 and 210 + 140 == 350 and round(100 * 210 / 350) == 60 and 1000 / 210 < 5
comprueba("visitante-turista", 800 - 320 - 160 - 200, F(1, 4) * 300 + F(3, 4) * 60)

# --- ocupación ---
assert 2500 * F(24, 10) == 6000 and 500 * 30 - 100 * 10 == 14000 and round(6000 / 140, 1) == 42.9 and 6000 / 150 == 40
assert round(4000 / 70, 1) == 57.1 and 6000 / 4000 == 1.5 and 7000 * 2 == 14000 and abs(50 * 1.1 / 1.25 - 44) < 1e-9
comprueba("ocupacion-hotelera", F(100 * 1080, 60 * 30), F(9000, 3600))

# --- gasto nuevo ---
assert 4000 * F(1, 2) * 180 == 360000 and 6000 * 40 + 4000 * 180 == 960000 and F(360, 960) == F(375, 1000) and 360 - 90 == 270
comprueba("gasto-nuevo", 5000 * F(6, 10) * 150, 800 * 120)

# --- capacidad de carga ---
cf = lambda L, a, r: F(L, a) * r
assert cf(670, 67, 5) == 50 and 50 * F(8, 10) * F(9, 10) == 36 and 36 * F(45, 100) == F(162, 10) and 16 * 17 == 272
assert int(cf(670, 47, 5) * F(72, 100) * F(45, 100)) == 23
comprueba("capacidad-carga", cf(900, 60, 4), 60 * F(3, 4) * F(2, 5))

# --- museo ---
assert 280 / 14 == 20 and 18 / 50 == .36 and [100 * x / 50 for x in (44, 20, 6)] == [88, 40, 12]
assert round(300 * .3048 ** 2) == 28 and 900 / 25 == 36 and 240 / 12 == 20
comprueba("visita-museo", F(180, 6), F(900, 40))

# --- lectura y participación ---
assert round(.473 * 4, 1) == 1.9 and round(.6 * 3.4, 2) == 2.04 and round(.473 * 4.3, 2) == 2.03
assert .3 * 5 == 1.5 and .45 * 4 == 1.8
comprueba("habito-lectura", .3 * 5, 1.2 / .4)
assert round(8.3 + 8.2 + 7.8, 1) == 24.3 and round(24.3 / 14.9, 2) == 1.63
comprueba("participacion-cultural", F(48, 32), 20 + 25 - 35)

# --- parque: visitas simuladas, contadas en un momento cualquiera ---
assert F(20 + 10 + 30 + 60, 4) == 30 and 30 * 12 == 360 and 360 / .75 == 480 and 48 / 120 == .4 and 6 / 40 == .15
v = [(az.uniform(0, 12), az.uniform(.25, 1.25)) for _ in range(3000)]
p = [sum(a <= z < a + d for a, d in v) for z in [az.uniform(0, 13.25) for _ in range(1500)]]
assert abs(sum(p) / len(p) * 13.25 / (sum(d for _, d in v) / len(v)) / len(v) - 1) < .03
comprueba("uso-parque", 24 * 10 / .5, F(8 + 12 + 20 + 35 + 25, 5) * 14)
