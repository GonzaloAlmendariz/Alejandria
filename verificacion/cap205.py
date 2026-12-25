"""Capítulo 205: reparto de recursos limitados."""
from fractions import Fraction as F
from itertools import combinations, permutations
from math import factorial, floor

from comun import *  # noqa: F403


def esquinas(lims):
    """Cruces de dos límites a·x + b·y <= c que cumplen todos."""
    lims = [*lims, (-1, 0, 0), (0, -1, 0)]
    puntos = set()
    for (a, b, c), (d, e, f) in combinations(lims, 2):
        det = a * e - b * d
        if det:
            p = (F(c * e - b * f, det), F(a * f - c * d, det))
            if all(u * p[0] + v * p[1] <= w for u, v, w in lims):
                puntos.add(p)
    return puntos


def mejor(obj, lims):
    return max((obj[0] * x + obj[1] * y, x, y) for x, y in esquinas(lims))


# Programación lineal
base = [(2, 1, 100), (1, 2, 110), (1, 0, 45)]
assert {(int(x), int(y)): 30 * x + 20 * y for x, y in esquinas(base)} == {(0, 0): 0, (45, 0): 1350, (45, 10): 1550, (30, 40): 1700, (0, 55): 1100}
assert 30 * F(45, 2) + 20 * F(65, 2) == 1325 == F(1550 + 1100, 2)
r = mejor((50, 30), [(3, 1, 60), (1, 1, 30)])
assert r == (1200, 15, 15)
comprueba("reparto-lineal", r[1], max(4 * x + 5 * y for x, y in ((0, 0), (10, 0), (8, 6), (0, 9))))

# Precio sombra
a, b = F(40, 3), F(10, 3)
assert 2 * a + b == 30 and a + 2 * b == 20 and 100 * a + 110 * b == 1700


def horas(h):
    return mejor((30, 20), [(2, 1, h), (1, 2, 110), (1, 0, 45)])


assert horas(101)[0] - 1700 == a
cerca(horas(101)[1], 30.67, 0.005)
cerca(horas(101)[2], 39.67, 0.005)
assert horas(55)[0] == 1100 and horas(56)[0] - 1100 == a and 1100 - horas(54)[0] == 20
assert horas(F(245, 2))[:2] == (2000, 45) and horas(130)[0] == 2000
assert mejor((30, 20), [(2, 1, 100), (1, 2, 111), (1, 0, 45)])[0] - 1700 == b
cerca(40 / a, 3, 1e-9)
cerca(25 / b, 7.5, 1e-9)
comprueba("precio-sombra", F(60, 8), F(25 * 30), F(3 * 10))


# Orden de atención
def fines(p):
    return [sum(p[:i + 1]) for i in range(len(p))]


p = (30, 5, 15, 10)
assert fines(p) == [30, 35, 50, 60] and sum(fines(p)) / 4 == 43.75
opt = min(permutations(p), key=lambda q: sum(fines(q)))
assert opt == (5, 10, 15, 30) and sum(fines(opt)) / 4 == 27.5
cerca(1 - 27.5 / 43.75, 0.37, 0.005)
assert sum(fines((5, 30, 15, 10))) - sum(fines(p)) == -25
assert 3 * 1 + 8 * 5 == 43 and 8 * 4 + 3 * 5 == 47
comprueba("orden-atencion", F(min(sum(fines(q)) for q in permutations((20, 5, 10))), 3), 25 - 10)

# Envío desde almacenes: se prueban todos los repartos enteros
norte, sur = (4, 6, 9), (5, 3, 4)
pide = (30, 40, 30)
costos = {}
for i in range(31):
    for j in range(41):
        for k in range(31):
            if i + j + k <= 60 and 100 - i - j - k <= 50:
                n = (i, j, k)
                costos[n] = sum(x * c + (d - x) * e for x, c, d, e in zip(n, norte, pide, sur))
assert min(costos.values()) == 420 and min(costos, key=costos.get) == (30, 20, 0) and costos[30, 0, 20] == 460
comprueba("reparto-bodegas", 25 * min(9 - 7, 10 - 4), 300 - 260)


# Asignación
def asigna(m):
    return min((sum(m[i][j] for i, j in enumerate(q)), q) for q in permutations(range(len(m))))


assert asigna([[4, 6, 9], [3, 8, 7], [5, 9, 10]]) == (18, (1, 2, 0)) and 3 + 6 + 10 == 19
assert factorial(3) == 6 and factorial(10) == 3628800
comprueba("asignar-tareas", asigna([[1, 2], [2, 10]])[0], factorial(5))

# Turnos
d = [6, 5, 5, 6, 8, 9, 7]
empieza = [1, 2, 0, 5, 0, 2, 0]
hay = [sum(empieza[(i - k) % 7] for k in range(5)) for i in range(7)]
assert hay == [8, 5, 5, 8, 8, 9, 7] and all(x >= y for x, y in zip(hay, d))
assert sum(d) == 46 and sum(empieza) == 10 and sum(hay) - sum(d) == 4 and -(-46 // 5) == 10
assert 6 * 2 + 12 == 24 and -(-24 // 5) == 5
comprueba("turnos-personal", -(-63 // 5), 2 * 3 * 7 // 6)

# Enteros
assert mejor((5, 4), [(60, 40, 240), (1, 2, 6)]) == (21, 3, F(3, 2))
ent = max((5 * x + 4 * y, x, y) for x in range(7) for y in range(7) if 60 * x + 40 * y <= 240 and x + 2 * y <= 6)
assert ent == (20, 4, 0) and 60 * 3 + 40 * 2 == 260 and 5 * 3 + 4 == 19
comprueba("solucion-entera", floor(47.8), -(-186 // 45))

# Ubicación
pos, gente = (0, 20, 45, 60, 80), (10, 4, 6, 3, 8)
tabla = {(14, 37.7, 80), (20, 30.6, 60), (13, 28.2, 45), (17, 32.6, 60), (11, 42.3, 80)}
hecha = set()
for c in pos:
    v = [abs(c - q) for q in pos]
    hecha.add((sum(g for g, t in zip(gente, v) if t <= 30), round(sum(g * t for g, t in zip(gente, v)) / 31, 1), max(v)))
assert hecha == tabla
dos = {q: sum(g for g, t in zip(gente, pos) if min(abs(t - c) for c in q) <= 30) for q in combinations(pos, 2)}
assert dos[20, 60] == dos[0, 60] == 31 == sum(gente)
comprueba("cubrir-zonas", F(1800, 24), F(3000 * 10 + 1000 * 50, 4000))

# Rutas
assert factorial(5) // 2 == 60 and factorial(10) // 2 == 1814400


def mide(o):
    o = (0, *o, 0)
    return sum(abs(x - y) for x, y in zip(o, o[1:]))


assert mide((2, -3, 7, -12)) == 48 and mide((2, 7, -3, -12)) == 38 == min(map(mide, permutations((2, -3, 7, -12))))
comprueba("ruta-corta", factorial(6) // 2, 52 - 17 + 11)

# Varios objetivos
P = dict(A=(900, 100), B=(850, 250), C=(700, 300), D=(650, 450), E=(400, 500), F=(380, 420))


def quedan(q):
    return {k for k, v in q.items() if not any(w[0] >= v[0] and w[1] >= v[1] and w != v for w in q.values())}


assert quedan(P) == set("ABCDE")
gana = {max(P, key=lambda k: (1 - F(i, 1000)) * P[k][0] + F(i, 1000) * P[k][1]) for i in range(1001)}
assert gana == set("ABDE")
comprueba("varios-objetivos", F(500 - 440, 110 - 80), len(quedan(dict(P=(-10, 60), Q=(-12, 58), R=(-15, 80), S=(-20, 80)))))

# Eficiencia: la línea de Norte (80, 20) a Sur (40, 80)
for x, y, e in ((60, 30, 0.86), (30, 30, 0.54)):
    k = F(140) / (y + F(3, 2) * x)
    cerca(1 / k, e, 0.005)
assert F(4, 10) * 80 + F(6, 10) * 40 == 56 == F(4, 10) * 20 + F(6, 10) * 80
comprueba("eficiencia-relativa", F(100 * 120, 8 * 20), F(400 * 100, 80))


# Restos mayores
def restos(g, n):
    q = [F(n * x, sum(g)) for x in g]
    r = [floor(x) for x in q]
    for i in sorted(range(len(g)), key=lambda i: r[i] - q[i])[:n - sum(r)]:
        r[i] += 1
    return r


assert restos((6, 6, 2), 10) == [4, 4, 2] and restos((6, 6, 2), 11) == [5, 5, 1]
for v, w in ((F(60, 14), 4.29), (F(20, 14), 1.43), (F(66, 14), 4.71), (F(22, 14), 1.57)):
    cerca(v, w, 0.005)
comprueba("reparto-restos", F(36 * 25, 200), restos((36, 23, 41), 10)[0])

# Equidad
h = F(300, 9)
assert 6 * h == 3 * (100 - h) == 200
cerca(1 - F(400, 600), 0.33, 0.005)
assert 1 - F(450, 600) == F(1, 4)
cerca(1 - F(4 * 2, 9), 0.11, 0.005)
cerca(1 - F(4 * 5, 36), 0.44, 0.005)
comprueba("reparto-justo", F(3 * 80, 8), F(100 * (320 - 240), 320))
