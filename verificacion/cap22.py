"""Capítulo 22: marcos, segmentos, persona por hogar, dos fases, dos listas, rondas, lugares, lotes y captura."""
import math
import random
from itertools import product

from comun import *  # noqa: F403

random.seed(22)
bern = lambda p, q, n, k=1.0: sqrt(k * (p * (1 - p) / n + q * (1 - q) / n))

# Marco: lo que dice la lista menos lo real.
for _ in range(40):
    dentro, fuera = [[F(random.randint(0, 9)) for _ in range(random.randint(1, 6))] for _ in range(2)]
    w = F(len(fuera), len(dentro) + len(fuera))
    assert media(dentro) - media(dentro + fuera) == w * (media(dentro) - media(fuera))
cerca(.15 * (60 - 20), 6), cerca(.85 * 60 + .15 * 20, 54), cerca(196 * sqrt(.24 / 400), 4.8, .01), cerca(196 * sqrt(.24 / 4000), 1.5, .02), cerca(.9 * 40 + .1 * 70, 43)

# Segmentos.
p = F(50 * 300, 60000) * F(1, 3) * F(12, 120)
assert 1 / p == 120
cerca(p, .00833, .00001)

# Una persona por hogar: enumera los hogares y la persona que sale.
hogares = [[F(0)], [F(0)], [F(1), F(0)], [F(1), F(1), F(1), F(0)]]
M = [F(len(h)) for h in hogares]
Yi = [media(h) for h in hogares]
Y = media([y for h in hogares for y in h])
cov = media([a * b for a, b in zip(M, Yi)]) - media(M) * media(Yi)
assert Y == F(1, 2) and media(Yi) == F(5, 16) and cov == F(3, 8) and media(Yi) - Y == -cov / media(M) == F(-3, 16)
sin = con = F(0)
for a, b in combinations(range(4), 2):
    for x, y in product(hogares[a], hogares[b]):
        pr = F(1, 6) / (M[a] * M[b])
        sin += pr * (x + y) / 2
        con += pr * 2 * (M[a] * x + M[b] * y)
assert sin == F(5, 16) and con == 4  # total de personas que usan la posta, sin sesgo
m2 = media([m * m for m in M])
assert m2 == F(11, 2) and m2 / media(M) ** 2 == F(11, 8)
cerca(sqrt(F(3, 8)), .61, .003)
T = [(1, 200, 20), (2, 500, 40), (3, 300, 50), (4, 200, 60)]
cerca(sum(n * u for _, n, u in T) / 1200, 42.5), cerca(sum(a * n * u for a, n, u in T) / 2900, 47.2, .05)
assert sum(a * n for a, n, _ in T) == 2900 and [a * n for a, n, _ in T] == [200, 1000, 900, 800]
kish = 1200 * sum(a * a * n for a, n, _ in T) / 2900 ** 2
cerca(kish, 1.16, .005), cerca(sqrt(kish), 1.08, .005)

# Dos fases: enumera las cuatro casas y comprueba la varianza en una población de ocho.
r = [F(a + b, 2) for a in (2, 4) for b in (6, 8)]
assert sorted(r) == [4, 5, 5, 6] and media([(x - 5) ** 2 for x in r]) == F(1, 2) == F(1, 4) * (F(1, 2) * 2 * 1 + F(1, 2) * 2 * 1)
P1, P2 = [F(x) for x in (1, 3, 4, 8)], [F(x) for x in (2, 9, 11, 12)]
P, n1, f = P1 + P2, 6, (F(1, 2), F(1, 3))
pr, dentro = [], []
for s in combinations(range(8), n1):
    g = [[P[i] for i in s if i < 4], [P[i] for i in s if i >= 4]]
    pr.append(media([P[i] for i in s]))
    dentro.append(sum(F(len(x), n1) ** 2 * S2(x) * (1 / (q * len(x)) - F(1, len(x))) for x, q in zip(g, f)))
assert media(pr) == media(P) and media([(x - media(P)) ** 2 for x in pr]) == S2(P) * (F(1, n1) - F(1, 8))
assert media(dentro) == sum(F(1, 2) * S2(x) * (1 / q - 1) for x, q in zip((P1, P2), f)) / n1
W, mm, SS, ff = (.2, .8), (80, 20), (900, 100), (.5, .1)
mt = sum(a * b for a, b in zip(W, mm))
S2t = sum(a * b for a, b in zip(W, SS)) + sum(a * (b - mt) ** 2 for a, b in zip(W, mm))
cerca(S2t, 836)
V2 = lambda fr, n: S2t / n + sum(a * b * (1 / c - 1) for a, b, c in zip(W, SS, fr)) / n
cerca(V2(ff, 2000), .868), cerca(sqrt(.868), .93, .002), cerca(2000 * 4 + 360 * 60, 29600), cerca(29600 / 60, 493, .5), cerca(sqrt(836 / 493), 1.30, .003), cerca(493 * .2, 99, .5)
A = S2t - sum(a * b for a, b in zip(W, SS))
opt = [sqrt(b) * sqrt(4 / 60 / A) for b in SS]
cerca(opt[0], .32, .005), cerca(opt[1], .11, .005)
vc = lambda fr: V2(fr, 1) * (4 + 60 * sum(a * b for a, b in zip(W, fr)))
assert all(vc(opt) <= vc((opt[0] * a, opt[1] * b)) for a in (.8, .95, 1, 1.05, 1.2) for b in (.8, .95, 1, 1.05, 1.2))
cerca(sqrt(2) * sqrt(.05 / (20 / 3 - 2)), .146, .001), cerca(20 / 3 - 2, 4.67, .004)

# Dos listas: los nueve pares de casas.
y = dict(zip((1, 2, 3, 4), (2, 4, 6, 8)))
for th in (F(0), F(1, 2), F(3, 4), F(1)):
    w = lambda casa, t: 3 * y[casa] * (t if casa in (2, 3) else 1)
    assert media([w(a, th) + w(b, 1 - th) for a in (1, 2, 3) for b in (2, 3, 4)]) == 20
assert 3 * 2 + 3 * 8 == 30 and F(3, 2) * 4 + F(3, 2) * 6 == 15 and (2 + 4 + 6) + (4 + 6 + 8) == 20 + 10
v = lambda t, a, b: t ** 2 * a + (1 - t) ** 2 * b
assert v(F(3, 4), 2, 6) == F(3, 2) and v(F(1, 2), 2, 6) == 2 and all(v(F(3, 4), 2, 6) <= v(F(i, 20), 2, 6) for i in range(21))
tot = lambda t: 720 + 300 + t * 600 + (1 - t) * 480
assert [tot(t) for t in (0, .5, 1)] == [1500, 1560, 1620] and 720 + 600 + 480 + 300 == 2100
cerca(1560 / (3600 + 3000 + .5 * (2400 + 2000)) * 100, 17.7, .03)

# Dos rondas.
a, b = [F(x) for x in (2, 4, 6, 8)], [F(x) for x in (3, 4, 8, 9)]
dif = [x - z for x, z in zip(b, a)]
assert dif == [1, 0, 2, 1] and S2(dif) == S2(a) + S2(b) - 2 * Sxy(a, b) == F(2, 3) and media(b) == 6
cerca(S2(a), 6.67, .004), cerca(S2(b), 8.67, .004), cerca(Sxy(a, b), 7.33, .004), cerca(Sxy(a, b) / sqrt(S2(a) * S2(b)), .96, .006)
cerca((S2(a) + S2(b)) / 10, 1.53, .004), cerca((S2(a) + S2(b) - Sxy(a, b)) / 10, .80, .0001), cerca((S2(a) + S2(b) - 2 * Sxy(a, b)) / 10, .07, .004)
# Con reemplazo y dos personas por ronda, una de ellas repetida: P = 1/2.
pob = list(zip(a, b))
d = [F(z2 + z3, 2) - F(x1 + x2, 2) for (x1, _), (x2, z2), (_, z3) in product(pob, repeat=3)]
s = lambda t: S2(t) * F(3, 4)
sab = Sxy(a, b) * F(3, 4)
assert media(d) == 1 and media([(x - 1) ** 2 for x in d]) == (s(a) + s(b) - sab) / 2
pro = [(F(z2 + z3, 2) + F(x1 + x2, 2)) / 2 for (x1, _), (x2, z2), (_, z3) in product(pob, repeat=3)]
assert media([(x - media(pro)) ** 2 for x in pro]) == (s(a) + s(b) + sab) / 8
ee = 100 * bern(.42, .38, 1200, 1.5)
cerca(ee, 2.4, .06), cerca(1.96 * ee, 4.8, .01), cerca(1.96 * ee * sqrt(1 - .75 * .6), 3.6, .05), cerca(3 * sqrt(2), 4.2, .05)

# Lugares.
cerca((25 * 80 + 100 * 50) / 125, 56), cerca((80 + 50) / 200, .65)

# Lotes.
pasa = lambda n, d, p: sum(comb(n, x) * p ** x * (1 - p) ** (n - x) for x in range(d, n + 1))
for q, t in ((.8, .93), (.7, .67), (.65, .48), (.6, .31), (.5, .08)):
    cerca(pasa(19, 13, q), t, .005)
def raiz(f, lo, hi):
    for _ in range(60):
        me = (lo + hi) / 2
        lo, hi = (me, hi) if f(me) < 0 else (lo, me)
    return lo
cerca(raiz(lambda q: pasa(19, 14, q) - .025, .1, .9), .49, .003), cerca(raiz(lambda q: .025 - (1 - pasa(19, 15, q)), .1, .99), .91, .003)
cerca(14 / 19, .74, .004), cerca(13 / 19, .68, .005)

# Captura y recaptura: Chapman acierta siempre que n1 + n2 >= N.
for N in range(2, 9):
    for n1 in range(1, N + 1):
        for n2 in range(1, N + 1):
            pm = {m: F(comb(n1, m) * comb(N - n1, n2 - m), comb(N, n2)) for m in range(max(0, n1 + n2 - N), min(n1, n2) + 1)}
            assert sum(m * q for m, q in pm.items()) == F(n1 * n2, N)
            if n1 + n2 >= N:
                assert sum(q * (F((n1 + 1) * (n2 + 1), m + 1) - 1) for m, q in pm.items()) == N
assert [F(9, m + 1) - 1 for m in (0, 1, 2)] == [8, F(7, 2), 2] and F(1, 18) + F(1, 3) + F(1, 6) == F(5, 9)
cerca(241 * 201 / 81 - 1, 597, .1)
var = 241 * 201 * 160 * 120 / (81 ** 2 * 82)
cerca(var, 1729, .5), cerca(sqrt(var), 42, .5), cerca(597.04 - 1.96 * sqrt(var), 516, .6), cerca(597.04 + 1.96 * sqrt(var), 679, .6)
assert 240 * 200 / 80 == 600 and 300 / .25 == 1200 and 240 + 200 - 80 == 360
cerca(1 / .9, 1.11, .002)

# Estimador de regresión: las cuatro casas, muestra por muestra.
gy, gx = [F(v) for v in (2, 4, 6, 8)], [F(v) for v in (1, 2, 2, 3)]
Bp = Sxy(gx, gy) / S2(gx)
assert Bp == 3 and Sxy(gx, gy) == 2 and S2(gx) == F(2, 3) and S2(gy) == F(20, 3) and Sxy(gx, gy) ** 2 / (S2(gx) * S2(gy)) == F(9, 10)
assert [y - 5 - Bp * (x - 2) for x, y in zip(gx, gy)] == [0, -1, 1, 0] and [y - Bp * (x - 2) for x, y in zip(gx, gy)] == [5, 4, 6, 5]
for k in (2, 3):
    for b in (F(0), F(1), F(3), F(-2), F(7, 2)):
        r = [media([gy[i] for i in s]) + b * (2 - media([gx[i] for i in s])) for s in muestras(4, k)]
        assert E(r) == 5 and E((v - 5) ** 2 for v in r) == (1 - F(k, 4)) * (S2(gy) - 2 * b * 2 + b * b * F(2, 3)) / k
assert (1 - F(2, 4)) * F(2, 3) / 2 == F(1, 6) and (1 - F(2, 4)) * F(20, 3) / 2 == F(5, 3)
cerca(48 + .15 * 10, 49.5), cerca(1.2 * sqrt(1 - .64), .72), cerca(100 / .36, 278, .3), cerca(1 - sqrt(1 - .09), .05, .005)

comprueba("marco", .1 * (40 - 70), 1000 / 100 / 2)
comprueba("segmentos", 1 / (F(40 * 400, 80000) * F(1, 4) * F(10, 80)))
comprueba("persona-hogar", 500 * 3, F(30 + 40 + 50, 8))
comprueba("dos-fases", .3 * 50 + .7 * 20, sqrt(500 / 1000 + (60 * 1 + 70 * 9) / 1000))
comprueba("marco-doble", 400 + 250 + 330, .6 * 40)
comprueba("rondas", sqrt(4 + 6.25), 1000 * (1 - .5 * .8))
comprueba("puntos", F(15 * 75 + 60 * 35, 75))
comprueba("lotes", 100 * pasa(5, 4, .8))
comprueba("estimador-regresion", 60 + 1.5 * (40 - 42), sqrt(.64), 300 / .75)
comprueba("captura", 150 * 120 / 30, 20 * 15 / 5 - 1)
print("Capítulo 22: listas, segmentos, dos fases, rondas, lotes y captura, sin diferencias.")
