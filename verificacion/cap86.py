"""Capítulo 86: números de serie, temas no vistos, dos pasadas, cuadros, residuos, votos y promedios."""
from itertools import combinations, product
from math import comb, log, sqrt
from comun import *  # noqa: F403

# Números de serie: todas las muestras de listas chicas.
serie = lambda m, k: m + F(m, k) - 1
for N in range(2, 11):
    for k in range(1, N + 1):
        L = [max(c) for c in combinations(range(1, N + 1), k)]
        for x in range(k, N + 1):
            assert F(L.count(x), len(L)) == F(comb(x - 1, k - 1), comb(N, k)) and x * comb(x - 1, k - 1) == k * comb(x, k)
        assert sum(comb(x - 1, k - 1) for x in range(k, N + 1)) == comb(N, k)
        assert media([F(x) for x in L]) == F(k * (N + 1), k + 1)
        assert media([F(x * (x + 1)) for x in L]) == F(k * (N + 1) * (N + 2), k + 2)
        e = [serie(x, k) for x in L]
        assert media(e) == N and media([(x - N) ** 2 for x in e]) == F((N + 1) * (N - k), k * (k + 2))
        assert media([(x - F(k * (N + 1), k + 1)) ** 2 for x in map(F, L)]) == F(k * (N + 1) * (N - k), (k + 1) ** 2 * (k + 2))
assert [serie(x, 2) for x in (2, 3, 4, 5)] == [2, F(7, 2), 5, F(13, 2)] and F(6 * 3, 2 * 4) == F(9, 4)
ee = lambda N, k: sqrt((N + 1) * (N - k) / (k * (k + 2)))
assert serie(140, 5) == 167 and serie(90, 3) == 119 and round(serie(5090, 3)) == 6786
cerca(ee(167, 5), 27.9, .05)
tope = lambda N: comb(140, 5) / comb(N, 5)
assert tope(254) < .05 < tope(253)

# Temas no vistos.
chao = lambda t, a, b: t + F(a * a, 2 * b)
assert chao(24, 6, 4) == F(57, 2) and F(6, 120) == F(5, 100)
cerca(24 + F(19, 20) * F(36, 8), 28.3, .05), cerca(24 / chao(24, 6, 4), .84, .005)

# Dos pasadas: si cada una halla la misma parte, la cuenta es exacta. Si hay casos difíciles, queda corta.
dos = lambda a, b: F(a * a) / (a - b)
for N, p in product((10, 53, 200), (F(1, 4), F(1, 2), F(3, 4))):
    assert dos(p * N, p * (1 - p) * N) == N and 1 - (p * (1 - p) * N) / (p * N) == p
    q = p / 2
    assert dos((p + q) * N, (p * (1 - p) + q * (1 - q)) * N) < 2 * N
cerca(dos(40, 10), 53.3, .05)
assert dos(50, 15) != 50 and dos(60, 20) - 80 == 10

# Cuadro de cosecha.
borde = lambda l, d: ((l + 2 * d) / l) ** 2
assert borde(F(1), F(5, 100)) == F(121, 100) == borde(F(2), F(10, 100))
cerca(borde(5, .05), 1.04, .001)
assert F(10, 25) * 10000 == 4000

# Residuos.
assert F(14, 28) == F(1, 2) and F(7, 7) == 1 and F(21, 35) == F(6, 10) and F(3, 4) * 50 == F(75, 2) and F(6, 10) * 50 == 30

# Votos: el riesgo no pasa de 10 %, sumando todos los caminos cuando los dos empatan.
T = lambda s, g, p: (2 * s) ** g * (2 - 2 * s) ** p
cerca(T(.6, 30, 20), 2.7, .05)
vivos, para = {(0, 0): 1.0}, 0.0
for _ in range(400):
    sig = {}
    for (g, p), w in vivos.items():
        for g2, p2 in ((g + 1, p), (g, p + 1)):
            if T(.6, g2, p2) >= 10:
                para += w / 2
            else:
                sig[g2, p2] = sig.get((g2, p2), 0) + w / 2
    vivos = sig
assert .05 < para <= .10
esperadas = lambda s, r=.1: (log(1 / r) + log(2 * s) / 2) / (s * log(2 * s) + (1 - s) * log(2 - 2 * s))
cerca(esperadas(.6), 119, .5)
assert 1.2 ** 131 > 10

# Promedio por grupo y por persona.
persona = lambda *x: F(sum(v * v for v in x), sum(x))
for x in product(range(1, 7), repeat=3):
    m = F(sum(x), 3)
    assert persona(*x) == m + media([(v - m) ** 2 for v in map(F, x)]) / m and persona(*x) >= m and (persona(*x) == m) == (len(set(x)) == 1)
    assert F(sum(x)) / sum(v * F(1, v) for v in x) == m
assert persona(1, 9) == F(82, 10) and 5 + F(16, 5) == F(82, 10)
cerca(persona(10, 50), 43.3, .05)
cerca(40.5 * (1 + 65.8 ** 2 / 40.5 ** 2), 147, .5)

comprueba("numeros-serie", serie(72, 4), serie(90, 3), ee(1000, 10))
comprueba("temas-no-vistos", chao(15, 8, 4), F(12 * 100, 200))
comprueba("segunda-revision", dos(60, 20), 100 * (1 - F(15, 50)))
comprueba("corte-cosecha", F(48, 160) * 10000, 100 * (borde(F(2), F(1, 10)) - 1))
comprueba("residuos-hogar", F(245, 350), F(65, 100) * 80)
comprueba("auditoria-votos", T(.6, 4, 1), F(2) - 2 * F(55, 100))
comprueba("promedio-persona", persona(20, 40), 40 + F(3600, 40))
print("Capítulo 86: números de serie, temas no vistos, dos pasadas, cuadros, residuos, votos y promedios, sin diferencias.")
