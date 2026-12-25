"""Capítulo 100: grupos al azar, posestratos, vecinos del sistemático, primera unidad por tamaño, mapa, selección controlada, partes del efecto de diseño y unidades seguras."""
from itertools import combinations, permutations, product
from math import comb
from comun import *  # noqa: F403


def particiones(N, tam):
    """Todas las maneras ordenadas de repartir N unidades en grupos de los tamaños dados."""
    def va(quedan, t):
        if not t:
            yield ()
            return
        for g in combinations(quedan, t[0]):
            for r in va([i for i in quedan if i not in g], t[1:]):
                yield (g,) + r
    return list(va(list(range(N)), tam))


def grupos(x, y, tam):
    """Promedio, varianza y promedio de la varianza estimada, con todos los grupos y todos los sorteos."""
    N, X, Y = len(x), sum(x), sum(y)
    p, z = [F(a, X) for a in x], [F(b * X, a) for a, b in zip(x, y)]
    c = F(sum(t * t for t in tam) - N, N * N - sum(t * t for t in tam))
    m = v = e = F(0)
    part = particiones(N, tam)
    for g in part:
        P = [sum(p[i] for i in h) for h in g]
        for s in product(*g):
            pr = F(1, len(part))
            for i, q in zip(s, P):
                pr *= p[i] / q
            T = sum(q * z[i] for i, q in zip(s, P))
            m, v = m + pr * T, v + pr * (T - Y) ** 2
            e += pr * c * sum(q * (z[i] - T) ** 2 for i, q in zip(s, P))
    V = F(sum(t * t for t in tam) - N, N * (N - 1)) * sum(a * (b - Y) ** 2 for a, b in zip(p, z))
    pares = sum(p[i] * p[j] * (z[i] - z[j]) ** 2 for i, j in combinations(range(N), 2))
    assert m == Y and v == V == e and pares == sum(a * (b - Y) ** 2 for a, b in zip(p, z))
    return V


mx, my = (10, 20, 30, 40), (30, 40, 90, 140)
assert grupos(mx, my, (2, 2)) == 1000
for x, y, t in (((3, 5, 7, 2, 4), (6, 1, 9, 4, 4), (3, 2)), ((3, 5, 7, 2, 4), (6, 1, 9, 4, 4), (2, 2, 1)), ((1, 2, 3, 4, 5, 6), (2, 3, 7, 8, 8, 15), (2, 2, 2))):
    grupos(x, y, t)
simple = 16 * (1 - F(1, 2)) * S2([F(k) for k in my]) / 2
cerca(simple, 10267, .5), cerca(sqrt(simple), 101, .5), cerca(sqrt(1000), 31.6, .05), cerca(sqrt(1500), 38.7, .05)
assert F(3000, 2) * F(4 - 2, 4 - 1) == 1000
assert [F(b * 100, a) for a, b in zip(mx, my)] == [300, 200, 300, 350]
z4, p4 = (300, 200, 300, 350), [F(k, 10) for k in (1, 2, 3, 4)]
pares = [p4[i] * p4[j] * (z4[i] - z4[j]) ** 2 for i, j in combinations(range(4), 2)]
assert pares == [200, 0, 100, 600, 1800, 300] and sum(pares) == 3000
assert F(3, 10) * 200 + F(7, 10) * 350 == 305
ve = F(4, 8) * (F(3, 10) * 105 ** 2 + F(7, 10) * 45 ** 2)
assert ve == F(4725, 2)
cerca(sqrt(ve), 48.6, .05)
assert F(1, 3) * 90 + F(2, 3) * 60 == 70

# Posestratos: con todas las muestras de una población chica, la aproximación queda cerca.
W, S = (F(6, 10), F(4, 10)), (400, 400)
dentro = lambda n: sum(w * s for w, s in zip(W, S)) / F(n)
extra = lambda n: sum((1 - w) * s for w, s in zip(W, S)) / F(n * n)
assert dentro(100) == 4 and extra(100) == F(4, 100) and dentro(10) == 40 and extra(10) == 4
assert W[0] * W[1] * 50 ** 2 == 600 and F(1000, 100) == 10
cerca(sqrt(10), 3.16, .005), cerca(sqrt(4.04), 2.01, .005)
assert F(45, 100) * 50 + F(55, 100) * 100 == F(155, 2) and W[0] * 50 + W[1] * 100 == 70
# E(1/n_h) con n_h binomial (condicionado a que haya alguien) se acerca a 1/(nW) + (1-W)/(n²W²).
for n, w in ((100, .6), (100, .4), (200, .1)):
    p = [comb(n, k) * w ** k * (1 - w) ** (n - k) for k in range(n + 1)]
    cerca(sum(q / k for k, q in enumerate(p) if k) / (1 - p[0]), 1 / (n * w) + (1 - w) / (n * w) ** 2, .02 / (n * w))

# Vecinos.
def vecinos(y):
    return F(sum((b - a) ** 2 for a, b in zip(y, y[1:])), 2 * (len(y) - 1))
cu = [F(k) for k in (10, 12, 15, 17, 20, 22)]
assert vecinos(cu) == 3 and S2(cu) == F(212, 10)
cerca(sqrt(vecinos(cu) / 6), .71, .005), cerca(sqrt(S2(cu) / 6), 1.88, .005)
for y in ((1, 4, 2, 8), (3, 3, 5, 9, 1)):  # en orden al azar, en promedio es S²
    y = [F(k) for k in y]
    o = list(permutations(y))
    assert sum(vecinos(k) for k in o) / len(o) == S2(y)

# Primera unidad por tamaño.
hx, hy = (1, 2, 3, 6), (5, 6, 7, 6)
P2 = {s: F(sum(hx[i] for i in s), sum(hx) * comb(3, 1)) for s in muestras(4, 2)}
for s, q in P2.items():
    a, b = s
    assert q == F(hx[a], 12) * F(1, 3) + F(hx[b], 12) * F(1, 3)
B = {s: F(sum(hy[i] for i in s), sum(hx[i] for i in s)) for s in P2}
assert sum(P2.values()) == 1 and sum(q * B[s] for s, q in P2.items()) == 2
ecm = sum(q * (B[s] - 2) ** 2 for s, q in P2.items())
ecm0 = sum((b - 2) ** 2 for b in B.values()) / 6
print("Midzuno: EE", float(ecm) ** .5, "simple: sesgo", float(sum(B.values()) / 6 - 2), "raíz del ECM", float(ecm0) ** .5)
for n in (2, 3, 4):
    x, y = (2, 3, 5, 7, 9), (4, 1, 8, 8, 30)
    q = {s: F(sum(x[i] for i in s), 26 * comb(4, n - 1)) for s in muestras(5, n)}
    assert sum(q.values()) == 1 and sum(v * F(sum(y[i] for i in s), sum(x[i] for i in s)) for s, v in q.items()) == F(51, 26)
    for i in range(5):
        assert sum(v for s, v in q.items() if i in s) == F(x[i], 26) + (1 - F(x[i], 26)) * F(n - 1, 4)

# Mapa.
def reparto(c, pi):
    v = [k * pi for k in c]
    return sum((a - 1) ** 2 for a in v) / len(c)
assert reparto((4, 4, 4), F(1, 4)) == 0 and reparto((8, 2, 2), F(1, 4)) == F(1, 2)
def par(a, b):
    """Local pivotal: los dos resultados y su probabilidad; el promedio de cada una se conserva."""
    s = a + b
    r = [((s, F(0)), a / s), ((F(0), s), b / s)] if s < 1 else [((F(1), s - 1), (1 - b) / (2 - s)), ((s - 1, F(1)), (1 - a) / (2 - s))]
    assert sum(q for _, q in r) == 1 and all(sum(q * u[i] for u, q in r) == (a, b)[i] for i in (0, 1))
    return r
for i, j in product(range(1, 10), repeat=2):
    par(F(i, 10), F(j, 10))
assert par(F(1, 4), F(1, 4))[0] == ((F(1, 2), 0), F(1, 2)) and par(F(6, 10), F(7, 10))[0] == ((1, F(3, 10)), F(3, 7))

# Selección controlada.
A = [[F(k, 10) for k in f] for f in ((5, 3, 2), (3, 4, 3), (2, 3, 5))]
T = {(0, 1, 2): F(2, 10), (1, 0, 2): F(3, 10), (0, 2, 1): F(3, 10), (2, 1, 0): F(2, 10)}
assert sum(T.values()) == 1 and all(sum(q for t, q in T.items() if t[i] == j) == A[i][j] for i in range(3) for j in range(3))
todas = sum(A[0][t[0]] * A[1][t[1]] * A[2][t[2]] for t in permutations(range(3)))
mismo = sum(A[0][j] * A[1][j] * A[2][j] for j in range(3))
assert todas == F(242, 1000) and mismo == F(96, 1000)

# Partes del efecto de diseño.
de = lambda dp, b, r: dp * (1 + (b - 1) * r)
cerca(de(1.25, 13, .05), 2, 1e-9), cerca(de(1.25, 5, .05), 1.5, 1e-9)
assert 800 * 2 == 1600 and 800 * 1.5 == 1200 and 1200 / 5 == 240 and round(1600 / 13) == 123

# Unidades seguras.
camas = (500, 120, 100, 90, 80, 60, 50)
assert sum(camas) == 1000 and F(3 * 500, 1000) == F(3, 2)
r = [F(2 * k, 500) for k in camas[1:]]
assert sum(r) == 2 and r == [F(k, 100) for k in (48, 40, 36, 32, 24, 20)]

comprueba("grupos-azar", 12 * F(4, 10) / F(5, 100) + 30 * F(6, 10) / F(15, 100), F(9 + 9 + 9 - 9, 9 * 8) * 800, 100 * F(10 - 1, 100 - 1))
comprueba("posestratos", F(60, 50), F(3, 10) * 40 + F(7, 10) * 60)
comprueba("vecinos-sistematico", vecinos([F(k) for k in (4, 6, 5, 9)]), sqrt(F(18, 200)))
comprueba("primera-tamano", F(4 + 6, 20 * 4), F(30, 100) + F(70, 100) * F(1, 7))
comprueba("muestra-mapa", reparto((9, 5, 4, 2), F(1, 5)), F(6, 10))
comprueba("seleccion-controlada", F(35, 100) + F(15, 100), 3 - 1 - F(4, 10))
comprueba("partes-diseno", F(12, 10) * (1 + 9 * F(5, 100)), 1000 * F(15, 10) * F(14, 10))
comprueba("unidades-seguras", F(2 * 90, 500), 900 + 200 / F(4, 10) + 110 / F(2, 10))
print("Capítulo 100: grupos, posestratos, vecinos, tamaño, mapa, selección, partes y unidades seguras, sin diferencias.")
