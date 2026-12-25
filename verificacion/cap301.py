"""Capítulo 301: decisiones de una empresa."""
from math import sqrt
from statistics import NormalDist

from comun import cerca, comprueba

# Valor de un cliente: la fórmula es la suma, año por año, de lo que dejan los que siguen.
valor = lambda m, r, d: m * (1 + d) / (1 + d - r)
cerca(valor(200, .8, .08), sum(200 * (.8 / 1.08) ** t for t in range(400))), cerca(valor(200, .8, .08), 771, .5)
cerca(valor(200, .9, .08), 1200), cerca(1200 / valor(200, .8, .08) - 1, .56, .005)
comprueba("valor-cliente", valor(100, .6, .1), valor(120, .5, 0) - 180)

# Embudo.
cerca(10000 * .3 * .4 * .5, 600), cerca(10000 * .3 * .4 * .6 - 600, 120), cerca(10000 * (1 - .3), 7000), cerca(1200 - 600, 600)
comprueba("embudo-ventas", 2000 * .25 * .4, 200 * .75 - 120)

# Canasta.
lift = lambda ab, a, b: ab / (a * b)
cerca(lift(.15, .6, .2), 1.25), cerca(75 / 100, .75), cerca(lift(.075, .8, .1), .94, .005), cerca(1000 * 999 / 2, 5e5, 600)
comprueba("canasta-compra", lift(200 / 2000, 400 / 2000, 500 / 2000), lift(.12, .3, .5))

# Grupos desiguales. El límite de 0.0005 de Microsoft, a dos lados.
z = lambda a, b: (a - b) / sqrt(a + b)
cerca(z(10300, 9700), 4.24, .005), cerca(z(10100, 9900), 1.41, .005), cerca(NormalDist().inv_cdf(1 - .0005 / 2), 3.5, .03)
cerca(z(5200, 4800), (5200 - 5000) / sqrt(10000 * .25))
comprueba("grupos-desiguales", z(5200, 4800), z(1275, 1225))

# Publicidad.
cerca((520000 - 500000) * .3 / 10000, .6), cerca(120000 / 10000, 12)
comprueba("publicidad-ventas", 40000 * .25 / 8000, 30 * 20 - 900)

# Reparto: las dos partes suman el total.
parte = lambda v1, v2, v12: (v1 + v12 - v2) / 2
cerca(parte(40, 60, 80), 30), cerca(parte(60, 40, 80), 50), cerca(parte(40, 60, 80) + parte(60, 40, 80), 80), cerca(parte(50, 100, 120), 35), cerca(2 ** 10, 1024)
comprueba("reparto-canales", parte(100, 50, 120), parte(20, 30, 70))

# Canibalización.
cerca(1000 * 6 - 500 * 10, 1000), cerca(1000 * 6 - 600 * 10, 0)
comprueba("canibalizacion", 400 * 5 - 100 * 8, 100 * 3 / 12)

# Descuento.
mas = lambda g, d: d / (g - d)
for g, fila in ((20, (.33, 1, 3)), (30, (.2, .5, 1)), (40, (.14, .33, .6))):
    for d, v in zip((5, 10, 15), fila): cerca(mas(g, d), v, .005)
cerca(200 * 30, 300 * 20), cerca(200 * 1.25 * 20, 5000)
comprueba("descuento-volumen", 100 * mas(40, 10), -100 * mas(20, -5))

# Mismos locales.
cerca(10.2 / 10 - 1, .02), cerca((10.2 + 2.4) / 10 - 1, .26)
comprueba("locales-comparables", 100 * ((600 - 90) / 500 - 1), 100 * (798 / (800 - 40) - 1))

# Pedido: el costo por año se calcula entero y se busca el menor.
costo = lambda q, D=1200, K=50, h=3: D / q * K + q / 2 * h
assert min(range(1, 1201), key=costo) == 200
cerca(costo(200), 600), cerca(costo(400), 750), cerca(costo(240) / 600, 1.02, .005), cerca(1200 / 200, 6)
assert max(costo(150), costo(270)) / 600 < 1.05
comprueba("pedido-optimo", sqrt(2 * 800 * 25 / 4), sqrt(4))

# Una sola temporada: la ganancia esperada es mayor cerca de 543.
f, s = 32 - 20, 20 - 14
N = NormalDist(500, 100)
def ganancia(q, paso=1):
    return sum(N.pdf(x) * paso * (f * min(x, q) - s * max(0, q - x)) for x in range(0, 1000, paso))
cerca(N.inv_cdf(f / (f + s)), 543, .5)
assert max(range(500, 600, 5), key=ganancia) == 545
comprueba("cuanto-pedir", 3 / (3 + 5), 200 + .84 * 40)
