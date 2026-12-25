"""Capítulo 57: lista o pregunta directa, modelo cruzado, viñetas, cambio de pregunta, respaldo, atención, dos mediciones y pesos."""
from itertools import product
from comun import *  # noqa: F403

# Lista o pregunta directa: el teorema, con todas las respuestas posibles de una persona.
VL = lambda n, s2, P: F(2) / n * (2 * s2 + P * (1 - P))
ED = lambda n, P, p: (P - p) ** 2 + p * (1 - p) / n
for a, b, P in product((F(1, 4), F(1, 2)), (F(1, 3), F(3, 4)), (F(1, 10), F(1, 5), F(1, 2))):
    casos = [((x + y, z), (a if x else 1 - a) * (b if y else 1 - b) * (P if z else 1 - P)) for x, y, z in product((0, 1), repeat=3)]
    E = lambda f: sum(q * f(*c) for c, q in casos)
    V = lambda f: E(lambda k, z: f(k, z) ** 2) - E(f) ** 2
    s2, larga = V(lambda k, z: k), V(lambda k, z: k + z)
    assert s2 == a * (1 - a) + b * (1 - b) and larga == s2 + P * (1 - P)
    assert E(lambda k, z: k + z) - E(lambda k, z: k) == P
    for n in (100, 700, 5000):
        assert VL(n, s2, P) == larga / F(n, 2) + s2 / F(n, 2)
        p = P / 2
        corte = (2 * (2 * s2 + P * (1 - P)) - p * (1 - p)) / (P - p) ** 2
        assert (VL(n, s2, P) < ED(n, P, p)) == (n > corte)
# El error de la directa, sumando sobre todos los resultados de una muestra chica.
from math import comb
for n, P, p in ((5, F(1, 5), F(3, 20)), (8, F(1, 2), F(1, 3))):
    assert sum(comb(n, k) * p**k * (1 - p) ** (n - k) * (F(k, n) - P) ** 2 for k in range(n + 1)) == ED(n, P, p)
s2, P, p = F(3, 4), F(1, 5), F(3, 20)
assert s2 + P * (1 - P) == F(91, 100) and VL(1000, s2, P) == F(332, 100000) and (2 * (2 * s2 + P * (1 - P)) - p * (1 - p)) / F(5, 100) ** 2 == 1277
for n, l, d in ((1000, 5.8, 5.1), (2000, 4.1, 5.1)):
    cerca(100 * sqrt(VL(n, s2, P)), l, .05), cerca(100 * sqrt(ED(n, P, p)), d, .05)
cerca(ED(1000, P, p), .00263, .00001), cerca(p * (1 - p) / 2000, .000064, .000001), cerca(100 * sqrt(p * (1 - p) / 2000), .8, .05), cerca(100 * sqrt(ED(2000, P, p)), 5.06, .005)
assert 2 * F(1, 2) + F(9, 100) == F(109, 100) and (F(32, 10) - F(2, 10)) / F(5, 100) ** 2 == 1200 and (2 - 12, 2 + 12) == (-10, 14) and F(14, 24) > F(1, 2)

# Modelo cruzado, con y sin respuestas al azar.
cruz = lambda l, p: (l + p - 1) / (2 * p - 1)
for i, j, k in product(range(0, 11), (1, 2, 3, 4), range(0, 11)):
    P, p, a = F(i, 10), F(j, 10), F(k, 10)
    l = P * p + (1 - P) * (1 - p)
    assert cruz(l, p) == P and cruz((1 - a) * l + a / 2, p) == (1 - a) * P + a / 2
assert cruz(F(7, 10), F(1, 4)) == F(1, 10) and cruz(F(3, 4), F(1, 4)) == 0 and F(1, 10) / 2 == F(5, 100)
cerca(sqrt(.7 * .3 / 1000) / .5, .029, .0005)
assert F(3, 12) == F(1, 4)

# Viñetas y cambio de pregunta.
ef = lambda a, b, c, d: (a + b) / F(2) - (c + d) / F(2)
d = lambda *x: [F(str(v)) for v in x]
assert ef(*d(8.1, 6.5, 5.9, 4.3)) == F(22, 10) and ef(*d(8.1, 5.9, 6.5, 4.3)) == F(16, 10) and 2 * 3 * 4 == 24 and F(48, 8) == 6
assert 61 - 52 == (49 - 52) + (61 - 49) == 9 and 35 - 44 == -9
ee = lambda p, n, q, m: 100 * sqrt(p * (1 - p) / n + q * (1 - q) / m)
cerca(ee(.52, 1000, .49, 600), 2.6, .05), cerca(ee(.49, 600, .61, 600), 2.9, .05)
assert 3 < 1.96 * ee(.52, 1000, .49, 600) and 12 > 1.96 * ee(.49, 600, .61, 600)

# Respaldo, atención, dos mediciones y pesos.
sin, con = (62, 55, 70, 48), (57, 52, 64, 46)
assert [b - a for a, b in zip(sin, con)] == [-5, -3, -6, -2] and media(con) - media(sin) == -4 and media(sin) == F(235, 4)
pasa = lambda cu, ap, a, b: F(cu * a + ap * b, cu + ap)
assert pasa(600, 200, 40, 70) == F(95, 2) and pasa(600, 0, 40, 70) == 40 and pasa(600, 400, 40, 70) == 52 and pasa(600, 300, 30, 60) == 40
cerca(35 / 75, .467, .001)
parte = lambda r, a: (1 - r**2) / (1 - a) ** 2
assert parte(F(4, 5), 0) == F(36, 100) and 1000 * parte(F(4, 5), F(1, 5)) == F(1125, 2) and parte(F(3, 5), F(1, 5)) == 1
W, m, t = (F(2, 5), F(3, 5)), (F(7, 10), F(3, 10)), (12, 4)
pp = lambda a, b: sum(x * y for x, y in zip(a, b))
assert pp(m, t) == F(96, 10) and pp(W, t) == F(72, 10) and pp(m, (8, 8)) == pp(W, (8, 8)) == 8
w = [a / b for a, b in zip(W, m)]
cerca(w[0], .57, .005), cerca(sqrt(sum(a * b * b for a, b in zip(m, w))), 1.2, .01)
assert w[1] == 2

comprueba("lista-directa", 100 * sqrt(VL(800, F(1, 2), F(1, 10))), 100 * sqrt(ED(900, F(3, 10), F(24, 100))), (F(32, 10) - F(2, 10)) / F(1, 10) ** 2)
comprueba("modelo-cruzado", 100 * cruz(F(65, 100), F(1, 4)), 100 * (F(8, 10) * F(1, 10) + F(2, 10) * F(1, 2)))
comprueba("vinetas-factoriales", 3 * 2 * 2 * 4, ef(*d(7.4, 6.0, 5.2, 3.8)))
comprueba("cambio-pregunta", 44 - 40)
comprueba("respaldo-sorteado", F(6 + 3 + 3, 3))
comprueba("atencion-antes", pasa(600, 0, 30, 60) - pasa(600, 300, 30, 60))
comprueba("medir-dos-veces", 1000 * parte(F(3, 5), 0), round(1000 * parte(F(1, 2), F(1, 5))))
comprueba("pesos-experimento", pp((F(8, 10), F(2, 10)), (10, 5)))
print("Capítulo 57: lista, modelo cruzado, viñetas, cambio de pregunta, respaldo, atención, dos mediciones y pesos, sin diferencias.")
