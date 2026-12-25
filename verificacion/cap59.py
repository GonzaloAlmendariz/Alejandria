"""Capítulo 59: red de contactos, nombres, multiplicidad, búsqueda, multiplicador, calle, mortalidad y campamento."""
from itertools import combinations
from math import comb
from comun import *  # noqa: F403

# Red de contactos: el pueblo de ocho y todas las redes de cinco personas.
red = {"A": "BEG", "B": "ACF", "C": "BDH", "D": "CEG", "E": "ADH", "F": "BGH", "G": "ADF", "H": "CEF"}
assert all(a in red[b] for a in red for b in red[a])
men = {a: sum(b in "GH" for b in red[a]) for a in red}
assert [men[a] for a in "ABCDEFGH"] == [1, 0, 1, 1, 1, 2, 0, 0] and sum(men.values()) == 6 == len(red["G"]) + len(red["H"])
assert sum(map(len, red.values())) == 24 and 8 * F(6, 24) == 2 and 8 * F(3, 24) / F(1, 2) == 2
m4 = "ACFH"
assert sum(men[a] for a in m4) == 4 and sum(len(red[a]) for a in m4) == 12
cerca(8 * F(4, 12), 2.7, .05)
pares = list(combinations(range(5), 2))
for bits in range(1, 2 ** len(pares)):
    E = [p for i, p in enumerate(pares) if bits >> i & 1]
    gr = [sum(i in p for p in E) for i in range(5)]
    for k in range(1, 5):
        y = [sum((min(i, j), max(i, j)) in E for j in range(k) if j != i) for i in range(5)]
        delta = F(sum(gr[:k]), k) / F(sum(gr), 5)
        assert sum(y) == sum(gr[:k]) and F(sum(y), sum(gr)) == delta * F(k, 5)
nsum = lambda N, y, d, t=1, q=1: N * F(y) / d / (t * q)
assert nsum(500000, 600, 300000) == 1000 and nsum(500000, 600, 300000, F(8, 10), F(2, 3)) == 1875

# Nombres.
con = lambda N, y, k: F(N * sum(y), sum(k))
cerca(con(10**6, [5], [12000]), 417, .5)
assert con(10**6, [6], [12000]) == 500

# Multiplicidad: el promedio sobre todas las muestras cuenta cada caso una vez.
casos = [(0,), (1, 2), (0, 2, 3, 4)]
for n in range(1, 6):
    ms = list(combinations(range(5), n))
    assert sum(F(5, n) * sum(F(1, len(k)) for i in s for k in casos if i in k) for s in ms) / len(ms) == len(casos)
mul = lambda w, s: w * sum(F(1, x) for x in s)
assert mul(500, (1, 2, 4)) == 875 and 500 * 3 == 1500

# Búsqueda con filtro: la raíz es la mejor intensidad cuando filtrar cuesta lo mismo que entrevistar.
hog = lambda n, p, r: n / (F(p) * F(r))
h = hog(400, F(8, 100), F(3, 4))
cerca(h, 6667, .5)
assert 6 * h == 40000 and 40 * 400 == 16000
cerca(40000 / 56000, .71, .005), cerca(sqrt(.20 / .02), 3.2, .05)
for p1, p2 in ((.20, .02), (.36, .04)):  # casi todo el costo es el filtro
    g = lambda k, W=.3: ((W ** 2 * p1) / (W * k) + ((1 - W) ** 2 * p2) / (1 - W)) * (W * k + 1 - W)
    mejor = min((g(i / 100), i / 100) for i in range(10, 2000))[1]
    cerca(mejor, sqrt(p1 / p2), .011)

# Multiplicador, con el error relativo de un cociente.
rel = lambda M, P, n, deff=2: sqrt(deff * (1 - P) / (n * P) + 1 / M)
assert 450 / F(1, 4) == 1800
cerca(rel(450, .25, 300), .149, .0005), cerca(1800 * rel(450, .25, 300), 270, 3)
cerca(1800 * (1 - 1.96 * rel(450, .25, 300)), 1270, 5), cerca(1800 * (1 + 1.96 * rel(450, .25, 300)), 2330, 5), cerca(rel(450, .5, 300), .09, .005)

# Calle: con sorteo sin reemplazo de los contados, la versión corregida acierta en promedio.
assert F(210 * 40, 28) == 300 and F(28, 40) == F(7, 10)
cerca(F(210 * 41, 29), 297, .5)
for R, H, k in ((4, 6, 7), (5, 7, 9), (3, 8, 8)):  # k contados en total, k >= H
    T = comb(R + H, k)
    media = sum(F(comb(R, r) * comb(H, k - r), T) * F((k - r) * (R + 1), r + 1) for r in range(0, R + 1) if 0 <= k - r <= H)
    assert media == H

# Mortalidad y campamento.
tbm = lambda m, p, t: F(m * 10000) / (F(p) * t)
assert tbm(18, 2500, 90) == F(8, 10)
ee = sqrt(1.5 * 18) / 225000 * 10000
cerca(ee, .23, .005), cerca(.8 - 1.96 * ee, .35, .005), cerca(.8 + 1.96 * ee, 1.25, .005)
camp = lambda n, t, q, f: n / (t * F(q) * (1 - F(f)))
cerca(camp(380, 5, F(15, 100), F(8, 100)), 550.7, .05), cerca(800 / 551, 1.45, .005)
assert 9000 / 1800 == 5 and 1800 // 300 == 6 and 4000 / 5 == 800

comprueba("red-contactos", nsum(200000, 250, 500 * 250), 900 / (F(3, 4) * F(4, 5)))
comprueba("conocidos-nombres", con(600000, (1, 0, 3), (2000, 3000, 5000)))
comprueba("multiplicidad", mul(200, (2, 2, 5)))
comprueba("busqueda-grupo", hog(300, F(5, 100), F(6, 10)), 3)
comprueba("multiplicador", 600 / F(15, 100), 900 / F(3, 2) / F(3, 10))
comprueba("conteo-calle", F(160 * 30, 24))
comprueba("mortalidad-encuesta", tbm(12, 1500, 60), tbm(21, F(2000 + 2200, 2), 100))
comprueba("campamento", camp(300, 6, F(2, 10), F(1, 10)))
print("Capítulo 59: red de contactos, nombres, multiplicidad, búsqueda, multiplicador, calle, mortalidad y campamento, sin diferencias.")
