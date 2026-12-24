"""Capítulo 1: rehace con fracciones exactas los teoremas, las cuentas de "las casas", los ejemplos y los problemas."""
import random

from comun import *  # noqa: F403

CASAS = [F(v) for v in (2, 4, 6, 8)]
random.seed(1)


def teoremas(y, n):
    """Todos los pasos de error-estandar, n-1 y fpc, sobre todas las muestras posibles."""
    N, M, f, mu, S = len(y), muestras(len(y), n), F(n, len(y)), media(y), S2(y)
    b = {m: media([y[i] for i in m]) for m in M}
    sigma2 = media([(v - mu) ** 2 for v in y])
    assert sigma2 == F(N - 1, N) * S
    for i in range(N):
        assert E(F(i in m) for m in M) == f
    for i, j in combinations(range(N), 2):
        juntas = E(F(i in m and j in m) for m in M)
        assert juntas == f * F(n - 1, N - 1)
        assert juntas - f * f == -F(1, N - 1) * f * (1 - f)
    assert E(b.values()) == mu
    V = E((x - mu) ** 2 for x in b.values())
    assert V == (1 - f) * S / n == F(N - n, N - 1) * sigma2 / n
    gamma = E(y[i] * y[j] for i in range(N) for j in range(N) if i != j) - mu**2
    assert gamma == -sigma2 / (N - 1)
    assert V == (n * sigma2 + n * (n - 1) * gamma) / n**2
    for m in M:
        x = [y[i] for i in m]
        c = F(random.randint(-5, 9))
        assert sum((v - b[m]) ** 2 for v in x) == sum((v - c) ** 2 for v in x) - n * (b[m] - c) ** 2
        if n > 1:
            assert S2(x) == media([(p - q) ** 2 / 2 for p, q in combinations(x, 2)])
        if n < N:
            resto = media([y[i] for i in range(N) if i not in m])
            assert resto - mu == -f / (1 - f) * (b[m] - mu)
    if n > 1:
        s2 = [S2([y[i] for i in m]) for m in M]
        assert E(s2) == S
        assert sum(sqrt(v) for v in s2) / len(s2) <= sqrt(S) + 1e-12
        assert E(sum((y[i] - mu) ** 2 for i in m) / n for m in M) == sigma2
    return V


for _ in range(60):
    N = random.randint(2, 7)
    teoremas([F(random.randint(-9, 20), random.randint(1, 4)) for _ in range(N)], random.randint(1, N))
assert teoremas(CASAS, 2) == F(5, 3)
# Con reemplazo: todas las secuencias posibles.
assert E((F(a + b, 2) - 5) ** 2 for a in CASAS for b in CASAS) == F(5, 2)

# Covarianza y sus reglas, sobre distribuciones al azar.
for _ in range(60):
    k = random.randint(2, 6)
    p = [F(random.randint(1, 9)) for _ in range(k)]
    p = [q / sum(p) for q in p]
    x, y = ([F(random.randint(-6, 9)) for _ in range(k)] for _ in range(2))
    a, b, c, d = (F(random.randint(-4, 5)) for _ in range(4))
    Cov = lambda u, v: E([s * t for s, t in zip(u, v)], p) - E(u, p) * E(v, p)
    mx, my = E(x, p), E(y, p)
    assert Cov(x, y) == E([(s - mx) * (t - my) for s, t in zip(x, y)], p)
    assert E([a * s + b * t for s, t in zip(x, y)], p) == a * mx + b * my
    assert Cov([a * s + b * t for s, t in zip(x, y)], [a * s + b * t for s, t in zip(x, y)]) == a * a * Cov(x, x) + b * b * Cov(y, y) + 2 * a * b * Cov(x, y)
    assert Cov([a * s + b for s in x], [c * t + d for t in y]) == a * c * Cov(x, y)
    assert Cov(x, y) ** 2 <= Cov(x, x) * Cov(y, y)
    assert E([(s - c) ** 2 for s in x], p) == Cov(x, x) + (mx - c) ** 2

comprueba("error-estandar", F(2, 5) * F(1, 4) - F(4, 25), teoremas([F(v) for v in (1, 3, 3, 5, 8)], 2), sqrt(F(15, 16) * F(180, 50)))
r = [F(v) for v in (12, 9, 15, 20, 14)]
dice("error-estandar", round(sqrt((1 - F(5, 1200)) * S2(r) / 5), 4))

comprueba("sumatorias", sum(3 * v + 1 for v in CASAS), sum(a * b for i, a in enumerate((1, 2, 5)) for j, b in enumerate((1, 2, 5)) if i != j))
assert sum(CASAS) ** 2 - sum(v * v for v in CASAS) == 280 and sum((v - 5) ** 2 for v in CASAS) == 20 == 120 - 4 * 25
assert 1 * 3 + 2 * 4 == 11 and 3 * 7 == 21

comprueba("sorteado", F(4 + 6, 2), F(sum(set(p) == {0, 1} for p in combinations(range(4), 2)), 6))
assert comb(20, 2) == 190 and comb(100, 10) > 10**13
comprueba("contar-muestras", comb(6, 3), F(comb(4, 1), comb(6, 3)))
for N in range(2, 12):
    for n in range(2, N + 1):
        assert F(comb(N - 1, n - 1), comb(N, n)) == F(n, N)
        assert F(comb(N - 2, n - 2), comb(N, n)) == F(n, N) * F(n - 1, N - 1)
        assert comb(N, n) == comb(N, N - n)

comprueba("esperanza", F(1, 10) * 15 + 3, 3 * F(30, 120))
assert 300 * F(10, 200) + 50 * F(40, 200) == F(10 * 300 + 40 * 50, 200) == 25

comprueba("varianzas", F(36, 16), F(24900 - 50 * 400, 49))
t = [F(v) for v in (9, 11, 12, 14, 19)]
assert S2(t) == F(29, 2) and media(t) == 13
cerca(sqrt(S2(t)), 3.807887, 1e-6)
cerca(sqrt(S2(t) / 5), 1.70, 0.005)
assert 920 / sqrt(400) == 46
assert sorted({S2(p) for p in combinations(CASAS, 2)}) == [2, 8, 18]
assert E(m**2 for m in (F(3), F(4), F(5), F(5), F(6), F(7))) == F(160, 6)

comprueba("n-1", -(3 - 1 - 4), S2([F(1), F(3), F(8)]), F(12 * 4, 3))
m = [F(v) for v in (20, 25, 25, 30, 50)]
assert S2(m) == F(275, 2) and sum((p - q) ** 2 for p, q in combinations(m, 2)) == 2750
assert [abs(p - q) for p, q in combinations(m, 2)] == [5, 5, 10, 30, 0, 5, 25, 5, 25, 20]

comprueba("covarianza", 9 + 4 - 2 * 3, F(3, 6), F(10 * 4 + 90 * F(4, 10), 100))
x, y = [F(v) for v in (2, 4, 6, 8)], [F(v) for v in (3, 3, 7, 7)]
assert Sxy(x, y) == F(16, 3) == S2(y) and S2([a - b for a, b in zip(x, y)]) == F(4, 3)
cerca(float(Sxy(x, y)) / sqrt(S2(x) * S2(y)), 0.8944272, 1e-6)

comprueba("fpc", sqrt(1 - F(180, 500)), math.ceil(385 / 1.385), 100 * (1 / sqrt(0.95) - 1))
cerca(15 / sqrt(120), 1.369306, 1e-6)
cerca(sqrt(0.6 * 225 / 120), 1.06066, 1e-5)
cerca(1 - 1000 / 100000, 0.990)
cerca(1 - 1000 / 30e6, 0.99997, 5e-6)

z = 1.959964
cerca(2 * Phi(z) - 1, 0.95, 1e-6)
comprueba("intervalo", 40 + z * 2.5, 2.575829 / z)
cerca(52 - z * 1.5, 49.06005, 1e-4)
cerca(52 - 2.576 * 1.5, 48.1, 0.05)

comprueba("cuanta-gente", math.ceil(z**2 * 0.25 / 0.04**2), math.ceil((z * 12 / 2) ** 2), 400 / 0.8)
n0 = z**2 * 0.21 / 0.04**2
assert round(n0, 1) == 504.2 and math.ceil(n0 / (1 + n0 / 5000)) == 459 and 459 / 0.75 == 612
assert math.ceil(z**2 * 0.25 / 0.05**2) == 385

comprueba("peso-idea", F(2400, 60) * 78, F(50 * 10 + 50 * 14 + 200 * 6, 300))
comprueba("poblacion", F(8000, 10000) * 100)
# Los números de las notas a mano.
from math import factorial, sqrt as raiz
cuatro = [F(v) for v in (2, 4, 6, 8)]
parejas = [media([cuatro[i] for i in s]) for s in muestras(4, 2)]
assert parejas == [3, 4, 5, 5, 6, 7] and media(parejas) == 5 and factorial(4) == 24
assert media([F(0), F(2)]) == 1 and round(raiz(media([F(0), F(4)])), 2) == 1.41 and F(999, 1000) == 1 - F(1, 1000)
assert round(raiz(1 - 120 / 300), 3) == 0.775 and round(15 / raiz(120), 2) == 1.37 and round(raiz(0.6) * 15 / raiz(120), 2) == 1.06
assert 300 * F(1, 20) + 50 * F(1, 5) == 25 and F(1, 20) * 200 == 10 and F(1, 5) * 200 == 40 and F(1, 10) * 15 + F(1, 2) * 6 == F(9, 2)
assert F(9 + 1 + 1 + 1 + 16, 4) == 7 and (1 - F(2, 5)) * F(7, 2) == F(21, 10) and F(2, 5) * F(1, 4) == F(1, 10)
assert F(1, 3) * F(2**2 + 7**2 + 5**2, 2) == 13 and F(10 * 4 + 90 * F(2, 5), 100) == F(76, 100) and 9 + 4 - 2 * 3 == 7
assert 1 - F(150, 1200) == F(7, 8) and round(0.875 * 36 / 150, 2) == 0.21 and round(raiz(0.21), 3) == 0.458 and round(2.576 / 1.96, 3) == 1.314
# errores comunes, en "Se confunde con"
assert 1**2 + 2**2 == 5 and (1 + 2) ** 2 == 9
assert round(raiz(81.4), 2) == 9.02 and round(1 - 1 / raiz(2), 2) == 0.29
# todas las redes con dos casas, en la ficha del intervalo
redes = []
for m in muestras(4, 2):
    y = [CASAS[i] for i in m]
    mitad = 1.96 * raiz((1 - F(2, 4)) * S2(y) / 2)
    redes.append((round(float(media(y)) - mitad, 1), round(float(media(y)) + mitad, 1), abs(float(media(y)) - 5) <= mitad))
assert redes == [(1.6, 4.4, False), (1.2, 6.8, True), (0.8, 9.2, True), (3.6, 6.4, True), (3.2, 8.8, True), (5.6, 8.4, False)]
dice("intervalo", "1.6 a 4.4 | No", "1.2 a 6.8 | Sí", "0.8 a 9.2 | Sí", "3.6 a 6.4 | Sí", "3.2 a 8.8 | Sí", "5.6 a 8.4 | No", "4 de 6")
dice("sumatorias", "suman 5", "es 9"), dice("error-estandar", "es de 9.02"), dice("cuanta-gente", "Baja 29 %")
print("Capítulo 1: teoremas, ejemplos y problemas, sin diferencias.")
