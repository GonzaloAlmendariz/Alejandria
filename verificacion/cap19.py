"""Capítulo 19: valores propios, componentes principales, espectral, Rao-Scott y SVD."""
from comun import *  # noqa: F403

mv = lambda A, v: [sum(a * b for a, b in zip(r, v)) for r in A]
pun = lambda a, b: sum(x * y for x, y in zip(a, b))
mm = lambda A, B: [[pun(r, c) for c in zip(*B)] for r in A]


def dos(A):
    """Valores propios de una matriz de 2 por 2, por su ecuación."""
    t, d = A[0][0] + A[1][1], A[0][0] * A[1][1] - A[0][1] * A[1][0]
    r = sqrt(t * t - 4 * d)
    return (t + r) / 2, (t - r) / 2


def det3(A):
    a, b, c = A
    return a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])


# Propios
S = [[5, 3], [3, 5]]
assert mv(S, [1, 1]) == [8, 8] and mv(S, [1, -1]) == [2, -2] and dos(S) == (8, 2)
rad = math.radians
va = lambda t, M=S: pun([math.cos(rad(t)), math.sin(rad(t))], mv(M, [math.cos(rad(t)), math.sin(rad(t))]))
sale = lambda t: math.degrees(math.atan2(*reversed(mv(S, [math.cos(rad(t)), math.sin(rad(t))])))) % 180
for t, v, d in [(0, 5, 31), (22.5, 7.12, 39.1), (45, 8, 45), (90, 5, 59), (135, 2, 135)]:
    cerca(va(t), v, .005), cerca(sale(t), d, .05 if t == 22.5 else .5)
cerca(math.cos(rad(22.5))**2, .854, .0005)
assert max(va(t / 10) for t in range(1800)) <= 8 + 1e-9
cerca(va(135, [[5, -3], [-3, 5]]), 8)
g = dos([[500, 30], [30, 5]])
cerca(g[0] / sum(g), .994, .0005)
assert mv([[2, 1], [0, 3]], [1, 1]) == [3, 3]
comprueba("propios", dos([[6, 2], [2, 6]])[0], 7 + 4 - 9, 3)

# Componentes
C = [[1, .6, .3], [.6, 1, .3], [.3, .3, 1]]
l = [(2.6 + sqrt(1.08)) / 2, (2.6 - sqrt(1.08)) / 2, .4]
for x in l:
    cerca(det3([[C[i][j] - (x if i == j else 0) for j in range(3)] for i in range(3)]), 0, 1e-12)
for x, y in zip(l, (1.82, .78, .40)):
    cerca(x, y, .005)
cerca(sum(l), 3), cerca(l[0] / 3, .61, .005)
k = (l[0] - 1.6) / .3
v = [w / sqrt(2 + k * k) for w in (1, 1, k)]
for a, b in zip(mv(C, v), v):
    cerca(a, l[0] * b)
for a, b in zip(v, (.63, .63, .46)):
    cerca(a, b, .005)
P = (.6, .5, .2)
z = lambda h: [(x - p) / sqrt(p * (1 - p)) for x, p in zip(h, P)]
cerca(z([1, 1, 1])[0], .82, .005), cerca(z([0, 0, 0])[0], -1.22, .006), cerca(z([1, 1, 1])[2], 2), cerca(z([0, 0, 0])[2], -.5), cerca(z([1, 1, 1])[1], 1)
for h, s in [((0, 0, 0), -1.63), ((1, 1, 0), .91), ((1, 1, 1), 2.06)]:
    cerca(pun(v, z(h)), s, .005)
for (i, j, r) in [(0, 1, .6), (0, 2, .3), (1, 2, .3)]:  # correlaciones posibles entre variables de sí o no
    a, b = max(P[i], P[j]), min(P[i], P[j])
    assert r <= sqrt(b * (1 - a) / (a * (1 - b)))
T = [[1, .5, .5], [.5, 1, .5], [.5, .5, 1]]
for a, b in zip(mv(T, [1, 1, 1]) + mv(T, [1, -1, 0]), [2, 2, 2, .5, -.5, 0]):
    cerca(a, b)
cerca((0 - .98) / sqrt(.98 * .02), -7)
Q4 = [[1 if i == j else .4 for j in range(4)] for i in range(4)]
comprueba("componentes", 100 * 2.5 / sum([2.5, 1, .7, .5, .3]), 100 * mv(Q4, [1] * 4)[0] / 4, pun(v, z((0, 1, 0))))

# Espectral
assert [[F(8 + 2 * s, 2) for s in r] for r in ([1, -1], [-1, 1])] == [[5, 3], [3, 5]]
R = [[(sqrt(8) + s * sqrt(2)) / 2 for s in r] for r in ([1, -1], [-1, 1])]
cerca(R[0][0], 2.12, .005), cerca(R[0][1], .71, .005)
for a, b in zip(sum(mm(R, R), []), sum(S, [])):
    cerca(a, b)
inv = [[F(5, 16), F(-3, 16)], [F(-3, 16), F(5, 16)]]
assert mm(S, inv) == [[1, 0], [0, 1]]
S2_ = mm(S, S)
comprueba("espectral", dos(inv)[0], S2_[0][0] + S2_[1][1])


# Rao-Scott: P(d1 Z1² + d2 Z2² > c), integrando sobre Z1
def cola(d1, d2, c, n=4000):
    h = 12 / n
    t = 0
    for i in range(n):
        x = -6 + (i + .5) * h
        q = c - d1 * x * x
        t += h * math.exp(-x * x / 2) / sqrt(2 * math.pi) * (1 if q <= 0 else 2 * (1 - Phi(sqrt(q / d2))))
    return t


corte = -2 * math.log(.05)
cerca(corte, 5.99, .005), cerca(cola(1, 1, corte), .05, 1e-4)
cerca(cola(2.35, 1.10, corte), .17, .005)
cerca((2.35 + 1.10) / 2, 1.73, .006), cerca(1.725 * corte, 10.3, .05)
cerca(cola(2.35, 1.10, 1.725 * corte), .055, .0005)
comprueba("rao-dentro", 12 / ((3 + 1.5 + 1.5) / 3), 3 + 1.5 + 1.5)
# corte de 3 grados de libertad: 7.81
cerca(2 * (1 - Phi(sqrt(7.815))) + sqrt(2 * 7.815 / math.pi) * math.exp(-7.815 / 2), .05, 1e-4)

# SVD
X = [[2, 2], [1, -1]]
assert mm([list(c) for c in zip(*X)], X) == S
cerca(sqrt(8), 2.83, .005), cerca(sqrt(2), 1.41, .005)
u1, u2 = [a / sqrt(8) for a in mv(X, [1 / sqrt(2)] * 2)], [a / sqrt(2) for a in mv(X, [1 / sqrt(2), -1 / sqrt(2)])]
for a, b in zip(u1 + u2, [1, 0, 0, 1]):
    cerca(a, b)
comprueba("svd", 20**2 / 50, 100 * F(36, 36 + 9 + 4))
# errores comunes, en "Se confunde con"
assert 8 * 2 == 4 * 4 == 16
dice("propios", "Con 8 y 2 da 16")
print("Capítulo 19: valores propios y componentes, sin diferencias.")
