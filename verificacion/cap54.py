"""Capítulo 54: retención, prueba triangular, alcance, intención, conocimiento, penetración y tamaño de mercado."""
from comun import *  # noqa: F403
import random

# Retención: el teorema, con las cuatro casas y con muchas listas de probabilidades.
S = lambda th, t: media([p ** t for p in th])
r = lambda th, t: S(th, t) / S(th, t - 1)
def V(th, t):
    w = [p ** (t - 1) for p in th]
    m = sum(a * p for a, p in zip(w, th)) / sum(w)
    assert m == r(th, t)
    return sum(a * (p - m) ** 2 for a, p in zip(w, th)) / sum(w)
dura = lambda th: media([1 / (1 - p) for p in th])
CASAS = [F(k, 10) for k in (2, 4, 6, 8)]
random.seed(54)
for th in [CASAS] + [[F(random.randint(1, 98), 100) for _ in range(random.randint(2, 6))] for _ in range(200)]:
    for t in range(1, 6):
        assert r(th, t + 1) - r(th, t) == V(th, t) / r(th, t)
    m = media(th)
    assert dura(th) >= 1 / (1 - m)
    for p in th:
        assert 1 / (1 - p) - 1 / (1 - m) - (p - m) / (1 - m) ** 2 == (p - m) ** 2 / ((1 - p) * (1 - m) ** 2)
assert (S(CASAS, 1), S(CASAS, 2), S(CASAS, 3)) == (F(1, 2), F(3, 10), F(1, 5)) and r(CASAS, 2) == F(3, 5) and V(CASAS, 1) == F(1, 20)
for a, b in zip([1 / (1 - p) for p in CASAS], (1.25, 1.67, 2.5, 5)):
    cerca(a, b, .005)
cerca(dura(CASAS), 2.6, .01), cerca(dura(CASAS) * 4, 10.42, .005), cerca(dura(CASAS) / 2 - 1, .30, .005)
assert F(600, 1000) == F(3, 5) and F(420, 600) == F(7, 10) and 1000 * F(3, 5) ** 3 == 216
cerca(320 / 420, .76, .005), cerca(100 * .869 ** 12, 18.5, .05)

# Prueba triangular.
cola = lambda n, k, p: sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(k, n + 1))
pd = lambda x, n: (3 * F(x, n) - 1) / 2
assert pd(28, 60) == F(1, 5) and 27 + F(63, 3) == 48
cerca(cola(60, 28, F(1, 3)), .022, .0005), cerca(cola(24, 10, F(1, 3)), .25, .005)
k = next(k for k in range(300) if cola(300, k, 1 / 3) <= .05)
assert .74 < cola(300, k, 1 / 3 + 2 / 3 * .1) < .82

# Alcance: la base del ejemplo, persona por persona.
base = [(1, 1, 0)] * 80 + [(1, 0, 1)] * 10 + [(1, 0, 0)] * 10 + [(0, 1, 0)] * 10 + [(0, 0, 1)] * 40 + [(0, 0, 0)] * 50
assert len(base) == 200 and [F(sum(f[j] for f in base), 200) for j in range(3)] == [F(1, 2), F(9, 20), F(1, 4)]
alc = {c: F(sum(any(f[j] for j in c) for f in base), 200) for c in combinations(range(3), 2)}
assert alc == {(0, 1): F(55, 100), (0, 2): F(70, 100), (1, 2): F(70, 100)}

# Intención, conocimiento y penetración.
espera = lambda p, c: sum(F(a, 100) * F(b, 100) for a, b in zip(p, c))
assert espera((20, 30, 50), (50, 20, 4)) == F(18, 100) and 10000 * F(18, 100) == 1800
conoce = lambda p, f: F(p - f, 100 - f)
cerca(conoce(40, 10), .33, .005)
assert conoce(40, 10) + (1 - conoce(40, 10)) * F(1, 10) == F(2, 5) and 40 + 60 * F(1, 5) == 52
w = lambda b, w0: F(w0) / (1 - F(b, 100))
assert (w(50, 2), w(20, 2), 50 * w(50, 2), 20 * w(20, 2), w(50, 2) / w(20, 2)) == (4, F(5, 2), 200, 50, F(8, 5))

# Tamaño de mercado.
M, e = 50000 * .3 * 12 * 8, sqrt(.1 ** 2 + .2 ** 2 + .05 ** 2)
cerca(M, 1440000, .01), cerca(e, .23, .005), cerca(M * e, 330000, 100), cerca(sqrt(.05), .22, .005)
cerca(M * (1 - 1.96 * e) / 1e6, .8, .05), cerca(M * (1 + 1.96 * e) / 1e6, 2.1, .05)
assert 3 / 30 == .1 and 17 / 1.4 > 12

comprueba("retencion-clientes", 100 * F(360, 480), 100 * S([F(9, 10), F(1, 2)], 2), dura([F(9, 10), F(1, 2)]))
comprueba("prueba-triangular", 100 * pd(48, 90))
comprueba("alcance-combinado", 60 + 35 - 20)
comprueba("intencion-compra", 100 * espera((25, 35, 40), (60, 20, 5)))
comprueba("conocimiento-marca", 100 * conoce(52, 20))
comprueba("penetracion-marca", w(40, 3))
comprueba("tamano-mercado", sqrt(6 ** 2 + 8 ** 2))
print("Capítulo 54: retención, prueba triangular, alcance, intención, conocimiento, penetración y tamaño de mercado, sin diferencias.")
