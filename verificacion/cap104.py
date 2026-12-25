"""Capítulo 104: presión, hemoglobina y altura, peso declarado, WHO-5, IPAQ, alcohol, EQ-5D y avisos."""
from math import sqrt
from random import Random
from statistics import NormalDist
from comun import *  # noqa: F403

Z = NormalDist().cdf
# --- presión: la varianza y el porcentaje, también por simulación ---
sd = lambda k: sqrt(144 + 81 / k)
pasa = lambda s: 100 * (1 - Z(20 / s))
assert [round(sd(k), 1) for k in (1, 2, 3)] == [15.0, 13.6, 13.1]
assert [round(pasa(s), 1) for s in (sd(1), sd(2), sd(3), 12)] == [9.1, 7.0, 6.3, 4.8]
assert all(pasa(sd(k)) > pasa(sd(k + 1)) > pasa(12) for k in range(1, 60))
az = Random(104)
for k in (1, 3):
    m = [az.gauss(120, 12) + sum(az.gauss(0, 9) for _ in range(k)) / k for _ in range(120000)]
    cerca(sum(m) / len(m), 120, .15), cerca(100 * sum(x > 140 for x in m) / len(m), pasa(sd(k)), .35)
assert (138 + 126 + 129) / 3 == 131 and 81 / 5 > 14.4 > 81 / 6
cerca(20 / 15, 1.33, .005), cerca(20 / sd(3), 1.53, .005), cerca(20 / 12, 1.67, .005), cerca(100 * (1 - 29.5 / 33.8), 13, .5)
comprueba("presion-tomas", sqrt(100 + 64 / 4), 100 * (1 - Z(1.5)), 6)

# --- hemoglobina: la fórmula de la ficha es la publicada, en kilómetros ---
nuevo = lambda h: .564 * h + .03 * h * h
publicada = lambda m: (.0056384 * m + .0000003 * m * m) / 10
antes = lambda h: -.032 * 3.3 * h + .022 * (3.3 * h) ** 2
assert all(abs(nuevo(m / 1000) - publicada(m)) < .005 for m in range(500, 5000, 50))
assert [round(antes(h), 1) for h in (2, 4)] == [.7, 3.4] and [round(nuevo(h), 1) for h in (2, 4)] == [1.2, 2.7]
cerca(nuevo(4), 2.74, .005), cerca(13.5 - nuevo(4), 10.8, .05), cerca(13.5 - antes(4), 10.1, .05)
assert 13.5 - nuevo(4) > 10.5 and 13.5 - antes(4) < 11
cerca(58.8 - 41.1, 17.7, .01), cerca(12 - nuevo(3.8), 9.4, .05)
comprueba("anemia-altitud", nuevo(3), 11.4 - 1.25)

# --- índice de masa corporal ---
imc = lambda p, t: p / t ** 2
cerca(imc(84, 1.65), 30.9, .05), cerca(imc(82, 1.67), 29.4, .05)
comprueba("peso-declarado", imc(70, 1.6), F(100 * 135, 500))

# --- WHO-5 ---
assert 4 * (3 + 2 + 3 + 2 + 3) == 52 and [s for s in range(26) if 4 * s <= 50][-1] == 12
comprueba("bienestar-cinco", 4 * (4 + 3 + 2 + 4 + 2), F(100 * 50, 200))

# --- actividad física ---
met = lambda c, m, v: 3.3 * c + 4 * m + 8 * v
cerca(met(150, 80, 20), 975, 1e-6), cerca(100 * 160 / 975, 16, .5), cerca(100 * 20 / 250, 8, .01)
comprueba("actividad-fisica", met(140, 0, 60), met(180 * 6, 0, 0))

# --- alcohol ---
g = lambda ml, grado: ml * grado / 100 * .79
assert 6 * 620 / 4 == 930
cerca(g(930, 5), 36.7, .05)
comprueba("consumo-alcohol", g(330, 5), 100 * 2.1 / 6)

# --- EQ-5D ---
T = [[0, 5, 8, 20, 30], [0, 4, 6, 15, 25], [0, 4, 6, 15, 22], [0, 5, 9, 25, 35], [0, 4, 8, 22, 30]]
v = lambda p: F(100 - sum(T[i][int(x) - 1] for i, x in enumerate(p)), 100)
assert (v("21232"), v("55555"), v("11111"), 5 ** 5) == (F(78, 100), F(-42, 100), 1, 3125)
comprueba("salud-eq5d", v("11323"), 3 ** 5)

# --- avisos ---
assert F(1200 * 4, 100) == 48 and F(48, 20) == F(12, 5)
comprueba("aviso-riesgo", F(900 * 5, 100 * 15), F(4 * 50, 60))
