"""Capítulo 15: largos, combinaciones, matrices, productos y áreas."""
import random

from comun import *  # noqa: F403

random.seed(15)
por = lambda A, v: [sum(a * b for a, b in zip(r, v)) for r in A]
mm = lambda A, B: [[sum(r[k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for r in A]
tr = lambda A: [list(c) for c in zip(*A)]
det = lambda A: A[0][0] * A[1][1] - A[0][1] * A[1][0]
al = lambda f, c: [[F(random.randint(-5, 5)) for _ in range(c)] for _ in range(f)]

for x in ([1, 2, 3], [1, 2, 6], [2, 4, 9], [5, 0, 7, 1, 1]):
    x = [F(v) for v in x]
    n, m = len(x), media(x)
    assert sum(v * v for v in x) == n * m * m + (n - 1) * S2(x)
assert (S2([F(1), F(2), F(6)]), 1 + 4 + 36, 3 * 9) == (7, 41, 27)
cerca(sqrt(41), 6.40, .005)

# La receta única para llegar a un punto.
for _ in range(60):
    u, v, p = al(3, 2)
    D = u[0] * v[1] - v[0] * u[1]
    if D:
        a, b = (p[0] * v[1] - v[0] * p[1]) / D, (u[0] * p[1] - p[0] * u[1]) / D
        assert [a * u[i] + b * v[i] for i in (0, 1)] == p
assert por([[2, -1], [1, 1]], [F(1), F(3, 2)]) == [F(1, 2), F(5, 2)]
for a, b in ((2, 3), (8, 0), (-1, 4)):
    p = [a + b * k for k in (1, 2, 3)]
    assert p[0] - 2 * p[1] + p[2] == 0
assert (6 - 12 + 12, 5 - 16 + 12) == (6, 1)

# Linealidad, producto, transpuesta y determinante.
for _ in range(60):
    A, B, C_ = al(2, 2), al(2, 2), al(2, 2)
    u, v = al(2, 2)
    assert por(A, [a + b for a, b in zip(u, v)]) == [a + b for a, b in zip(por(A, u), por(A, v))]
    assert por(mm(A, B), v) == por(A, por(B, v)) and mm(mm(A, B), C_) == mm(A, mm(B, C_))
    assert tr(mm(A, B)) == mm(tr(B), tr(A)) and det(mm(A, B)) == det(A) * det(B)
    a, b, c, d = [F(random.randint(1, 9)) for _ in range(4)]
    assert (a + b) * (c + d) - a * c - b * d - 2 * b * c == a * d - b * c
    # Área del paralelogramo por sus esquinas.
    q = [(0, 0), (a, c), (a + b, c + d), (b, d)]
    assert sum(q[i][0] * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * q[i][1] for i in range(4)) / 2 == a * d - b * c
assert por([[2, -1], [1, 1]], [3, 2]) == [4, 5]
X, y = [[1, 1], [1, 2], [1, 3]], [[1], [2], [6]]
assert por(X, [2, 3]) == [5, 8, 11] and mm(tr(X), X) == [[3, 6], [6, 14]] and mm(tr(X), y) == [[9], [23]]
G, I = [[0, -1], [1, 0]], [[1, 1], [0, 1]]
assert mm(G, I) == [[0, -1], [1, 1]] and mm(I, G) == [[1, -1], [1, 0]]
assert mm([[2, 1], [0, 3]], [[1, 4], [5, -2]])[0][1] == 6 and mm([[1, 4], [5, -2]], [[2, 1], [0, 3]])[0][1] == 13
cerca(2 * 1.5 - .5 * .5, 2.75), cerca(2.5 * 2 - 2.25, 2.75), cerca(25 * (1 - .36), 16), cerca(25 * (1 - .99 ** 2), .5, .01)
assert por([[2, 1], [2, -1]], [1, 1]) == [3, 1] and por([[2, 1], [2, -1]], [1, -1]) == [1, 3]

comprueba("dos-maneras", sqrt(9 + 16 + 144), S2([F(2), F(4), F(9)]), F(500 - 5 * 64, 4))
comprueba("combinacion", 3 - 8, F(10 + 4, 2), 2)
comprueba("matriz", por([[1, 3], [2, -1]], [2, 1])[0], por(G, [3, 1])[0], 5, por([[2, 1], [2, -1]], [3, 1])[0])
comprueba("producto", 6, 4 * 4, 480)
comprueba("determinante", det([[3, 1], [1, 2]]), 3, 2 * 3 * .5)
# Los números que aparecen en las notas a mano.
assert 27 + 14 == 41 and (500 - 320) / 4 == 45 and 9 + 16 + 144 == 169
assert 7 + 7 == 14 and 3 * 2 - 1 * 1 == 5 and 25 - 9 == 16 and 3 ** 2 + 4 ** 2 == 5 ** 2
print("Capítulo 15: flechas, movimientos y áreas, sin diferencias.")
