"""Capítulo 62: decisiones con incertidumbre."""
from itertools import product

from comun import *  # noqa: F403

# Valor esperado
assert F(1, 4) * 60 - 8 == 7 and sum(F(1, 4) * 52 + F(3, 4) * -8 for _ in range(4)) == 28
cerca(F(8, 60), .133, .0005), cerca(.75 ** 4, .316, .0005)
comprueba("valor-esperado", F(1, 5) * 90 - 12, F(100 * 5, 40))

# Árbol: se resuelve desde el final
assert F(2, 5) * min(30, 18) == F(72, 10) < 10 < F(2, 5) * 30
comprueba("arbol-etapas", F(3, 10) * min(50, 35), F(100 * 10, 18))

# Decisión sin probabilidades
G = {"fijo": (-40, 30, 90), "virtual": (10, 20, 30), "mixto": (-10, 35, 60)}
mejor = [max(c) for c in zip(*G.values())]
lamento = {k: [m - x for m, x in zip(mejor, v)] for k, v in G.items()}
assert mejor == [10, 35, 90] and lamento == {"fijo": [50, 5, 0], "virtual": [0, 15, 60], "mixto": [20, 0, 30]}
assert max(G, key=lambda k: min(G[k])) == "virtual" and min(G, key=lambda k: max(lamento[k])) == "mixto"
comprueba("arrepentimiento", max(min(f) for f in ((8, 12, 5), (3, 30, 40), (6, 7, 9))), max(20 - 5, 50 - 50))

# Punto de equilibrio
assert 60 * (250 - 50) == 12000 and 40 * (350 - 50) == 12000
cerca(1 - 1 / 1.3, .23, .001)
comprueba("punto-equilibrio", F(7500, 150), F(100 * (500 - 400), 500))


# Sensibilidad
def costo(tasa=F(1, 2), visita=15, fijo=30000):
    return 1200 / F(tasa) * visita + fijo


assert costo() == 66000
for bajo, alto, a, b in ((costo(visita=12), costo(visita=20), 58800, 78000), (costo(F(6, 10)), costo(F(4, 10)), 60000, 75000), (costo(fijo=27000), costo(fijo=35000), 63000, 71000)):
    assert (bajo, alto) == (a, b)
comprueba("sensibilidad-supuestos", costo(F(6, 10)), costo(F(4, 10), 20, 35000))

# Simulación: las cuatro casas y todas las parejas de corridas
A, B = [1, 1, 3, 3], [10, 20, 20, 30]
X = [F(a * b) for a, b in zip(A, B)]
var = E([(x - 45) ** 2 for x in X])
assert X == [10, 20, 60, 90] and E(X) == 45 and var == 1025
pares = [F(a + b, 2) for a, b in product(X, X)]
assert E(pares) == 45 and E([(p - 45) ** 2 for p in pares]) == F(1025, 2)
partes = [F((a > 50) + (b > 50), 2) for a, b in product(X, X)]
assert E(partes) == F(1, 2) and E([(p - F(1, 2)) ** 2 for p in partes]) == F(1, 8)
assert E([F(a) for a in A]) * E([F(b) for b in B]) == 40 and E([F((a - 2) * (b - 20)) for a, b in zip(A, B)]) == 5


def tri(u, a, m, b):
    f = (m - a) / (b - a)
    return a + sqrt(u * (b - a) * (m - a)) if u < f else b - sqrt((1 - u) * (b - a) * (b - m))


def cdf(x, a, m, b):
    if x <= a:
        return 0.0
    if x >= b:
        return 1.0
    return (x - a) ** 2 / ((b - a) * (m - a)) if x < m else 1 - (b - x) ** 2 / ((b - a) * (b - m))


# Sin sortear: para cada duración, la probabilidad exacta de que el costo por día alcance.
dias = [tri((i + .5) / 20000, 20, 24, 40) for i in range(20000)]
alcanza = lambda y: sum(cdf(y / d, 900, 1000, 1400) for d in dias) / len(dias)
assert (20 + 24 + 40) / 3 * (900 + 1000 + 1400) / 3 == 30800
cerca(alcanza(24000), .10, .002), cerca(alcanza(30080), .5, .002), cerca(alcanza(35556), .8, .002)
juntos = [tri(u, 20, 24, 40) * tri(u, 900, 1000, 1400) for u in [(i + .5) / 20000 for i in range(20000)]]
cerca(sum(juntos) / 20000, 31267, 30), cerca(sorted(juntos)[16000], 38409, 15)
assert alcanza(36000) > .8
comprueba("simulacion-montecarlo", F(16, 100) / F(5, 1000) ** 2, 6000 / sqrt(10000), 50 * 20 + 30)

# Cálculo con promedios
v = E([F(min(d, 100)) for d in (50, 100, 150)])
cerca(v, 83.3, .05), cerca(20 * v, 1667, .5), cerca(.5 ** 5, .03, .002), cerca(1 - v / 100, .17, .005)
assert E([F(max(d - 40, 0)) for d in (20, 60)]) == 10 and F(1, 2) ** 4 == F(1, 16)
comprueba("promedio-enganoso", E([F(min(d, 40)) for d in (20, 60)]), E([F(100, 10), F(100, 5)]))

# Personas expertas
cerca(110 + 20 * 80 / 60, 136.7, .05), cerca(110 - 20 * 80 / 60, 83.3, .05)
cerca(sum(comb(10, k) * .8 ** k * .2 ** (10 - k) for k in range(6)), .033, .0005)
comprueba("rangos-expertos", 50 + F(10 * 80, 50), F(100 * 11, 20))

# Casos parecidos
s = [0, 5, 5, 10, 10, 15, 20, 25, 40, 60]
assert F(s[4] + s[5], 2) == F(25, 2) and sum(x <= 25 for x in s) == 8 and 200 * F(1125, 1000) == 225
comprueba("casos-parecidos", 300 * F(125, 100), 12 * F(120, 100))

# Probabilidad en palabras
cerca(1 - .99 ** 30, .26, .001)
comprueba("palabras-probabilidad", 4 * 1.5)

# Pronósticos
brier = lambda P, Y: sum((F(str(p)) - y) ** 2 for p, y in zip(P, Y)) / len(P)
b = brier((.9, .7, .6, .2), (1, 1, 0, 0))
assert b == F(1, 8) and 1 - b / F(1, 4) == F(1, 2) and F(1, 5) * F(4, 5) == F(16, 100)
esperado = lambda d, r: r * (d - 1) ** 2 + (1 - r) * d ** 2
assert min(range(101), key=lambda d: esperado(F(d, 100), F(3, 5))) == 60
comprueba("acierto-pronosticos", brier((.8, .4), (1, 0)), 100 * (1 - F(12, 16)))
print("Capítulo 62: decisiones, simulación y pronósticos, sin diferencias.")
