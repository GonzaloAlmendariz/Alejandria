"""Capítulo 110: conocimientos, actitudes, creencias y maneras de contestar."""
from fractions import Fraction as F
from itertools import product
from comun import *  # noqa: F403

# --- corrección por adivinar: se recorren todos los resultados posibles ---
for k in range(2, 8):
    assert F(1, k) - F(k - 1, k) * F(1, k - 1) == 0
    for u in range(k - 1):
        r = k - u
        assert F(1, r) - F(r - 1, r) * F(1, k - 1) == F(u, (k - u) * (k - 1))
P = lambda b, m, k: b - F(m, k - 1)
for k, c0, t in product((2, 3, 4, 5), (0, 3), (1, 4)):
    m = v = 0
    for z in product(range(k), repeat=t):
        b = c0 + sum(x == 0 for x in z); p = P(b, c0 + t - b, k); m += p; v += (p - c0) ** 2
    assert F(m, k ** t) == c0 and F(v, k ** t) == F(t, k - 1)
assert P(12, 6, 4) == 10 and P(11, 0, 4) == 11 and round(float(F(8, 3)) ** .5, 1) == 1.6
assert P(50, 45, 4) == 35 and round(float(P(44, 26, 4)), 1) == 35.3 and 10 + F(10, 4) == 12.5
comprueba("puntaje-corregido", P(22, 8, 5), 14 + F(16, 4), F(1, 2) - F(1, 2) * F(1, 4))

# --- autoeficacia ---
assert F(95 + 80 + 50 + 15, 4) == 60 and F(70 + 40 + 25 + 10, 4) == 36.25
comprueba("autoeficacia", F(90 + 70 + 40 + 20 + 5, 5), 100 * .57 ** 2)

# --- Guttman ---
X = ["11111", "11110", "11100", "11010", "11000", "10100", "10000", "00000"]
fuera = lambda p: sum(a != b for a, b in zip(p, "1" * p.count("1") + "0" * 5))
E = sum(map(fuera, X)); si = [F(sum(p[j] == "1" for p in X), 8) for j in range(5)]
R, M = 1 - F(E, 40), sum(max(q, 1 - q) for q in si) / 5
assert E == 4 and R == F(9, 10) and M == F(7, 10) and (R - M) / (1 - M) == F(2, 3)
assert [float(100 * q) for q in si] == [87.5, 62.5, 50, 37.5, 12.5]
comprueba("escala-guttman", 1 - F(12, 120), F(90 + 80 + 50 + 80, 4))

# --- distancia social ---
N = [40, 22, 8, 8, 7, 9, 6]
assert sum(N) == 100 and [sum(N[:i]) for i in range(1, 7)] == [40, 62, 70, 78, 85, 94] and sum((i + 1) * x for i, x in enumerate(N)) == 271
comprueba("distancia-social", F(100 * (84 + 36 + 20), 200), F(5 + 6 + 8, 10))

# --- diferencial semántico y termómetro ---
assert abs((1.2 + .6 + 1.8) / 3 - 1.2) < 1e-9 and abs((.4 - .8 + 2.2) / 3 - .6) < 1e-9
comprueba("diferencial-semantico", F(2 + 1 - 1 + 2, 4), 8 - 2)
assert round((20 + 20 - 20) / 3, 1) == 6.7 and round((80 + 50 + 70) / 3, 1) == 66.7
comprueba("termometro-sentimientos", F(20 + 10 + 30, 3), F(80 - 60, 10))

# --- izquierda y derecha ---
g = lambda x: F(10, 9) * (F(str(x)) - 1)
assert g(1) == 0 and g(10) == 10 and round(float(g(5.2)), 2) == 4.67 and round(float(g(5)), 2) == 4.44 and round(float(g(5.4)), 2) == 4.89
assert 180 + 380 + 200 + 240 == 1000 and [round(100 * x / 760, 1) for x in (180, 380, 200)] == [23.7, 50, 26.3]
comprueba("izquierda-derecha", g(5.5), F(100 * 240, 800))

# --- niños ---
c = lambda e, k: F(100 * (e - 1), k - 1)
assert c(4, 5) == 75 and (60 * 62 + 20 * 91) / 80 == 69.25
comprueba("escalas-ninos", c(3, 7), F(100 * 30, 120))

# --- estilos: con x de "sí" y s de costumbre, 70 = x + s y 50 = (100 - x) + s ---
x, s_ = F(70 + 100 - 50, 2), F(70 + 50 - 100, 2)
assert x + s_ == 70 and 100 - x + s_ == 50 and s_ == 10 and abs(9.6 / 20 - .48) < 1e-9
L = [5, 1, 5, 5, 3, 1, 5, 5, 2, 5, 1, 5, 5, 4, 5, 1, 3, 5, 4, 3]
assert sum(v in (1, 5) for v in L) == 14 and len(L) == 20
comprueba("estilos-respuesta", F(100 * 14, 20), x)

# --- deseabilidad, asociación implícita, normas ---
assert 3 + 6 == 9 and 5 + 8 == 13 and round(100 * .3 ** 2) == 9
comprueba("escala-deseabilidad", 4 + 5, 100 * .4 ** 2)
assert (820 - 700) / 300 == .4 and round(.4 * .4, 2) == .16 and round(.65 * .4, 2) == .26
comprueba("asociacion-implicita", F(900 - 750, 250), .7 * .4)
assert 78 - 45 == 33 and 10 * (3 + 5 + 4 + 6 + 4 + 5) / 6 == 45
comprueba("normas-sociales", 82 - 47, 33 - 25)
