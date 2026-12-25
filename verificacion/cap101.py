"""Capítulo 101: exceso de muertes, ENAPRES, EPEN, SISFOH, censo educativo, evaluación escolar, Barómetro, municipalidades y población de un distrito."""
from itertools import product
from math import exp, log, sqrt
from statistics import NormalDist
from comun import *  # noqa: F403

fi = NormalDist().cdf

# --- exceso de muertes: se recorren todos los años posibles con un azar de -s, 0 o +s ---
def exceso(k, g, s):
    """Promedio y varianza del exceso cuando cada año se desvía -s, 0 o +s con la misma probabilidad."""
    v = []
    for e in product((-s, 0, s), repeat=k + 1):
        d = [1000 + g * (j + 1) + e[j] for j in range(k + 1)]
        v.append(d[k] - F(sum(d[:k]), k))
    m = sum(v) / F(len(v))
    return m, sum((a - m) ** 2 for a in v) / F(len(v))


for k, g, s in product((1, 2, 3, 5), (0, 4, 20), (3, 6)):
    m, var = exceso(k, g, s)
    assert m == F(g * (k + 1), 2) and var == F(2 * s * s, 3) * (1 + F(1, k))
base = [5000, 5200, 5400]
assert 9600 - F(sum(base), 3) == 4400 and 5400 + 200 == 5600 and 9600 - 5600 == 4000 and 200 * F(4, 2) == 400
cerca(100 ** 2 * 4 / 3, 13333, 1)
cerca(sqrt(100 ** 2 * 4 / 3), 115, 0.6)
assert 100955 / 183237 > 0.55 and 0.5 < 100955 / 183237 < 0.56
comprueba("exceso-muertes", 1300 - F(800 + 820 + 840, 3), 60 * sqrt(1 + 1 / 4), 50 * F(6, 2))

# --- ENAPRES ---
assert 28624 + 15376 == 44000 and 28624 / 8 == 3578 and 15376 / 16 == 961 and 3578 + 961 == 4539
cerca(100 * 15376 / 44000, 35, 0.1)
cerca(.8 * 90 + .2 * 60, 84, 1e-9), cerca(.65 * 90 + .35 * 60, 79.5, 1e-9)
comprueba("enapres", .8 * 70 + .2 * 30, F(320, 16))

# --- EPEN ---
cerca(sqrt(36594 / 134368), 0.52, 0.005)
comprueba("epen", 2 * sqrt(9000 / 36000), F(4800, 3))

# --- SISFOH ---
assert 12 + 10 + 9 == 31 < 40 < 12 + 10 + 15 + 9 == 46
comprueba("sisfoh", 12 + 10 + 9, 2021 + 6)

# --- censo educativo ---
assert 2000 - 200 + 300 == 2100 and F(2100, 2000) == F(105, 100)
lista = [i for i in range(30) for _ in range(3)] + list(range(30, 60))
assert len(lista) == 120
comprueba("censo-educativo", len(set(lista)), F(4800, 300))

# --- evaluación escolar ---
cerca(100 * (1 - fi(.84)), 20, 0.1), cerca(100 * (1 - fi(.74)), 23, 0.1)
assert round(.17 * 18) == 3 and round(.33 * 18) == 6
comprueba("evaluacion-escolar", 100 * (1 - fi((600 - 520) / 80)), 100 * F(1300, 2000))

# --- Barómetro ---
cerca(1.96 * sqrt(.25 / 1535), .025, .0001)
cerca((200 * 60 + 10 * 40) / 210, 59, .06), cerca(2.5 * sqrt(1.5), 3.1, .05)
comprueba("barometro-americas", 1.96 * 50 * sqrt(2 / 1500), F(50 * 30 + 10 * 60, 60))

# --- municipalidades ---
assert 196 + 1678 + 2859 == 4733 and 196 + 1678 == 1874 and 1874 - 1780 == 94 and 1200 + 94 == 1294
cerca(100 * 1294 / 1874, 69, .06)
comprueba("registro-municipal", 100 * F(40 + 30, 100), 100 * 1200 / 1874)

# --- población de un distrito ---
lo = lambda q: log(q / (1 - q))
q20 = lo(.14) + 3 * (lo(.14) - lo(.10)) / 10
q20 = exp(q20) / (1 + exp(q20))
cerca(q20, .154, .0005), cerca(.154 * 200000, 30800, 1e-6)
comprueba("poblacion-distrito", F(12, 100) / F(108, 100) * 90000, 100 * F(950, 1250))
