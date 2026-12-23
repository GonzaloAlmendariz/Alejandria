"""Capítulo 3: resultados potenciales, sorteos, dos sorteos, diagramas y cumplimiento."""
import random

from comun import *  # noqa: F403

random.seed(3)
Y0, Y1 = [F(v) for v in (2, 4, 6, 8)], [F(v) for v in (5, 6, 7, 8)]
var = lambda a: media([(v - media(a)) ** 2 for v in a])
ver = lambda y0, y1, m: media([y1[i] for i in m]) - media([y0[i] for i in range(len(y0)) if i not in m])

tabla = {}
for m in muestras(4, 2):
    no = [i for i in range(4) if i not in m]
    att, atc = media([Y1[i] - Y0[i] for i in m]), media([Y1[i] - Y0[i] for i in no])
    sesgo = media([Y0[i] for i in m]) - media([Y0[i] for i in no])
    tabla["".join("ABCD"[i] for i in m)] = (ver(Y0, Y1, m), att, sesgo)
    assert ver(Y0, Y1, m) == att + sesgo == F(3, 2) + sesgo + F(1, 2) * (att - atc)
assert tabla == {"AB": (F(-3, 2), F(5, 2), -4), "AC": (0, 2, -2), "AD": (F(3, 2), F(3, 2), 0), "BC": (F(3, 2), F(3, 2), 0), "BD": (3, 1, 2), "CD": (F(9, 2), F(1, 2), 4)}

for _ in range(60):
    N = random.randint(3, 7)
    y0, y1 = ([F(random.randint(-6, 12)) for _ in range(N)] for _ in range(2))
    t = [a - b for a, b in zip(y1, y0)]
    s = lambda a: sqrt(var(a))
    assert (s(y1) - s(y0)) ** 2 - 1e-9 <= float(var(t)) <= (s(y1) + s(y0)) ** 2 + 1e-9
    n1 = random.randint(1, N - 1)
    d = [ver(y0, y1, m) for m in muestras(N, n1)]
    V = S2(y1) / n1 + S2(y0) / (N - n1) - S2(t) / N
    assert E(d) == media(t) and E((x - media(t)) ** 2 for x in d) == V
    if 2 <= n1 <= N - 2:
        usual = E(S2([y1[i] for i in m]) / n1 + S2([y0[i] for i in range(N) if i not in m]) / (N - n1) for m in muestras(N, n1))
        assert usual == V + S2(t) / N
    # Los dos sorteos: primero quiénes entran, después quién recibe.
    n = random.randint(2, N)
    k = random.randint(1, n - 1)
    r = [media([y1[i] for i in g]) - media([y0[i] for i in e if i not in g]) for e in muestras(N, n) for g in combinations(e, k)]
    assert E(r) == media(t) and E((x - media(t)) ** 2 for x in r) == S2(y1) / k + S2(y0) / (n - k) - S2(t) / N

tau = [a - b for a, b in zip(Y1, Y0)]
assert var(tau) == F(5, 4) == var(Y1) and var(Y0) == 5 and S2(tau) == F(5, 3) == S2(Y1)
assert S2(Y1) / 2 + S2(Y0) / 2 - S2(tau) / 4 == F(15, 4) and S2(Y1) / 2 + S2(Y0) / 2 == F(25, 6)
assert S2([a + b for a, b in zip(Y1, Y0)]) == 15
assert S2(Y1) / 2 + S2(Y0) - S2(tau) / 4 == F(85, 12)
parejas = [ver(Y0, Y1, m) for m in ((0, 2), (0, 3), (1, 2), (1, 3))]
assert parejas == [0, F(3, 2), F(3, 2), 3]

comprueba("contrafactual", 19 - 16, 0)
assert F(5 + 1 + 6 + 1, 2) - 3 == F(7, 2) and F(13, 2) - F(7 + 9, 2) == F(-3, 2)
comprueba("sesgo-seleccion", F(31, 2) - 12, F(4 + 6, 2) - F(6 + 8, 2))
comprueba("sorteo", sqrt(F(25, 100) + F(36, 400)), var(parejas))
z = 1.959964
cerca(-4 - z * sqrt(2), -6.771808, 1e-5)
cerca(-4 + z * sqrt(2), -1.228192, 1e-5)
comprueba("dos-sorteos", F(1, 2) * 5 + F(1, 2) * 1, F(4, 100) / (F(25, 50) + F(25, 50)))
assert [media([tau[i] for i in m]) for m in muestras(4, 3)] == [2, F(5, 3), F(4, 3), 1]

# Diagramas, con ruidos que toman valores -1 y 1 (varianza 1) y todas las combinaciones.
from itertools import product

for a, b, tt in ((1, 1, 0), (2, 3, 0), (2, -1, 3)):
    ruido = 2 if (a, b) == (2, 3) else 1
    X, U, W = zip(*product((-1, 1), repeat=3))
    T = [F(a * x + ruido * u) for x, u in zip(X, U)]
    Y = [tt * t + b * x + w for t, x, w in zip(T, X, W)]
    cov = lambda p, q: media([F(i) * j for i, j in zip(p, q)]) - media([F(i) for i in p]) * media([F(j) for j in q])
    assert cov(T, Y) / cov(T, T) == tt + F(a * b) * cov(X, X) / cov(T, T)
    if (a, b) == (2, 3):
        pendiente = cov(T, Y) / cov(T, T)
T, Y = zip(*product((F(-1), F(1)), repeat=2))
X = [t + y for t, y in zip(T, Y)]
assert cov(T, Y) == 0 and cov([t - x / 2 for t, x in zip(T, X)], [y - x / 2 for y, x in zip(Y, X)]) == F(-1, 2)
comprueba("causas", pendiente, F(2, 3))

# Cumplimiento: A y B aceptan la oferta; C y D nunca.
oferta = lambda m: media([Y1[i] if i < 2 else Y0[i] for i in m]) - media([Y0[i] for i in range(4) if i not in m])
assert E(oferta(m) for m in muestras(4, 2)) == F(5, 4) == F(1, 2) * F(5, 2)
comprueba("ofrecido", F(18, 10) / (F(7, 10) - F(1, 10)), 1 / F(1, 2) ** 2)
cerca(0.079 / 0.64, 0.123, 0.0006)
comprueba("derrames", 22 - 20)
comprueba("perdidos", 100 * (F(90, 200) - F(76 + 10, 200)))
assert 100 * (F(48, 100) - F(55, 100)) == -7 and 100 * (F(68, 100) - F(45, 100)) == 23 and 100 * (F(110, 200) - F(76, 200)) == 17
comprueba("otro-lugar", F(1, 4) * 6 + F(3, 4) * 2)
comprueba("se-puede-sortear", 120 - 40)
# Los números de las notas a mano.
assert F((5 + 1) + (6 + 1), 2) - 3 == F(7, 2) and F(13, 2) - 8 == F(-3, 2) and 58 - 40 == (58 - 50) + (50 - 40) and F(31, 2) - 12 == F(7, 2)
assert round(0.079 / 0.64, 3) == 0.123 and F(18, 10) / (F(70, 100) - F(10, 100)) == 3 and 1 / F(1, 2) ** 2 == 4
assert F(2, 10) * 6 + F(8, 10) * 1 == 2 and F(48, 80) - F(45, 90) == F(10, 100) and F(48, 100) - F(45 + 10, 100) == F(-7, 100)
assert F(4, 100) / (F(25, 50) + F(25, 50)) == F(4, 100) and 2 * 3 * F(1, 8) == F(3, 4) and 22 - 20 == 2 and 26 - 20 == 6
print("Capítulo 3: teoremas sobre todos los sorteos posibles, sin diferencias.")
