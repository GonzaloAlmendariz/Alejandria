"""Capítulo 112: delitos, temor, acoso, discriminación y acceso a la justicia."""
from fractions import Fraction as F
from itertools import product
from math import exp
from comun import *  # noqa: F403

# --- concentración por azar: se recorren todos los repartos posibles ---
E = lambda c, r: c * (1 - (1 - F(1, c)) ** r)
for c, r in product(range(2, 6), range(1, 6)):
    assert F(sum(len(set(z)) for z in product(range(c), repeat=r)), c ** r) == E(c, r) <= min(c, r)
assert round(float(E(200, 100)), 1) == 78.8 and round(200 * (1 - exp(-.5)), 1) == 78.7 and round(.995 ** 100, 3) == .606
assert round(78.8 / 2, 1) == 39.4 and round(39.4 - 25, 1) == 14.4 and round(float(E(100, 50))) == 39 and round(14.8 - 1.2, 1) == 13.6
assert 5 / 200 == .025 and round(float(E(1500, 90)) / 15, 1) == 5.8
comprueba("concentracion-azar", E(50, 20), 18.3 - 2.7, 100 * F(99, 100) ** 200)

# --- revictimización ---
v = {0: 76, 1: 15, 2: 5, 3: 3, 5: 1}
V, H = sum(n for k, n in v.items() if k), sum(k * n for k, n in v.items())
assert sum(v.values()) == 100 and (V, H) == (24, 39) and F(9, V) == F(3, 8) and round(100 * 24 / 39, 1) == 61.5
assert round(100 * 9.3 / 23.9) == 39 and round(100 * .99 ** 39) == 68 and F(4 * 7, 2) == 9 + 5
comprueba("revictimizacion", F(100 * 70, 200), F(100 * (20 * 2 + 10 * 4), 60 + 40 + 40))

# --- series y tope ---
S = [12, 20, 50, 100, 365]; b = 100 + 30 * 2
T = lambda t: b + sum(min(x, t) for x in S)
assert (T(0), T(10), T(10 ** 6)) == (160, 210, 707) and 365 / 707 > .5 and 100 + 30 + 5 == 135 and round(210 / 160, 2) == 1.31
comprueba("delitos-serie", 80 + sum(min(x, 10) for x in (8, 15, 40, 200)), F(100 * 300, 500))

# --- alguna vez ---
L = lambda p, m: 100 * (1 - (1 - p) ** m)
assert round(L(.02, 30)) == 45 and round(L(.02, 30), 1) == 45.5 and round(L(.04, 25)) == 64
comprueba("alguna-vez", L(.05, 10), F(100 * 60, 240))

# --- temor y periodo ---
assert 90 + 260 + 300 + 150 + 200 == 1000 and 100 * 350 / 800 == 43.75
comprueba("temor-noche", F(100 * (40 + 135), 500), F(100 * (450 + 130), 1000))
assert round(1.8 * 52) == 94 and 5.5 * 12 == 66 and round(100 * (93.6 / 66 - 1)) == 42 and round(93.6 - 66) == 28 and round(166.6 / 10.1) == 16
comprueba("periodo-frecuencia", 4 * 12, 3.2 * 52 / 10)

# --- acoso: tres cortes salen de tres repartos de las seis conductas ---
R = {"año": [60, 48, 36, 26, 16, 9, 5], "mes": [128, 34, 18, 10, 6, 3, 1], "semana": [160, 22, 9, 5, 2, 1, 1]}
assert all(sum(x) == 200 for x in R.values())
assert [[sum(x[k:]) for k in (1, 2, 3)] for x in R.values()] == [[140, 92, 56], [72, 38, 20], [40, 18, 9]]
comprueba("acoso-escolar", F(100 * 40, 200), F(100 * 15, 72))

# --- discriminación y justicia ---
assert round(20.6 / 77.4, 3) == .266 and round(48.8 / 20.6, 1) == 2.4
comprueba("discriminacion-percibida", 60 * .3, F(45, 18))
assert 110 + 40 + 100 == 250 and round(100 * 110 / 210, 1) == 52.4 and 100 * 110 / 250 == 44
comprueba("acceso-justicia", F(100 * 120, 240), 80000 * F(1, 4) * F(2, 5))
