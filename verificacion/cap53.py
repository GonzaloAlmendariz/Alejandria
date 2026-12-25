"""Capítulo 53: cortes de estratos, estratos solos, mediana con pesos, grupos, bloques, números permanentes y modelo."""
from comun import *  # noqa: F403
from itertools import accumulate, combinations

d2 = lambda a: sum((F(x) - media(a)) ** 2 for x in a)

# Cortes: las cuatro casas y lo que cambia al mover una unidad, en muchas listas.
assert [d2(C[:i]) + d2(C[i:]) for C in [(2, 4, 6, 8)] for i in (1, 2, 3)] == [8, 4, 8] and d2((4, 6, 8)) == 8
for a in combinations(range(1, 13), 5):
    for i in range(2, 5):
        g1, g2 = a[:i], a[i:]
        y, m1, m2 = a[i - 1], media(g1), media(g2)
        cambio = F(len(g2), len(g2) + 1) * (y - m2) ** 2 - F(i, i - 1) * (y - m1) ** 2
        assert d2(g1[:-1]) + d2(g2 + (y,)) - d2(g1) - d2(g2) == cambio
    mejor = min(range(1, 5), key=lambda i: d2(a[:i]) + d2(a[i:]))
    k = (media(a[:mejor]) + media(a[mejor:])) / 2
    assert a[mejor - 1] < k < a[mejor]
assert F(d2((2, 4, 6, 8)), 4) == 5 and F(4, 4) == 1
for L in (2, 4, 5):  # valores parejos: la varianza baja con el cuadrado del número de estratos
    N = 400
    cerca(d2(range(N // L)) / (N // L) / (d2(range(N)) / N), 1 / L ** 2, .001)
T = (1, 1, 2, 2, 3, 3, 4, 8, 16, 40)
quedan = [d2(T[:i]) + d2(T[i:]) for i in range(1, 10)]
assert d2(T) == 1324 and min(quedan) == quedan[8]
for i, v, p in ((5, 939.6, 71), (8, 324, 24), (9, 186.2, 14)):
    cerca(quedan[i - 1], v, .05), cerca(100 * quedan[i - 1] / 1324, p, .5)
cerca((F(40, 9) + 40) / 2, 22.2, .03)
ac = list(accumulate(sqrt(f) for f in (400, 225, 100, 64, 36, 25)))
assert ac == [20, 35, 45, 53, 59, 64]
cerca(64 / 3, 21.3, .05), cerca(128 / 3, 42.7, .05)
corte = lambda a, q: min(range(len(a)), key=lambda i: abs(a[i] - q * a[-1])) + 1
assert (corte(ac, 1 / 3), corte(ac, 2 / 3)) == (1, 3)

# Un solo conglomerado.
V = lambda z: F(len(z), len(z) - 1) * d2(z)
assert (V((40, 60)), V((70, 30)), V((70, 30, 90)), 40 + 60 + 70 + 30 + 90) == (400, 1600, 2800, 290)
for v, r in ((2000, 44.7), (3000, 54.8), (3200, 56.6), (2000 + 90 ** 2, 100.5)):
    cerca(sqrt(v), r, .05)

# Mediana con pesos.
def mediana(y, w):
    return next(v for v, s in zip(y, accumulate(w)) if 2 * s >= sum(w))
W = (100, 300, 200, 100, 50)
assert mediana((800, 1200, 1500, 2500, 6000), W) == 1200
assert [round(100 * s / 750) for s in accumulate(W)] == [13, 53, 80, 93, 100]

# Dos grupos.
cerca(sqrt(9 + 16 - 12), 3.6, .01), cerca(8 - 1.96 * sqrt(13), .9, .05), cerca(8 + 1.96 * sqrt(13), 15.1, .05)
cerca(60 - 1.96 * 4, 52.2, .05), cerca(60 + 1.96 * 4, 67.8, .05), cerca(52 - 1.96 * 3, 46.1, .05), cerca(52 + 1.96 * 3, 57.9, .05)
cerca(8 - 1.96 * 5, -1.8, .001), cerca(8 + 1.96 * 5, 17.8, .001)

# Bloques: se cuentan todas las combinaciones.
par = lambda M, m: F(sum({0, 1} <= set(b) for b in combinations(range(M), m)), len(list(combinations(range(M), m))))
assert 1200 * F(2, 3) == 800 and 1200 * par(3, 2) == 400 and 5 + 2 * 7 == 19 and 5 + 3 * 7 == 26
cerca(98 / sqrt(1200), 2.8, .05), cerca(98 / sqrt(800), 3.5, .05)

# Números permanentes.
u = dict(zip("ABCDEFGHIJ", (3, 11, 24, 29, 38, 47, 56, 68, 81, 94)))
toma = lambda ini, f: {k for k, v in u.items() if ini <= v < ini + f}
assert toma(0, 30) == set("ABCD") and toma(10, 30) == set("BCDE") and not toma(50, 30) & (toma(0, 30) | toma(10, 30))
cerca(20 / 30, .67, .005)

# Diseño y modelo.
x, y = (10, 20, 30, 40), (22, 38, 61, 79)
assert sum(y) == 200 and 2 * (22 + 38) == 120 and 60 + F(60, 30) * 70 == 200 and 200 - 79 + 5 == 126
assert media([2 * (a + b) for a, b in combinations(y, 2)]) == 200

comprueba("limites-estratos", d2((2, 3, 4)) + d2((10, 11)), 100 * 4 ** 2, corte(list(accumulate((10, 8, 6, 4, 2))), 1 / 2))
comprueba("estrato-solo", sqrt(200 + 500 + 800 + 500))
comprueba("mediana-pesos", mediana((10, 20, 30, 50), (2, 5, 1, 4)))
comprueba("grupos-encuesta", sqrt(9 + 25 - 2 * .6 * 3 * 5))
comprueba("cuestionario-dividido", 1800 * par(4, 2))
comprueba("muestras-coordinadas", 100 * (.10 - .02) / .10)
comprueba("diseno-modelo", 45 + F(45, 15) * 35)
print("Capítulo 53: cortes, estratos solos, medianas, grupos, bloques, números permanentes y modelo, sin diferencias.")
