"""Capítulo 46: puntaje de propuestas, costo de un encargo, ruta crítica, varios criterios y control de calidad."""
import random
from fractions import Fraction as F
from itertools import product

from comun import cerca, comprueba

random.seed(46)
R = lambda a, b: F(random.randint(a, b))


# Puntaje: se califica cada concurso completo y se comparan los resultados con las fórmulas.
def concurso(ofertas, w):
    m = min(p for _, p in ofertas)
    return [w * t + (1 - w) * 100 * m / p for t, p in ofertas]
for _ in range(400):
    w, (ta, tb), pb = F(random.randint(30, 90), 100), (R(60, 100), R(60, 100)), R(50, 150)
    pa = pb + R(1, 80)
    a, b = concurso([(ta, pa), (tb, pb)], w)
    m = pb
    assert a - b == w * (ta - tb) - 100 * (1 - w) * m * (1 / pb - 1 / pa)
    c = concurso([(ta, pa), (tb, pb), (F(60), pb - R(1, 40))], w)
    assert c[0] - c[1] > a - b
    d = ta - tb  # b es la más barata: precio máximo con el que a todavía gana
    resto = 1 - w * d / (100 * (1 - w))
    if d > 0 and resto > 0:
        tope = m / resto
        assert concurso([(ta, tope), (tb, m)], w)[0] == concurso([(ta, tope), (tb, m)], w)[1]
        assert (a > b) == (pa < tope)
    x = w / (1 - w)  # un punto técnico menos y x puntos de precio más dejan igual el puntaje
    assert w * (ta - 1) + (1 - w) * (50 + x) == w * ta + (1 - w) * 50
A, B, Cc = (90, 120), (82, 90), (65, 60)
assert [float(v) for v in concurso([A, B], F(7, 10))] == [85.5, 87.4]
for v, e in zip(concurso([A, B, Cc], F(7, 10)), (78, 77.4, 75.5)):
    cerca(float(v), e)
assert all(max(range(len(o)), key=lambda i: concurso(o, F(8, 10))[i]) == 0 for o in ([A, B], [A, B, Cc]))
cerca(1 / .68, 1.47, .005), cerca(.7 / .3, 2.33, .005)

# Costo de un encargo.
dia = 96000 * 1.6 / (220 * .65)
cerca(dia, 1074, .5), cerca(40 * 1074 + 25000, 67960), cerca(67960 / .85, 79953, .5), cerca(6000 / 22, 273, .5), cerca(40 * 273, 10920)
cerca(1 / .8, 1.25), cerca(.2 / 1.2, .167, .001)


# Ruta crítica: todos los órdenes posibles, sin usar la palabra "cadena".
def plazo(D, N):
    fin = {}
    while len(fin) < len(D):
        for k in D:
            if k not in fin and all(n in fin for n in N[k]):
                fin[k] = max([fin[n] for n in N[k]], default=0) + D[k]
    return max(fin.values()), fin
D = dict(A=10, B=15, C=8, D=5, E=20, F=6, G=10)
N = dict(A="", B="A", C="A", D="C", E="BD", F="E", G="F")
total, fin = plazo(D, N)
assert (total, sum(D.values())) == (61, 74) and fin == dict(A=10, B=25, C=18, D=23, E=45, F=51, G=61)
def holgura(D, N, k):
    h = 0
    while plazo({**D, k: D[k] + h + 1}, N)[0] == plazo(D, N)[0]:
        h += 1
    return h
assert [holgura(D, N, k) for k in "ABCDEFG"] == [0, 0, 2, 2, 0, 0, 0]
assert plazo({**D, "C": 10, "D": 5}, N)[0] == 61 and plazo({**D, "C": 9, "D": 7}, N)[0] == 62  # la holgura es de las dos juntas
assert plazo({**D, "B": 11}, N)[0] == 59 and plazo({**D, "C": 5}, N)[0] == 61 and plazo({**D, "E": 17}, N)[0] == 58
D2, N2 = dict(A=5, B=12, C=7, D=6), dict(A="", B="A", C="A", D="BC")

# Varios criterios.
valor = lambda w, v: sum(a * b for a, b in zip(w, v))
for _ in range(300):
    k = random.randint(2, 5)
    w = [R(1, 9) for _ in range(k)]
    w = [x / sum(w) for x in w]
    v = [R(0, 60) for _ in range(k)]
    mejor = [x + R(0, 40) for x in v]
    assert valor(w, mejor) >= valor(w, v) and (mejor == v or valor(w, mejor) > valor(w, v))
    a, b, base = R(1, 40), R(1, 40), R(0, 50)
    x = b / (a + b)
    assert valor((x, 1 - x), (base + a, base)) == valor((x, 1 - x), (base, base + b))
    lo, hi, u, q = R(0, 50), R(60, 200), R(0, 50), w[0]
    nota = lambda t: 100 * (t - lo) / (hi - lo)
    assert q * nota(u + 1) - q * nota(u) == 100 * q / (hi - lo)
T, Be, Tr = (100, 20), (40, 90), (30, 60)
assert [valor((F(1, 2),) * 2, v) for v in (T, Be, Tr)] == [60, 65, 45] and [valor((F(3, 5), F(2, 5)), v) for v in (T, Be, Tr)] == [68, 60, 42]
cerca(70 / 130, .54, .005), cerca(100 / 180, .56, .005), cerca(.5 * 100 / 700, .071, .0005)
w = (F(5, 9), F(4, 9))
cerca(float(valor(w, T)), 64, .5), cerca(float(valor(w, Be)), 62, .5)
# Una opción muy mala estira la escala y cambia el orden de las dos primeras.
def orden(datos):
    lo, hi = [min(c) for c in zip(*datos)], [max(c) for c in zip(*datos)]
    v = [sum(F(1, 2) * 100 * F(x - a, b - a) for x, a, b in zip(d, lo, hi)) for d in datos]
    return v[0] > v[1]
assert orden([(900, 3), (600, 5), (500, 1)]) != orden([(900, 3), (600, 5), (500, 1), (10, 1)])

# Control de calidad: cien errores por cada combinación, uno por uno.
pasan = lambda a, b: F(sum(not x and not y for x, y in product([i < a for i in range(10)], [i < b for i in range(10)])), 100)
assert pasan(7, 6) == F(12, 100) and 25 * pasan(7, 6) == 3
cerca(377 / 905, .42, .005), cerca(940 / 2523, .37, .005)
assert 3 + 4 + 5 == 12

comprueba("puntaje-propuesta", float(concurso([(85, 100), (50, 80)], F(4, 5))[0]), .6 / .4, 100 / .8)
comprueba("costo-encargo", 60 / .75, 90000 * 1.5 / 150)
comprueba("ruta-critica", plazo(D2, N2)[0], holgura(D2, N2, "C"))
comprueba("criterios-multiples", valor((.5, .3, .2), (60, 80, 100)), 20 / 50, 60 / 200)
comprueba("usuarios-estudio", (24 - 9) / 24)
comprueba("control-calidad", float(pasan(5, 8)))
comprueba("resumen-ejecutivo", 9 / 12)
comprueba("presion-resultados", 6 / 15)
print("Capítulo 46: puntajes, costos, ruta crítica y varios criterios, sin diferencias.")
