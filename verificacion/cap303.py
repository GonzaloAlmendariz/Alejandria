"""Capítulo 303: dinero de una organización. Todos los datos son inventados, salvo las cifras citadas en cada ficha."""
from math import sqrt
from statistics import NormalDist

from comun import cerca, comprueba

# Margen.
cerca((50 - 35) / 50, .30), cerca(15 / 35, .43, .005), cerca(30 / 130, .23, .001), cerca(6000 / 15, 400), cerca(16 / 96, .17, .005)
comprueba("margen-unidad", 80 / .8, max(120 / 3 * 60, 120 / 1 * 40))

# Gastos comunes.
cerca(150 / 500, .3), cerca(100 * .3, 30), cerca(30 - 100 * .15, 15)
comprueba("costos-indirectos", 60 * 200 / 800, 220 * .9)

# Tiempo.
cerca(36000 / 30000 * 40, 48), cerca(1.2 * 5 * 10, 60), cerca(6 * 48, 288), cerca(200 - 288, -88), cerca(4 * 160 * .8 * 60, 30720, 1)
comprueba("costo-tiempo", 18000 / 15000 * 25, (20000 - 16000) * 1.5)

# Volumen, mezcla y precio: cada parte por separado, y la suma contra el cambio total.
def partes(antes, ahora):
    n0, n1 = sum(q for q, _ in antes), sum(q for q, _ in ahora)
    v0 = sum(q * p for q, p in antes)
    volumen = (n1 - n0) * v0 / n0
    mezcla = n1 * sum((b[0] / n1 - a[0] / n0) * a[1] for a, b in zip(antes, ahora))
    precio = sum(b[0] * (b[1] - a[1]) for a, b in zip(antes, ahora))
    cerca(volumen + mezcla + precio, sum(q * p for q, p in ahora) - v0, 1e-6)
    return volumen, mezcla, precio
v, m, p = partes([(500, 10), (500, 30)], [(900, 11), (300, 30)])
cerca(v, 4000), cerca(m, -6000, 1e-6), cerca(p, 900), cerca(v + m + p, 18900 - 20000, 1e-6)
comprueba("precio-volumen", partes([(200, 10)], [(250, 9)])[2], partes([(100, 10), (100, 30)], [(150, 10), (50, 30)])[1])

# Ganancia cuando cambian las ventas.
gana = lambda ventas, fijos, var=.4: ventas * (1 - var) - fijos
cerca(gana(100, 50), 10), cerca(gana(90, 50), 4), cerca(gana(110, 50), 16), cerca(60 / 10, 6), cerca((gana(90, 50) / gana(100, 50) - 1) / -.1, 6)
comprueba("palanca-operativa", 200 / (200 - 150), 4 * 5)

# Caja mes a mes.
def caja(meses, venta, gasto, tarda):
    return [venta * max(0, k - tarda) - gasto * k for k in range(1, meses + 1)]
F = caja(12, 100, 80, 2)
assert F[:3] == [-80, -160, -140] and min(F) == -160 and F.index(0) + 1 == 10
assert min(caja(12, 50, 40, 3)) == -120
comprueba("ganancia-caja", 120 + 30 - 90, 3 * 40)

# Ciclo y reserva.
assert 45 + 30 - 35 == 40 and 40 * 10000 == 400000
comprueba("ciclo-caja", 60 + 45 - 30, (40 - 32) * 5000)
cerca(45000 / 1500, 30)
comprueba("dias-reserva", 84000 / (63000 / 30), (300 - 240) / 2)

# Rentabilidad.
cerca(.02 * 4 * 2.5, .2), cerca(.2 * .5 * 2, .2), cerca(.03 * 4 * 2.5, .3), cerca(.21 * .5 * 2, .21), cerca(20 / 1.2, 16.7, .05), cerca(20 / 5, 4), cerca(4 * 1.5 * 2, 12)
comprueba("desarmar-rentabilidad", 5 * 2 * 2, 15 / (4 * 1.5))

# Costo del capital. Primas de Damodaran, enero de 2026.
cerca(4.23 + 2.07, 6.30), cerca(4.5 + 6.3, 10.8), cerca(.5 * 10.8 + .5 * 9 * (1 - .295), 8.57, .005)
comprueba("costo-capital", .6 * 12 + .4 * 5, 10 * .7)

# Experiencia.
cerca(100 * .9 ** 3, 72.9), cerca(1 - .9 ** 3, .27, .002), cerca(500 * 2 ** 4, 8000)
comprueba("curva-experiencia", 200 * .8 ** 2, 4)

# Reposición: seguridad exacta con la normal.
Z = NormalDist()
cerca(20 * 9 + 1.65 * 8 * sqrt(9), 219.6), cerca(Z.cdf(1.65), .95, .001), cerca(Z.inv_cdf(.99), 2.33, .005), cerca(2.33 * 8 * 3, 56, .1), cerca(1.65 * 8 * 3, 40, .5)
comprueba("nivel-reposicion", 10 * 4 + 15, 1.65 * 10 * 4)
