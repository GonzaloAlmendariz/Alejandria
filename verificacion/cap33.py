"""Capítulo 33: del diseño a la base. Puertas, tasas, reemplazos, supervisión, costos, pesos, imputación y anonimización."""
import math
import random
from itertools import product

from comun import *  # noqa: F403

random.seed(33)
arriba = math.ceil

# Viviendas a visitar.
assert arriba(385 * 1.5) == 578 and arriba(577.5 / .63) == 917 and arriba(917 / 12) == 77 and arriba(100 / .7) == 143
cerca(130 * .7, 91), cerca(578 * 1.4, 809, .3), cerca(809 * .63, 510, .5)

# Tasa de respuesta.
I, P, R, U, N = 780, 20, 200 + 150 + 10, 240, 100
assert I + P + R + U + N == 1500 and I + P + R == 1160 and 1160 + N == 1260
e = 1160 / 1260
cerca(e, .92, .001), cerca(100 * I / 1400, 55.7, .02), cerca(100 * I / (1160 + e * U), 56.5, .03), cerca(e * U, 221, .1)
cerca(1010 / (1160 + e * U), .73, .002), cerca(I / 1010, .77, .003), cerca(.9 * .8, .72), cerca(1000 / 1800, .56, .005)

# Reemplazos.
cerca(.6 * 40 + .4 * 55, 46), cerca(196 * sqrt(.24 / 600), 3.9, .03), cerca(196 * sqrt(.24 / 1000), 3.0, .04)

# Supervisión: la fórmula, contada caso por caso.
ver = lambda k, p: 1 - (1 - p) ** k
for k in range(1, 6):
    p = F(1, 5)
    assert sum(math.prod(p if x else 1 - p for x in c) for c in product((0, 1), repeat=k) if any(c)) == ver(k, p)
cerca(ver(2, .2), .36), cerca(ver(6, .2), .74, .003), cerca(ver(12, .2), .93, .002), cerca(.8 ** 6, .26, .003)
assert ver(11, .2) >= .9 > ver(10, .2)

# Entrevistas inventadas.
cerca(.03 * .9, .027), cerca(.03 * .9 + .97 * .05, .0755), cerca(.027 / .0755, .36, .003), cerca(100 * .0755, 8, .5), cerca(97 * .05, 5, .2)

# Presupuesto.
def costo(G, dias, q=4):
    return G * q * dias * 120 + G * dias * 180 + G * dias * 250 + G * (q + 1) * 3 * 100 + 100 * 90 + 20000
assert 1200 / (5 * 4 * 4) == 15 and arriba(16.5) == 17 and costo(5, 17) == 113850 == 40800 + 15300 + 21250 + 7500 + 9000 + 20000
assert arriba(1.1 * 1200 / 160) == 9 and 10 * 5 * 3 * 100 == 15000 and arriba(1.1 * 7.5) == 9
cerca(113850 / 1200, 95, .2), cerca(113850 * 1.08, 122958)
assert 5 * 17 == 85 and 10 * 9 == 90

# Factor de expansión.
paso = [120, 120 / .7, 360 / .7, 360 / .7 * 27 / 25]
for a, b in zip(paso, (120, 171, 514, 555)):
    cerca(a, b, .5)

# Imputación por donante: todas las elecciones de donantes.
res = [F(12 + y, 4) for y in (2, 4, 6)]
assert res == [F(7, 2), 4, F(9, 2)] and media(res) == 4 and media([(x - 4) ** 2 for x in res]) == F(1, 6)
for _ in range(20):
    r, m = random.randint(2, 4), random.randint(1, 3)
    y = [F(random.randint(0, 9)) for _ in range(r)]
    t = [(sum(y) + sum(d)) / (r + m) for d in product(y, repeat=m)]
    assert media(t) == media(y) and media([(x - media(y)) ** 2 for x in t]) == F(m, (r + m) ** 2) * F(r - 1, r) * S2(y)
cerca(360000 / 800, 450), cerca(200 * 360000 / 1e6, 72), cerca(1000 / 800 + 200 / 1000, 1.45), cerca(360 * 1.45, 522)
cerca((500 * 1500 + 300 * 900) / 800, 1275), cerca(.6 * 1500 + .4 * 900, 1260)
v = sum(W ** 2 * (360000 / r + (n - r) * 360000 / n ** 2) for W, n, r in ((.6, 600, 500), (.4, 400, 300)))
cerca(sqrt(v), 22.9, .05), cerca(sqrt(360), 19.0, .03), cerca(1 - sqrt(360 / v), .17, .003), cerca(sqrt(522), 22.8, .05)

# Rondas juntas.
p = 124 / 240
cerca(100 * p, 51.7, .04), cerca(196 * sqrt(p * (1 - p) / 240), 6.3, .03), cerca(98 / sqrt(80), 11, .05), cerca(98 / sqrt(240), 6.3, .03)
assert [35 / 70, 44 / 80, 45 / 90] == [.5, .55, .5]

# Anonimización.
cerca(100 / 30, 3.3, .04), cerca(100 / 180, .6, .05)

comprueba("tamano-campo", 400 / .4)
comprueba("tasas", 100 * 600 / 1000)
comprueba("reemplazos", 100 * 500 / 850)
comprueba("supervision", 100 * ver(4, .25))
comprueba("inventadas", 100 * 8 / 27)
comprueba("presupuesto", 900 / 45)
comprueba("factor-expansion", 80 / .8 * 2 * 1.1)
comprueba("imputar-donante", F(300 * 40 + 200 * 60, 500), sqrt(25 + 4))
comprueba("juntar-rondas", 50 / 2)
comprueba("anonimizar", 100 / 100)
print("Capítulo 33: campo, tasas, supervisión, costos, pesos, imputación y entrega, sin diferencias.")
