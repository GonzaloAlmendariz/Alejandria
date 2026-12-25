"""Capítulo 108: árboles por ángulo, parcelas, carbono, especies, esfuerzo, remoción y cámaras."""
from itertools import combinations
from math import ceil, comb, exp, log, pi, sqrt
from random import Random
from comun import *  # noqa: F403

az = Random(108)
u = lambda v, d=1: round(v, d)

# --- ángulo: el valor de un árbol, el promedio exacto y una simulación con puntos sorteados ---
k, FA = 25, 4
assert F(10000, 4 * k * k) == FA
g = lambda d: pi * d * d / 4
for d in (.1, .2, .4, .8, 1.3):
    cerca(g(d) / (pi * (k * d) ** 2) * 10000, FA, 1e-9), cerca(FA / g(d), 10000 / (pi * (k * d) ** 2), 1e-9)
L = 200.0; A = L * L                       # los árboles están a más de 25·d del borde
arb = [(d, az.uniform(k * d, L - k * d), az.uniform(k * d, L - k * d)) for d in [az.uniform(.1, .7) for _ in range(300)]]
G = sum(g(d) for d, _, _ in arb) * 10000 / A; D = len(arb) * 10000 / A
T = 20000; sg = sd = 0
for _ in range(T):
    x, y = az.uniform(0, L), az.uniform(0, L)
    m = [d for d, a, b in arb if (a - x) ** 2 + (b - y) ** 2 < (k * d) ** 2]
    sg += FA * len(m); sd += sum(FA / g(d) for d in m)
cerca(sg / T / G, 1, .03), cerca(sd / T / D, 1, .05)
assert [u(pi * 100), u(pi * 25), u(g(.4), 4), u(g(.2), 4), k * .4, k * .2] == [314.2, 78.5, .1257, .0314, 10, 5]
r = [FA / g(d) for d in (.2, .25, .3, .4, .5)]
assert [u(v) for v in r] == [127.3, 81.5, 56.6, 31.8, 20.4] and u(sum(r), 0) == 318
assert FA * F(7 + 5 + 9, 3) == 28; cerca(4 * 2 / sqrt(3), 4.6, .05)
seno = 2 / sqrt(4 + 4 * 50 ** 2)           # una pieza de 2 cm a 50 cm del ojo
cerca(10000 * seno ** 2, 4, .01), cerca((50 / 20) ** 2, 6, .3)
comprueba("arboles-angulo", 4 * F(24, 4), 25 * F(36, 100), 4 / F(8, 100))

# --- parcelas ---
assert [u(cv / sqrt(q)) for cv, q in ((25, 4), (45, 25), (80, 100))] == [12.5, 9.0, 8.0]
assert [q * a * a for a, q in ((50, 4), (20, 25), (10, 100))] == [10000] * 3 and [4 * a * q for a, q in ((50, 4), (20, 25), (10, 100))] == [800, 2000, 4000]
assert (F(2 * 45, 15)) ** 2 == 36 and 2 * (10 + 40) == 100 and 4 * 20 == 80 and 10 * 40 == 400; cerca(6.06 / 24.61, .25, .01)
comprueba("forma-parcela", 60 / sqrt(36), F(2 * 30, 15) ** 2)

# --- carbono ---
peso = lambda r, d, h: .0673 * (r * d * d * h) ** .976
b = [peso(.6, d, h) for d, h in ((20, 15), (40, 25), (80, 35))]
assert [round(x) for x in b] == [199, 1268, 6813] and round(b[2] / b[0]) == 34
assert [round(b[1] * .47), round(b[1] * .47 * 44 / 12)] == [596, 2185]; cerca(45 / .25 * .47, 84.6), cerca(330 / 90, 44 / 12, .01)
comprueba("carbono-bosque", 200 * .47, F(60 * 44, 12))

# --- especies: la fórmula contra todas las muestras de un caso chico y contra el sorteo ---
esp = lambda v, m: sum(1 - F(comb(sum(v) - x, m), comb(sum(v), m)) for x in v)
v = [4, 3, 1]; et = [i for i, x in enumerate(v) for _ in range(x)]
for m in range(1, 9):
    c = list(combinations(et, m)); assert F(sum(len(set(s)) for s in c), len(c)) == esp(v, m)
a = [40, 20, 15, 10, 6, 4, 2, 1, 1, 1]; assert sum(a) == 100
assert [u(100 * float(1 - F(comb(100 - x, 25), comb(100, 25)))) for x in (10, 6, 4, 2, 1)] == [95.2, 83.1, 69.0, 43.9, 25.0]
assert u(float(esp(a, 25))) == 6.7 and 40 / 5000 == .008; cerca(25 / 300, .083, .001)
comprueba("especies-comparables", 1 + .9 + .6 + .3, 100 * (1 - .95 ** 30))

# --- diversidad ---
H = lambda p: -sum(x * log(x) for x in p)
S = lambda p: 1 / sum(x * x for x in p)
cerca(sum(x * x for x in (.6, .2, .1, .05, .05)), .415), cerca(H((.6, .2, .1, .05, .05)), 1.16, .005)
assert [(u(exp(H(p))), u(S(p))) for p in ((.2,) * 5, (.6, .2, .1, .05, .05), (.8, .05, .05, .05, .05))] == [(5, 5), (3.2, 2.4), (2.2, 1.5)]
assert [u(log(8), 2), u(log(16), 2), round(exp(4.1)), round(exp(4.5)), u(exp(3)), u(exp(2.7))] == [2.08, 2.77, 60, 90, 20.1, 14.9]
p = (.6, .2, .1, .05, .05); cerca(2 ** (H(p) / log(2)), exp(H(p)))
comprueba("diversidad-efectiva", S((.5, .3, .2)), exp(2))

# --- esfuerzo ---
assert u(300 / 18) == 16.7 and u((20 + 40 + 10) / 3) == 23.3 and round(100 * sqrt(.5)) == 71
assert F(80, 400) == F(20, 100) and F(120, 800) == F(15, 100)
comprueba("captura-esfuerzo", 240 / 30, 100 * sqrt(.25))

# --- remoción: el error contra una simulación ---
N = lambda a, b: a * a / (a - b)
ee = lambda a, b: a * b * sqrt(a + b) / (a - b) ** 2
assert N(60, 24) == 100 and u(ee(60, 24)) == 10.2 and round(N(60, 16)) == 82 and round(N(80, 32)) == 133 and round(N(80, 32) - 112) == 21
z = []
for _ in range(4000):                      # mil peces, para que la aproximación valga
    c = sum(az.random() < .6 for _ in range(1000)); d = sum(az.random() < .6 for _ in range(1000 - c)); z.append(N(c, d))
mz = sum(z) / len(z); cerca(sqrt(sum((x - mz) ** 2 for x in z) / len(z)) / ee(600, 240), 1, .06), cerca(mz, 1000, 4)
comprueba("remocion", N(40, 8), 100 * F(80 - 32, 80))

# --- cámaras ---
assert 11 * 30 + 10 == 340 and 100 * F(17, 340) == 5 and [round(100 * (1 - .96 ** d)) for d in (25, 50, 100)] == [64, 87, 98]
comprueba("camaras-trampa", 100 * F(28, 18 * 30 + 20), 100 * (1 - .96 ** 25))

# --- importancia ---
t = {"cetico": (50, 4, 10), "tornillo": (10, 12, 4), "cumala": (40, 4, 6)}
s = [sum(x[i] for x in t.values()) for i in range(3)]
assert s == [100, 20, 20] and [sum(F(100 * x[i], s[i]) for i in range(3)) for x in t.values()] == [120, 90, 90]
comprueba("importancia-especie", F(3000, 200) + F(600, 24) + F(500, 25), F(800, 40))
