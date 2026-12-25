"""Capítulo 82: comparación por parejas, orden, cuadros, filtros, listas, barra, rangos, tramos y control."""
from itertools import permutations, product
from math import factorial, log
from comun import *  # noqa: F403

# Comparación por parejas.
def fuerzas(x, pasos=4000, a=None):
    k = len(x)
    a = a or [1 / k] * k
    for _ in range(pasos):
        a = [sum(x[i]) / sum((x[i][j] + x[j][i]) / (a[i] + a[j]) for j in range(k) if j != i) for i in range(k)]
        a = [v / sum(a) for v in a]
    return a
def loglik(x, a): return sum(x[i][j] * log(a[i] / (a[i] + a[j])) for i in range(len(x)) for j in range(len(x)) if x[i][j])
def esperadas(x, a): return [sum((x[i][j] + x[j][i]) * a[i] / (a[i] + a[j]) for j in range(len(x)) if j != i) for i in range(len(x))]
casas = [[0, 3, 3], [1, 0, 2], [1, 2, 0]]
assert esperadas(casas, [F(3), F(1), F(1)]) == [6, 3, 3] == [sum(f) for f in casas]
for a, b in zip(fuerzas(casas), (.6, .2, .2)):
    cerca(a, b, 1e-9)
for ab, ac, bc in product((3, 9, 15), (4, 10, 17), (5, 11, 18)):
    x = [[0, ab, ac], [20 - ab, 0, bc], [20 - ac, 20 - bc, 0]]
    a, g = fuerzas(x), [ab + ac, 20 - ab + bc, 40 - ac - bc]
    assert all(abs(u - v) < 1e-6 for u, v in zip(esperadas(x, a), g))
    m = loglik(x, a)
    for i, e in product(range(3), (.9, .99, 1.01, 1.1)):
        assert loglik(x, [v * (e if j == i else 1) for j, v in enumerate(a)]) < m
    assert all((g[i] > g[j]) == (a[i] > a[j] + 1e-9) for i in range(3) for j in range(3) if i != j)
ej = [[0, 30, 40], [20, 0, 35], [10, 15, 0]]
for n, v in ((1, (46.7, 36.7, 16.7)), (2, (50.1, 35.5, 14.4)), (4000, (52.5, 33.7, 13.8))):
    for a, b in zip(fuerzas(ej, n), v):
        cerca(100 * a, b, .06)
a = fuerzas(ej)
cerca(a[0] / (a[0] + a[1]), .609, .0005)
ciclo = fuerzas([[0, 7, 3], [3, 0, 7], [7, 3, 0]])
assert all(abs(v - 1 / 3) < 1e-9 for v in ciclo)
gana = [[0, 6, 6], [0, 0, 3], [0, 3, 0]]
assert loglik(gana, [.9, .05, .05]) < loglik(gana, [.99, .005, .005]) < loglik(gana, [.999, .0005, .0005])

# Orden de preferencia.
h = (F(3, 4) - F(1, 6)) / (1 - F(1, 6))
assert h == F(7, 10) and 2 + (F(165, 100) - 2) / h == F(3, 2)
P = list(permutations(range(1, 6)))
assert sum(F(p[0]) for p in P) / len(P) == 3 and len(P) == factorial(5)
cerca(1 - (754 / 1082 - 1 / 24) / (23 / 24), .316, .001)
real = lambda v, J, h: F(J + 1, 2) + (F(v) - F(J + 1, 2)) / F(h)

# Cuadros, filtros, listas, barra.
ig = lambda *f: sum(F(x, sum(f)) ** 2 for x in f)
assert ig(4, 1) == F(68, 100) and ig(5) == 1 and ig(1, 1, 1, 1, 1) == F(1, 5)
assert 1 - F(48, 60) == F(1, 5) and F(160, 400) - F(120, 400) == F(1, 10) and 1 - F(120, 160) == F(1, 4) and 12 * (4 - 2) == 24
cerca(100 * 20 / 391, 5.1, .05), cerca(100 * 3 / 388, .8, .05), cerca(100 * 8 / 60, 13.3, .05)
assert F(72, 100) * 100 == 72

# Rangos, tramos y control.
con = lambda r, c, a: (1 - F(a)) * F(r) + F(a) * F(c)
assert con(2, F(12, 10), F(3, 10)) == F(176, 100) and con(2, F(35, 10), F(3, 10)) == F(245, 100)
cerca(60 * (2.45 - 1.76), 41, .5)
tr = lambda *t: sum(F(p, 100) * m for p, m in t)
assert tr((30, 500), (50, 1500), (20, 3000)) == 1500 and tr((30, 500), (50, 1500), (20, 5000)) == 1900
ac = lambda d, s, f: F(d) * F(s) / (F(d) * F(s) + (1 - F(d)) * F(f))
cerca(ac(F(1, 10), F(7, 10), F(1, 10)), .44, .005), cerca(ac(F(1, 10), F(7, 10), F(1, 100)), .89, .005)

comprueba("comparacion-pares", F(100 * 60, 80), 10 * F(80, 20), F(8 * 7, 2))
comprueba("ordenar-opciones", F(1 + 5, 2), real(F(21, 10), 4, F(8, 10)))
comprueba("matriz-preguntas", ig(3, 2))
comprueba("preguntas-filtro", 100 * (1 - F(27, 36)))
comprueba("lista-si-no", 12 * (5 - 2))
comprueba("deslizador", F(9, 12) * 10)
comprueba("rangos-respuesta", con(4, 8, F(1, 4)))
comprueba("ingreso-tramos", tr((40, 500), (60, 2000)), next(k for k in range(9) if 2 ** k == 16))
comprueba("pregunta-control", 100 * ac(F(1, 10), F(9, 10), F(1, 10)))
print("Capítulo 82: parejas, orden, cuadros, filtros, listas, barra, rangos, tramos y control, sin diferencias.")
