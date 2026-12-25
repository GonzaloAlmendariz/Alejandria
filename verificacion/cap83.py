"""Capítulo 83: unidad monetaria, recorridos, detección, grupos, momentos, ausencia, noticias, asistentes y puntos."""
from itertools import product
from math import exp, pi, prod, sqrt
from comun import *  # noqa: F403

# Unidad monetaria: todos los sorteos posibles, con reemplazo.
def esperanza_error(Y, D, n):
    T, e = sum(Y), F(0)
    for s in product(range(len(Y)), repeat=n):
        p = F(1)
        for i in s:
            p *= F(Y[i], T)
        e += p * F(T, n) * sum(F(D[i], Y[i]) for i in s)
    return e
for Y, D in (((2, 4, 6, 8), (2, 0, 0, 2)), ((1, 5, 9), (1, 2, 0)), ((3, 3, 10, 40), (0, 1, 10, 7))):
    assert all(esperanza_error(Y, D, n) == sum(D) for n in (1, 2, 3, 4))
def sin_ver(Y, D, n):
    T = sum(Y)
    return sum(prod(F(Y[i], T) for i in s) for s in product(range(len(Y)), repeat=n) if all(D[i] == 0 for i in s))
assert sin_ver((2, 4, 6, 8), (2, 0, 0, 2), 3) == F(1, 8)
cerca(exp(-1.5), .223, .0005), cerca(exp(-3), .0498, .00005)
assert all((1 - q / 200) ** n <= exp(-n * q / 200) + 1e-15 for q in range(201) for n in (1, 3, 20, 100))
assert F(2, 20) * 1 + F(8, 20) * F(1, 4) == F(1, 5) == F(4, 20) and F(2, 20) * 20 + F(8, 20) * 5 == 4
assert F(2400000, 60) == 40000 and 40000 * F(12, 10) == 48000 and F(48000, 2400000) == F(2, 100) and F(3, 60) * 2400000 == 120000
assert .98 ** 50 > 1 / 3

# Recorridos, detección y grupos.
cerca(sqrt(pi / 2 * 1592), 50, .05), cerca(pi / 2, 1.571, .0005)
assert F(30) / (2 * F(5, 100) * 10) == 30 and 30 * 12 == 360 and 2 * F(5, 100) * 10 == 1
# El ancho efectivo de la campana: la integral de exp(-x²/2s²) y el promedio de los cuadrados.
paso, s = .01, 37.0
g = [exp(-((i + .5) * paso) ** 2 / (2 * s * s)) for i in range(int(12 * s / paso))]
ancho = sum(g) * paso
cerca(ancho, sqrt(pi / 2 * sum(v * ((i + .5) * paso) ** 2 for i, v in enumerate(g)) / sum(g)), 1e-3)
real = lambda v, p, K: F(v) / (1 - (1 - F(p)) ** K)
assert real(60, F(1, 2), 2) == 80
cerca(1 - .5 ** 4, .94, .005), cerca(.49 / 1.44, .34, .005)
cerca(1 - .82 ** .1, .02, .0005), cerca(.6 ** 10, .006, .0005)
assert 100 + 18 * 10 == 280

# Momentos, ausencia, noticias, asistentes y puntos.
assert 100 * 6 * 7 == 4200 and F(660, 3300) * 16 == F(32, 10) and 50 * 42 == 300 * 7 == 2100
cerca(3300 / 4200, .79, .005), cerca((660 + 450) / 4200 * 16, 4.2, .05)
assert F(90, 500) == F(18, 100)
cerca(.18 ** 2, .03, .005)
assert 130 * 14 + 26 * 10 + 26 * 25 == 2730 and 26 * 5 == 130
m = 1.96 * sqrt(.4 * .6 / 200)
cerca(m, .07, .005), cerca(2400 / .33, 7270, 5), cerca(2400 / .47, 5100, 10), cerca(2400 / (.4 + m), 5100, 50), cerca(2400 / (.4 - m), 7200, 50)
cerca(9093 / 3252, 2.8, .01)
assert 500 * F(100, 400) == 125
cerca(500 * sqrt(.25 * .75 / 400), 10.8, .05), cerca(1.96 * 10.825, 21, .3)

comprueba("unidad-monetaria", F(900000, 45) * F(1, 2), 3 / F(2, 100), F(100 * 12000, 600000))
comprueba("conteo-recorrido", 24 / (2 * F(1, 10) * 6))
comprueba("deteccion-visitas", real(48, F(4, 10), 2))
comprueba("pruebas-grupo", 100 * (1 - F(9, 10)), 10 + 3 * 10)
assert F(9, 10) ** 2 == 1 - F(19, 100)
comprueba("momentos-azar", F(240, 800) * 15)
comprueba("presencia-visitas", F(100 * 24, 200 - 40))
comprueba("semana-construida", 52 * (5 * 4 + 2 + 8))
comprueba("conteo-asistentes", 1200 / F(3, 10), 5000 * F(3, 2))
comprueba("superficie-puntos", 200 * F(60, 300))
print("Capítulo 83: unidad monetaria, recorridos, detección, grupos, momentos, ausencia, noticias, asistentes y puntos, sin diferencias.")
