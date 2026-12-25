"""Capítulo 302: estudio de un proyecto. Tasas de largo plazo del Anexo 11 del MEF, leído en diciembre de 2026."""
from itertools import combinations

from comun import cerca, comprueba

# Brecha.
cerca(5000 * 1.03 ** 10 - 4800, 1920, 1), cerca(5000 * 1.03 ** 10, 6720, 1), cerca((5000 * 1.03 ** 10 - 4000) / (5000 * 1.03 ** 10 - 4800) - 1, .42, .005)
comprueba("brecha-oferta", 1000 * 1.1 ** 2 - 900, 120 - min(180, 80))

# Presupuesto: se prueban todas las combinaciones que caben.
def mejor(dinero, P):
    return max(sum(P[k][1] for k in c) for n in range(len(P) + 1) for c in combinations(P, n) if sum(P[k][0] for k in c) <= dinero)
cerca(mejor(100, {"hospital": (100, 60), "caminos": (50, 40), "agua": (50, 35)}), 75), cerca(40 / 50, .8), cerca(35 / 50, .7)
cerca(mejor(100, {"D": (60, 48), "E": (50, 35), "F": (50, 34)}), 69), cerca(.8 * 60, 48), cerca(.7 * 50, 35), cerca(.68 * 50, 34)
comprueba("presupuesto-limitado", 12 / 30, mejor(60, {"A": (60, 30), "B": (30, 18), "C": (30, 15)}))

# Momento: el valor de hoy, empezando en cada año, es mayor en el sexto.
def neto(s, I=10, b=.6, g=.05, r=.08, fin=1500):
    return -I / (1 + r) ** s + sum(b * (1 + g) ** (t - 1) / (1 + r) ** t for t in range(s + 1, fin))
assert max(range(15), key=neto) == 6
assert .6 * 1.05 ** 5 < .8 < .6 * 1.05 ** 6
cerca((neto(1) - neto(0)) * 1.08, .8 - .6)
comprueba("momento-inicio", 100 * 1 / 20, .08 * 50 - 3)

# Tasa interna.
cerca(1500 / 1.08 - 1000, 389, .5), cerca(120000 / 1.08 - 100000, 11111, .5), cerca(120000 / 100000 - 1, .2)
for r in (.1, .2): cerca(-100 + 230 / (1 + r) - 132 / (1 + r) ** 2, 0, 1e-9)
comprueba("tir-engano", 100 * (250 / 200 - 1), 1320 / 1.1 - 1000)

# Valor ganado.
cerca(10 * 4 / 3, 13.3, .05), cerca(10 / (3 / 4), 10 * 4 / 3)
comprueba("valor-ganado", 500 * 200 / (.3 * 500), 80 / 100)

# Escala.
for k, total, baja in ((2, 1.52, .24), (3, 1.93, .36), (5, 2.63, .47)): cerca(k ** .6, total, .005), cerca(1 - k ** .6 / k, baja, .005)
cerca(2 * 3 ** .6, 3.87, .005), cerca(2e6 * 3 ** .6 / 3000, 1290, 2), cerca(3.87e6 / 1200, 3222, 4)
comprueba("costo-escala", 5 * 1.52, 100 * (1 - 1.52 / 2))

# Lugares: paso a paso contra la mejor pareja.
gente = dict(A=300, B=200, C=250, D=150, E=100)
sitios = dict(cruce="BCD", rio="AB", loma="CDE")
cubre = lambda *s: sum(gente[c] for c in set("".join(sitios[x] for x in s)))
assert (cubre("cruce"), cubre("rio"), cubre("loma")) == (600, 500, 500)
primero = max(sitios, key=cubre)
assert primero == "cruce" and max(cubre(primero, x) for x in sitios) == 900 == cubre("cruce", "rio")
assert max(cubre(a, b) for a, b in combinations(sitios, 2)) == 1000 == cubre("rio", "loma")
comprueba("cobertura-lugares", 100 * (400 + 350 - 100) / 1000, 300 - 180)

# Concesión.
cerca(100 + 18 - 110, 8), cerca(110 - 100, 10)
comprueba("comparador-publico", 200 + 30 - 215, .25 * 40)

# Operar y mantener. Las cifras del ejemplo son de la guía del MEF.
cerca(51240 / 95050, .54, .001), cerca(95050 - 51240, 43810)
comprueba("cobertura-costos", 100 * 500 * .75 * 8 * 12 / 60000, 60000 / (375 * 12))

# Plazos largos.
cerca(1e6 / 1.04 ** 50, 140713, .5), cerca(1e6 / 1.08 ** 50, 21321, .5), cerca(1.08 ** 50 / 1.04 ** 50, 6.6, .01), cerca(1.08 ** 9, 2, .002), cerca(1.04 ** 18, 2, .03)
comprueba("largo-plazo", 1000 / 1.1 ** 2, 1600 / 2 ** (36 / 9))
