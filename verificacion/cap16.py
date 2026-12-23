"""Capítulo 16: ángulos, proyección, sistemas, inversa, núcleo y varianza de combinaciones."""
import random

from comun import *  # noqa: F403

random.seed(16)
pun = lambda a, b: sum((x * y for x, y in zip(a, b)), F(0))
tr = lambda A: [list(c) for c in zip(*A)]
mm = lambda A, B: [[pun(r, c) for c in zip(*B)] for r in A]
por = lambda A, v: [pun(r, v) for r in A]
fr = lambda A: [[F(x) for x in r] for r in A]


def reduce_(A):
    """Escalera reducida exacta. Devuelve la matriz y las columnas con pivote."""
    A, piv, i = fr(A), [], 0
    for j in range(len(A[0])):
        k = next((q for q in range(i, len(A)) if A[q][j]), None)
        if k is None:
            continue
        A[i], A[k] = A[k], A[i]
        A[i] = [x / A[i][j] for x in A[i]]
        for q in range(len(A)):
            if q != i:
                A[q] = [x - A[q][j] * y for x, y in zip(A[q], A[i])]
        piv.append(j)
        i += 1
        if i == len(A):
            break
    return A, piv


rango = lambda A: len(reduce_(A)[1])


def resuelve(A, b):
    R, p = reduce_([list(r) + [x] for r, x in zip(A, b)])
    assert p == list(range(len(A)))
    return [r[-1] for r in R[:len(A)]]


def inversa(A):
    n = len(A)
    return [r[n:] for r in reduce_([list(r) + [int(i == j) for j in range(n)] for i, r in enumerate(A)])[0]]


def ajusta(X, y):
    return resuelve(mm(tr(X), X), por(tr(X), y))


# Ángulos.
u, v = [-1, 0, 1], [-2, -1, 3]
assert (pun(u, v), pun(u, u), pun(v, v)) == (5, 2, 14)
r = 5 / sqrt(28)
cerca(r, .945, .0005), cerca(math.degrees(math.acos(r)), 19, .2), cerca(6 / (3 * sqrt(8)), .707, .001), cerca(math.cos(math.radians(30)), .866, .0005)
assert pun([-1, 0, 1], [1, 0, 1]) == 0

# Los tres hogares.
X, y = [[1, 1], [1, 2], [1, 3]], [6, 6, 12]
b = ajusta(X, y)
assert b == [2, 3] and mm(tr(X), X) == [[3, 6], [6, 14]] and por(tr(X), y) == [24, 54]
sce = lambda a, c, y: sum((q - a - c * (i + 1)) ** 2 for i, q in enumerate(y))
assert [sce(*z, y) for z in ((8, 0), (6, 1), (0, 4), (2, 3))] == [24, 14, 8, 6]
assert (5 - 7) ** 2 + 0 + (11 - 9) ** 2 == 8 and sce(0, 4, [6, 6, 12]) > 6
assert ajusta(X, [6, 4, 8]) == [4, 1] and pun([1, 1, 1], [2, -1, -1]) == 0 and pun([1, 2, 3], [2, -1, -1]) == -3
W = [1, 1, 2]
bw = resuelve([[sum(w * a[i] * a[j] for w, a in zip(W, X)) for j in (0, 1)] for i in (0, 1)], [sum(w * a[i] * q for w, a, q in zip(W, X, y)) for i in (0, 1)])
cerca(bw[0], 1.64, .005), cerca(bw[1], 3.27, .005)
for _ in range(60):  # la proyección gana a cualquier otra receta y cumple Pitágoras
    X_ = [[1, random.randint(-4, 4), random.randint(-4, 4)] for _ in range(6)]
    if rango(X_) < 3:
        continue
    y_ = [F(random.randint(-9, 9)) for _ in range(6)]
    b_, c_ = ajusta(X_, y_), [F(random.randint(-3, 3)) for _ in range(3)]
    f = por(X_, b_)
    e = [p - q for p, q in zip(y_, f)]
    assert por(tr(X_), e) == [0, 0, 0]
    dif = [p - q for p, q in zip(f, por(X_, c_))]
    assert sum((p - q) ** 2 for p, q in zip(y_, por(X_, c_))) == pun(e, e) + pun(dif, dif)
    m = media(y_)
    assert sum((q - m) ** 2 for q in y_) == sum((q - m) ** 2 for q in f) + pun(e, e)
    H = mm(mm(X_, inversa(mm(tr(X_), X_))), tr(X_))
    assert mm(H, H) == H and sum(H[i][i] for i in range(6)) == 3 and por(H, y_) == f
    # Gauss-Markov: cualquier otra combinación sin sesgo es más larga.
    q = [F(0), F(1), F(0)]
    c0 = por(X_, por(inversa(mm(tr(X_), X_)), q))
    z = [F(random.randint(-3, 3)) for _ in range(6)]
    d = [a - s for a, s in zip(z, por(H, z))]
    c = [a + s for a, s in zip(c0, d)]
    assert por(tr(X_), c) == q and pun(c, c) == pun(c0, c0) + pun(d, d)
H = mm(mm(X, inversa(mm(tr(X), X))), tr(X))
assert [H[i][i] for i in range(3)] == [F(5, 6), F(1, 3), F(5, 6)]

# Rango y recetas que no son únicas.
N = [[1, 1, 0], [1, 1, 0], [1, 0, 1]]
assert rango(N) == 2 and rango([[1, 1, 0], [1, 1, 1], [1, 0, 1]]) == 3
for z in ((12, 0, 8), (0, 12, 20), (20, -8, 0), (5, 7, 15)):
    assert por(N, z) == [12, 12, 20]
assert sum((p - q) ** 2 for p, q in zip((10, 14, 20), (12, 12, 20))) == 8
assert rango([[1, 2, 3], [1, 1, 1], [3, 5, 7]]) == 2
dist = [[1] + [int(d == k) for k in range(4)] for d in range(4) for _ in (0, 1)]
for r_, f_, e_ in ((.5, 1.33, 1.15), (.9, 5.26, 2.29), (.99, 50.3, 7.09)):
    cerca(1 / (1 - r_ ** 2), f_, .05), cerca(sqrt(1 / (1 - r_ ** 2)), e_, .006)

# Los pesos de la encuesta.
A = [[100, 60, 30], [60, 60, 20], [30, 20, 30]]
assert resuelve(A, [0, -60, 120]) == [0, -3, 6]
w = {(0, 0): 9, (0, 1): 15, (1, 0): 6, (1, 1): 12}
n = {(0, 0): 30, (0, 1): 10, (1, 0): 40, (1, 1): 20}
t = lambda f: sum(w[k] * n[k] for k in w if f(k))
assert (t(lambda k: True), t(lambda k: k[0]), t(lambda k: k[1])) == (900, 480, 390)
assert (9 * 60, 9 * 30, F(60) - F(6, 10) * 60, 6 - F(6, 10) * 6) == (540, 270, 24, F(12, 5)) and 2 - F(6, 10) * 3 == F(1, 5) and 3 - F(3, 10) * 3 == F(21, 10) and 2 - F(3, 10) * 6 == F(1, 5)

assert inversa([[3, 6], [6, 14]]) == [[F(14, 6), -1], [-1, F(1, 2)]]
for _ in range(40):
    A, B = fr([[random.randint(-4, 4) for _ in range(2)] for _ in range(2)]), fr([[random.randint(-4, 4) for _ in range(2)] for _ in range(2)])
    if rango(A) == rango(B) == 2:
        assert inversa(mm(A, B)) == mm(inversa(B), inversa(A))

# Núcleo: más incógnitas que condiciones, y cuántas direcciones quedan.
for _ in range(60):
    k, m = random.randint(1, 4), random.randint(2, 7)
    A = [[random.randint(-3, 3) for _ in range(m)] for _ in range(k)]
    R, piv = reduce_(A)
    libres, dirs = [j for j in range(m) if j not in piv], []
    for j in libres:
        q = [F(int(i == j)) for i in range(m)]
        for i, p in enumerate(piv):
            q[p] = -R[i][j]
        assert not any(por(A, q))
        dirs.append(q)
    assert len(dirs) == m - rango(A) == m - rango(tr(A)) and (m <= k or dirs) and (not dirs or rango(dirs) == len(dirs))
assert por([[1, 1, 1], [1, 2, 4]], [2, -3, 1]) == [0, 0] and por([[1, 1, 1], [2, 3, 5]], [2, -3, 1]) == [0, 0]
assert por([[1, 1, 1], [2, 3, 5]], [3, -2, 0]) == [1, 0]
# La caminata exacta desde (2/3, 2/3, 2/3): cada muestra sale con probabilidad 1/3 (promedio sobre las tres direcciones de partida).
def fin(p):
    lib = [i for i in range(3) if p[i] not in (0, 1)]
    if not lib:
        return {tuple(p): F(1)}
    s = {}
    pares = [(i, j) for i in lib for j in lib if i < j]
    for i, j in pares:
        a, b_ = min(1 - p[i], p[j]), min(p[i], 1 - p[j])
        for g, pr in ((a, b_ / (a + b_)), (-b_, a / (a + b_))):
            q = list(p); q[i] += g; q[j] -= g
            for k, v_ in fin(q).items():
                s[k] = s.get(k, F(0)) + v_ * pr / len(pares)
    return s
assert set(fin([F(2, 3)] * 3).items()) == {((1, 1, 0), F(1, 3)), ((1, 0, 1), F(1, 3)), ((0, 1, 1), F(1, 3))}
reg = [[1] * 30, [random.randint(50, 150) for _ in range(30)]] + [[int(i % 3 == g) for i in range(30)] for g in range(3)]

S = [[5, 3], [3, 5]]
Q = lambda a, S: pun(a, por(S, a))
assert (Q([1, 1], S), Q([1, -1], S), Q([F(1, 2)] * 2, S)) == (16, 4, 4) and Q([1, -1], [[4, 7], [7, 9]]) == -1
d2 = (.24 + .2275 + 2 * .14) / 1000
cerca(d2, .000748, 1e-6), cerca(sqrt(d2), .027, .0004), cerca(1.96 * sqrt(d2), .054, .0005), cerca(1.96 * sqrt(.24 / 1000), .0304, .0003)

comprueba("punto", 8 - 3 - 2, math.degrees(math.acos(.5)), 9 + 16 + 12)
comprueba("perpendicular", 10, sqrt(169))
comprueba("proyeccion", 1, F(2, 8), 4)
comprueba("rango", rango(dist), 20 - 5)
comprueba("sistemas", 3, 15, 30 * 9 + 10 * 15)
comprueba("inversa", .3, sqrt(1 / (1 - .64)))
comprueba("nucleo", -4, 30 - rango(reg), 26 - 25)
comprueba("var-combinacion", Q([2, -1], S), Q([1, 1, 1], [[4, 1, 1], [1, 4, 1], [1, 1, 4]]), sqrt(4 + 4 - 6))
comprueba("regresion-sombra", 45, 5 / 50)
# Los números que aparecen en las notas a mano.
cerca(5 / (sqrt(2) * sqrt(14)), .945, .0005), cerca(6 / (3 * 4), .5)
assert 540 - 480 == 60 and 390 - 270 == 120 and 9 + 0 - 3 + 6 == 12 and 12 + 8 == 0 + 20 == 20 + 0
assert [F(2, 3) + F(1, 3) * u for u in (1, -1, 0)] == [1, F(1, 3), F(2, 3)] and 2 * 2 - 3 * 3 + 1 * 5 == 0
assert F(-6 * 24 + 3 * 54, 6) == 3 and F(3, 4 * 3 - 1 * 2) == F(3, 10) and 1 * 1 + 1 * 3 == 2 * 2
assert 2 ** 2 * 5 + 1 * 5 - 2 * 2 * 3 == 13 and 5 + 5 - 2 * 3 == 4 and 5 ** 2 + 12 ** 2 == 169
print("Capítulo 16: proyección, sistemas y varianzas, sin diferencias.")
