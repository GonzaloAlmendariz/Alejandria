"""Capítulo 5: diseños, pesos, estratos, reparto, salto sistemático y razón."""
import json
import random
from itertools import product

from comun import *  # noqa: F403

random.seed(5)
Y = [F(v) for v in (2, 4, 6, 8)]
simple = {s: F(1, 6) for s in muestras(4, 2)}
calles = {(a, b): F(1, 4) for a in (0, 1) for b in (2, 3)}
fija = {(a, 3): F(1, 3) for a in (0, 1, 2)}


def pis(d, N):
    p = [sum(q for s, q in d.items() if i in s) for i in range(N)]
    pp = [[sum(q for s, q in d.items() if i in s and j in s) for j in range(N)] for i in range(N)]
    return p, pp


def momentos(d, f):
    m = sum(q * f(s) for s, q in d.items())
    return m, sum(q * (f(s) - m) ** 2 for s, q in d.items())


# Inclusión: teoremas sobre diseños al azar, con probabilidades desiguales y tamaños distintos.
for _ in range(40):
    N = random.randint(3, 6)
    todas = [s for n in range(1, N + 1) for s in muestras(N, n)]
    el = random.sample(todas, random.randint(3, min(9, len(todas)))) + [tuple(range(N))]
    q = [random.randint(1, 9) for _ in el]
    d = {}
    for s, x in zip(el, q):
        d[s] = d.get(s, 0) + F(x, sum(q))
    p, pp = pis(d, N)
    y = [F(random.randint(-5, 15)) for _ in range(N)]
    for i in range(N):
        zi = lambda s, i=i: F(i in s)
        assert momentos(d, zi) == (p[i], p[i] * (1 - p[i]))
        for j in range(N):
            assert sum(x * (i in s) * (j in s) for s, x in d.items()) - p[i] * p[j] == pp[i][j] - p[i] * p[j]
    assert sum(p) == sum(x * len(s) for s, x in d.items())
    m, v = momentos(d, lambda s: sum(y[i] / p[i] for i in s))
    assert m == sum(y) and v == sum((pp[i][j] - p[i] * p[j]) * y[i] * y[j] / p[i] / p[j] for i in range(N) for j in range(N))
    # Sesgo sin pesos, con tamaño fijo.
    n = random.randint(1, N - 1)
    ds = random.sample(muestras(N, n), min(4, len(muestras(N, n))))
    qs = [random.randint(1, 9) for _ in ds]
    d = {s: F(x, sum(qs)) for s, x in zip(ds, qs)}
    p, _ = pis(d, N)
    cov = sum((a - F(n, N)) * (b - media(y)) for a, b in zip(p, y)) / N
    assert momentos(d, lambda s: media([y[i] for i in s]))[0] - media(y) == cov / F(n, N)

for d, ab in ((simple, F(1, 6)), (calles, 0)):
    p, pp = pis(d, 4)
    assert p == [F(1, 2)] * 4 and pp[0][1] == ab
prom = lambda s: media([Y[i] for i in s])
assert momentos(simple, prom) == (5, F(5, 3)) and momentos(calles, prom) == (5, F(1, 2)) and momentos(fija, prom)[0] == 6
assert pis(fija, 4)[0] == [F(1, 3)] * 3 + [1] and pis(calles, 4)[1][0][2] == F(1, 4)
assert [sum(Y[i] * w for i, w in ((s[0], 3), (3, 1))) for s in fija] == [14, 20, 26]
assert F(2, 10) * F(10 * 9, 25 * 24) == F(3, 100) and F(40, 200) * F(10, 25) == F(8, 100)
comprueba("inclusion", F(13, 10), F(30, 600) * F(8, 40), F(5 * 4, 20 * 19))
cerca(0.03 / 0.0064, 4.69, 0.01)

comprueba("peso", F(225, 15), F(200, 40) * F(40, 10), 50 - (0.8 * 30 + 0.2 * 70))
assert F(800000 * 40 + 200000 * 60, 1000000) == 44

ee1 = lambda p: sqrt(sum(q * (y / q - 20) ** 2 for q, y in zip(p, Y)))
assert [round(ee1(p), 1) for p in ([F(1, 4)] * 4, [y / 20 for y in Y], [y / 20 for y in Y[::-1]])] == [8.9, 0, 22.0]
comprueba("horvitz", 120 / F(2, 10) + 300 / F(5, 10) + 80 / F(1, 10))

# Estratos: enumeración completa en poblaciones chicas.
for _ in range(25):
    H = [[F(random.randint(0, 12)) for _ in range(random.randint(2, 4))] for _ in range(2)]
    n = [random.randint(1, len(h)) for h in H]
    N, todo = sum(map(len, H)), sum(H, [])
    W = [F(len(h), N) for h in H]
    est = [sum(w * media([h[i] for i in s]) for w, h, s in zip(W, H, ss)) for ss in product(*(muestras(len(h), k) for h, k in zip(H, n)))]
    m = E(est)
    assert m == media(todo) and E((x - m) ** 2 for x in est) == sum(w**2 * (1 - F(k, len(h))) * S2(h) / k for w, h, k in zip(W, H, n))
    dentro = sum(w * S2(h) for w, h in zip(W, H))
    entre = sum(len(h) * (media(h) - m) ** 2 for h in H)
    assert S2(todo) - dentro == (entre - sum((1 - w) * S2(h) for w, h in zip(W, H))) / (N - 1)
    # Cauchy-Schwarz: ningún reparto baja del mínimo.
    a = [float(w) * sqrt(S2(h)) for w, h in zip(W, H)]
    for k in range(1, 20):
        assert a[0] ** 2 / k + a[1] ** 2 / (20 - k) >= sum(a) ** 2 / 20 - 1e-12

ciudad = json.loads((RAIZ / "src/figuras/ciudad.json").read_text())["parecidos"]
D = [[ciudad[k] for k in range(900) if k // 450 * 2 + k % 30 // 15 == d] for d in range(4)]
med = lambda a: sum(a) / len(a)
var = lambda a: sum((x - med(a)) ** 2 for x in a) / (len(a) - 1)
vs = [var(d) for d in D]
assert [round(v, 1) for v in vs] == [26.2, 24.2, 26.6, 28.6] and round(sum(vs) / 4, 1) == 26.4 and round(var(ciudad), 1) == 81.4
V = 8 / 9 * sum(vs) / 400
assert round(sqrt(V), 2) == 0.48 and round(var(ciudad) / (V + var(ciudad) / 900)) == 250
assert round(sum(n * med(d) for n, d in zip((10, 10, 10, 70), D)) / 100, 1) == 27.7 and round(med(D[0] + D[1] + D[2]), 1) == 18.2
assert round(sqrt(100 / 50 + 300 / 50), 3) == 2.828 and sqrt((100 / 50 + 300 / 50) / 2) == 2  # las causas que nombran los errores previstos
comprueba("estratos", sqrt(0.25 * 2 + 0.25 * 6), F(600 * 50, 30))

S = [2, 4, 6, 12]
eer = lambda n: sqrt(sum((1 - k / 225) * s * s / k / 16 for k, s in zip(n, S)))
ney = [100 * s / 24 for s in S]
assert [round(x) for x in ney] == [8, 17, 25, 50] and round(eer([25] * 4), 2) == 0.67 and round(eer(ney), 2) == 0.55
comprueba("reparto", 400 * F(6000 * 10, 6000 * 10 + 2000 * 30))

w = [225 / 70] * 70 + [22.5] * 30
kish = lambda w: sum(w) ** 2 / sum(x * x for x in w)
assert round(sum(x * x for x in w)) == 15911 and round(kish(w), 1) == 50.9 and round(100 / kish(w), 2) == 1.96
cv2 = sum((x - 9) ** 2 for x in w) / 100 / 81
cerca(100 / kish(w), 1 + cv2)
comprueba("desiguales", kish([1, 1, 1, 5]), 98 / sqrt(1000 / 1.6))

lista = sorted(range(900), key=lambda k: (k // 150 * 6 + k % 30 // 5, k))
esq = [ciudad[k] + 12 * (k // 30 % 5 in (0, 4) and k % 5 in (0, 4)) for k in range(900)]
def salto(y, k):
    m = [med(y[r::k]) for r in range(k)]
    return sqrt(sum((x - med(y)) ** 2 for x in m) / k)
e, s = [esq[i] for i in lista], [ciudad[i] for i in lista]
assert [round(x, 2) for x in (salto(e, 25), salto(e, 24), salto(s, 25), sqrt(0.96 * var(e) / 36), sqrt(0.96 * var(s) / 36), salto(s, 9))] == [4.37, 0.95, 0.67, 1.63, 1.47, 0.6]
comprueba("sistematico", salto([3, 5, 10, 5, 7, 12], 3))

x, y = [F(v) for v in (10, 20, 30, 40)], [F(v) for v in (21, 39, 62, 78)]
a = [media([y[i] for i in s]) for s in muestras(4, 2)]
b = [25 * media([y[i] for i in s]) / media([x[i] for i in s]) for s in muestras(4, 2)]
assert [round(float(v), 1) for v in a] == [30, 41.5, 49.5, 50.5, 58.5, 70] and [round(float(v), 2) for v in b] == [50, 51.88, 49.5, 50.5, 48.75, 50]
assert (round(sqrt(E((v - 50) ** 2 for v in a)), 2), round(sqrt(E((v - 50) ** 2 for v in b)), 2), round(float(E(b)) - 50, 1)) == (12.55, 0.96, 0.1)
comprueba("razon", F(200, 10))

# Lo que dicen las notas a mano y los bocetos
assert round(109 ** 2 / (9 + 100 ** 2), 2) == 1.19
assert round(1.96 * 50) == 98 and F(1, 5) * F(10, 25) * F(9, 24) == F(3, 100)
assert F(28 + 32 + 70 + 70, 10 + 20 + 30 + 40) == 2
print("Capítulo 5: diseños, pesos, estratos y saltos, sin diferencias.")
