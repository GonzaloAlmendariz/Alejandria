"""Capítulo 107: planes de aceptación, detección, peso neto e inventarios."""
from itertools import product
from math import ceil, comb, floor, log, sqrt
from random import Random
from comun import *  # noqa: F403

bi = lambda n, x, p: 0 if x > n else comb(n, x) * p ** x * (1 - p) ** (n - x)
pa = lambda n, c, p: sum(bi(n, x, p) for x in range(c + 1))
u = lambda v: round(100 * v, 1)

# --- plan: la fórmula contra todas las muestras de cinco, y las dos comparaciones en muchos planes ---
p = F(1, 5)
for c in range(6):
    t = F(0)
    for s in product((0, 1), repeat=5):
        if sum(s) <= c:
            q = F(1)
            for x in s:
                q *= p if x else 1 - p
            t += q
    assert t == pa(5, c, p)
for n in range(1, 25):
    for c in range(4):
        v = [pa(n, c, F(k, 20)) for k in range(21)]
        assert all(a >= b for a, b in zip(v, v[1:]))
        assert all(pa(n + 1, c, F(k, 20)) <= v[k] <= pa(n, c + 1, F(k, 20)) for k in range(21))
az = Random(107)
for _ in range(500):
    w = [az.random() for _ in range(30)]; a, b = sorted((az.random(), az.random()))
    assert sum(x < a for x in w) <= sum(x < b for x in w)
assert [u(pa(30, 1, q)) for q in (.01, .02, .05, .1, .2)] == [96.4, 87.9, 55.4, 18.4, 1.1]
assert [u(bi(30, 0, .05)), u(bi(30, 1, .05)), u(bi(30, 0, .1)), u(bi(30, 1, .1))] == [21.5, 33.9, 4.2, 14.1]
assert [u(pa(50, 1, .05)), u(pa(30, 2, .05))] == [27.9, 81.2] and 30 * F(5, 100) == F(3, 2)
cerca(100 - u(pa(30, 1, .1)), 82, .5), cerca(pa(52, 3, .05), .739, .001)
comprueba("plan-aceptacion", 100 * pa(20, 0, .05), 100 * pa(20, 1, .05), 50 * F(4, 100))

# --- los dos riesgos ---
assert [(u(1 - pa(n, c, .01)), u(pa(n, c, .1))) for n, c in ((10, 0), (30, 0), (30, 1), (80, 2))] == [(9.6, 34.9), (26.0, 4.2), (3.6, 18.4), (4.7, 1.1)]
cerca(100 * (1 - .99 ** 50), 39.5, .05)
comprueba("riesgos-plan", 100 * (1 - pa(10, 0, .02)), 100 * pa(13, 0, .15))

# --- porcentaje fijo ---
ver = lambda q, n: 1 - (1 - q) ** n
assert [u(ver(.02, n)) for n in (5, 20, 100)] == [9.6, 33.2, 86.7]
cerca(100 * (1 - comb(900, 20) / comb(1000, 20)), 88.1, .1), cerca(100 * ver(.1, 1), 10, 1e-9), cerca(.95 ** 20, .36, .005)
n0 = 1.96 ** 2 * .25 / .07 ** 2
assert ceil(n0 / (1 + n0 / 300)) == 119 and ceil(n0 / (1 + n0 / 30000)) == 195 and 196 * sqrt(.25 / 20 * .9) > 20
comprueba("muestra-porcentaje", 100 * ver(.04, 5), ceil(log(.05) / log(.95)))

# --- segunda muestra: la fórmula contra una simulación ---
dob = lambda q: (bi(20, 0, q) + bi(20, 1, q) * bi(20, 0, q), 20 + 20 * bi(20, 1, q))
assert [(u(dob(q)[0]), round(dob(q)[1], 1)) for q in (.01, .05, .1)] == [(95.3, 23.3), (49.4, 27.5), (15.4, 25.4)]
assert [u(pa(33, 1, q)) for q in (.01, .05, .1)] == [95.7, 50.4, 14.4] and u(bi(20, 1, .05)) == 37.7
T = 20000; ac = re = 0
for _ in range(T):
    x = sum(az.random() < .05 for _ in range(20)); re += 20
    if x == 1:
        re += 20; x += sum(az.random() < .05 for _ in range(20)); ac += x == 1
    else:
        ac += x == 0
cerca(ac / T, dob(.05)[0], .015), cerca(re / T, dob(.05)[1], .3)
comprueba("doble-muestra", 40 + 60 * F(3, 10), 100 * bi(20, 1, .1))


# --- de uno en uno ---
def rectas(a1, a2, al=.05, be=.1):
    k = log(a2 * (1 - a1) / (a1 * (1 - a2)))
    return log((1 - al) / be) / k, log((1 - be) / al) / k, log((1 - a1) / (1 - a2)) / k


h1, h2, s = rectas(.02, .1)
cerca(h1, 1.33, .005), cerca(h2, 1.71, .005), cerca(s, .05, .0005), cerca(h1, 1.3285, .0001), cerca(h2, 1.7056, .0001), cerca(s, .05025, .00001)
assert [ceil((x + h1) / s) for x in range(4)] == [27, 47, 67, 87] and [floor((x - h2) / s) for x in (2, 3)] == [5, 25]
a, b, c = rectas(.01, .1); cerca(a, .939, .001), cerca(b, 1.205, .001), cerca(c, .04, .0005)
assert ceil(a / c) == 24
comprueba("muestra-secuencial", F(120, 4), ceil(F(5, 100) * 40 + F(171, 100)))

# --- peso neto ---
cerca(2.6275 * sqrt((1000 - 98) / (999 * 98)), .25, .005)
assert F(-12, 10) + F(1, 4) * 5 == F(5, 100) and F(-12, 10) + F(1, 4) * 3 < 0 and 500 - 15 == 485 and 500 - 30 == 470
comprueba("contenido-neto", 500 - F(1, 4) * 8, 4000 * F(25, 1000))

# --- detección ---
det = lambda q, e: log(.05) / log(1 - q * e)
assert [ceil(det(.05, e)) for e in (1, .8, .5)] == [59, 74, 119] and ceil(det(.01, .8)) == 373
cerca(det(.05, .8), 73.4, .05), cerca(det(.1, .7), 41.3, .05), cerca(det(.1, 1), 28.4, .05)
comprueba("muestra-deteccion", 100 * ver(.02, 50), ceil(det(.1, .7)))

# --- inventario ---
ex = lambda r, c: 100 * (1 - F(sum(abs(x - y) for x, y in zip(r, c)), sum(r)))
assert ex([100] * 4, [90, 112, 98, 100]) == 94 and -10 + 12 - 2 == 0
cerca(196 * sqrt(.85 * .15 / 200 * (1 - 200 / 3000)), 5, .25)
comprueba("exactitud-inventario", ex([50, 80, 120], [45, 88, 117]), 80 * 12 + 120 * 4 + 200)

# --- valor: la diferencia no se desvía, en todas las muestras de tres de un resto de siete ---
from itertools import combinations  # noqa: E402
L = [5, 900, 40, 120, 60, 300, 75]; Y = [5, 880, 40, 126, 50, 300, 75]
est = [sum(L) + F(7 * sum(Y[i] - L[i] for i in m), 3) for m in combinations(range(7), 3)]
sim = [F(7 * sum(Y[i] for i in m), 3) for m in combinations(range(7), 3)]
var = lambda v: sum((x - sum(Y)) ** 2 for x in v) / len(v)
assert sum(est) / len(est) == sum(sim) / len(sim) == sum(Y) and var(est) < var(sim) / 100
assert 400000 + 300000 - 12000 == 688000 and 2000 * 30 / 10 == 6000 and 2000 * 200 / 10 == 40000 and 196 * 60 == 11760
comprueba("valor-inventario", 80000 - 500 * 4, F(1000 * 20, 10))
