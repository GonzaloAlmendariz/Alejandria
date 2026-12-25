"""Capítulo 88: elasticidad del precio, Kano, gasto de un cliente, presencia en tiendas, clientes compartidos, alcance y frecuencia, brecha de servicio y prueba de conceptos."""
from itertools import combinations, permutations
from math import log
from comun import *  # noqa: F403

elast = lambda p1, q1, p2, q2: log(q2 / q1) / log(p1 / p2)
q = lambda p: 400 * (p / 25) ** -2.5
G = lambda p, k=12: (p - k) * q(p)
cerca(elast(25, 400, 20, 699), 2.5, .002)
assert [round(q(p)) for p in (25, 20, 16)] == [400, 699, 1221]
assert [25 * 400, 20 * 699, 16 * 1221] == [10000, 13980, 19536] and [13 * 400, 8 * 699, 4 * 1221] == [5200, 5592, 4884]
# El precio de la fórmula gana a todos los de una rejilla, con varias elasticidades y costos.
for e in (1.5, 2.5, 4):
    for k in (5, 12):
        g = lambda p: (p - k) * p**-e
        op = k * e / (e - 1)
        assert all(g(op) >= g(op * (.5 + i / 100)) - 1e-15 for i in range(300))
desc = lambda m, d: F(d) / (F(m) - F(d))
for m, d in ((F(4, 10), F(1, 10)), (F(1, 4), F(1, 10))):
    assert (1 + desc(m, d)) * (m - d) == m
assert desc(F(4, 10), F(1, 10)) == F(1, 3) and F(8, 20) == F(4, 10) and F(13, 25) == F(52, 100)
cerca(log(5 / 3), .511, .0005), cerca(log(1.25), .223, .0005)

def tipo(si, no):
    if si == no and si in (1, 5): return "dudosa"
    if si == 5 or no == 1: return "inversa"
    if si == 1: return "P" if no == 5 else "A"
    return "O" if no == 5 else "I"
cuantos = [tipo(a, b) for a in range(1, 6) for b in range(1, 6)]
assert [cuantos.count(t) for t in ("A", "P", "O", "I", "inversa", "dudosa")] == [3, 1, 3, 9, 7, 2]
cerca(F(120, 190), .63, .005), cerca(F(70, 190), .37, .005)
assert 70 + 50 + 20 + 50 + 6 + 4 == 200

parte = lambda r, M: (1 - F(r, M + 1)) * F(2, M)
assert all(sum(parte(r, M) for r in range(1, M + 1)) == 1 for M in range(1, 12))
assert [[round(100 * parte(r, M)) for r in range(1, M + 1)] for M in (2, 3, 4)] == [[67, 33], [50, 33, 17], [40, 30, 20, 10]]
cerca((parte(1, 2) + parte(2, 3) + parte(4, 4)) / 3, .37, .005), cerca(parte(1, 3) - parte(2, 3), .17, .005)

assert F(150 + 100 + 50, 1000) == F(3, 10) and F(60, 300) == F(1, 5) and F(3, 10) / 5 == F(6, 100) and F(800, 1000) / 5 == F(16, 100)

b = dict(A=40, B=30, C=20, D=10)
o = {("A", "B"): 36, ("A", "C"): 24, ("A", "D"): 12, ("B", "A"): 48, ("B", "C"): 24, ("B", "D"): 12, ("C", "A"): 48, ("C", "B"): 36, ("C", "D"): 30, ("D", "A"): 48, ("D", "B"): 36, ("D", "C"): 60}
# La gente que compra las dos es la misma contada desde cualquiera de las marcas.
assert all(b[i] * o[i, j] == b[j] * o[j, i] for i, j in o)
D = F(sum(o.values()), 12) / F(sum(b.values()), 4)
assert D == F(138, 100) and F(sum(o.values()), 12) == F(345, 10)
cerca(D * 10, 14, .3), cerca(30 / (D * 10), 2.2, .05), cerca(60 / (D * 20), 2.2, .05)
assert 196 * (.6 * .4 / 20) ** .5 > 20

assert F(90000, 50000) * 100 == 180 and 75 * 4 == 50 * 6 == 20 * 15 == 300 and 1 - F(6, 10) * F(7, 10) == F(58, 100)

w, E, P = (F(40, 100), F(25, 100), F(20, 100), F(15, 100)), (6.6, 6.2, 5.8, 4.5), (5.4, 5.6, 5.9, 5.3)
assert sum(w) == 1
cerca(sum(float(a) * (p - e) for a, e, p in zip(w, E, P)), -.49, 1e-9)
resta = lambda rp, re, r: ((rp + re) / 2 - r) / (1 - r)

assert F(4 * 200, 2) == 400
cerca((7.0 + 6.2) / 2 - (6.9 + 6.1) / 2, .1, 1e-9), cerca(.8 / .1, 8, 1e-9)
ordenes = [p for c in combinations(range(4), 2) for p in permutations(c)]
assert all(sum(p[l] == i for p in ordenes) == 3 for l in (0, 1) for i in range(4))

comprueba("elasticidad-precio", elast(10, 300, 8, 500), 15 * F(4, 3), 100 * desc(F(1, 4), F(1, 10)))
comprueba("kano", F(70, 200) * 100, F(90, 150) * 100)
comprueba("gasto-cliente", 100 * parte(2, 4), 100 * (parte(1, 1) + parte(2, 2)) / 2)
comprueba("presencia-tiendas", F(30, 120) * 100, F(5, 10) * 30)
comprueba("clientes-compartidos", F(14, 10) * 25, F(30, 24))
comprueba("presion-publicitaria", F(240000 * 100, 80000 * 60), 100 * (1 - F(5, 10) * F(8, 10)))
comprueba("brecha-servicio", 6.5 - 5.2, resta(.8, .8, .6))
comprueba("prueba-conceptos", F(5 * 150, 3), (7.4 + 6.8) / 2)
print("Capítulo 88: precio, Kano, gasto, presencia, clientes compartidos, campañas, brecha y conceptos, sin diferencias.")
