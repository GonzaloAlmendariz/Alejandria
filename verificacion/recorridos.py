"""Rehace los números que muestran los recorridos: las figuras por pasos de src/figuras/recorridos."""
import json
from fractions import Fraction as F
from itertools import combinations
from math import sqrt
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]


def media(a):
    return sum(a) / len(a)


def var(a):
    m = media(a)
    return sum((x - m) ** 2 for x in a) / (len(a) - 1)


# 1. Del hogar al promedio
y = json.loads((RAIZ / "src/figuras/ciudad.json").read_text())["parecidos"]
S = sqrt(var(y))
assert len(y) == 900 and f"{media(y):.1f}" == "21.6" and f"{S:.1f}" == "9.0"
for n in (4, 9, 25):
    assert f"{sqrt((1 - n / 900) * S * S / n):.2f}" == {4: "4.50", 9: "2.99", 25: "1.78"}[n]
assert f"{sqrt((1 - 9 / 900) * S * S / 9):.2f}" == "2.99"

# 2. Covarianza: suma de áreas a favor, en contra y resultado
CASOS = [
    ([(2, 3), (4, 2), (5, 6), (7, 5), (9, 9)], F(25, 4)),
    ([(2, 8), (4, 9), (5, 4), (7, 6), (9, 2)], None),
    ([(2, 5), (3, 8), (5, 2), (7, 8), (8, 5)], F(0)),
]
for p, cov in CASOS:
    xs, ys = [F(a) for a, _ in p], [F(b) for _, b in p]
    pr = [(a - media(xs)) * (b - media(ys)) for a, b in zip(xs, ys)]
    a, b = sum(v for v in pr if v > 0), -sum(v for v in pr if v < 0)
    c = (a - b) / (len(p) - 1)
    # La misma cuenta por la forma corta
    assert c == (sum(u * v for u, v in zip(xs, ys)) - len(p) * media(xs) * media(ys)) / (len(p) - 1)
    assert cov is None or c == cov

# 3. Efecto de diseño: cada fila de la tabla suma 1 + (b - 1) rho
for b in (1, 2, 3, 4, 6, 12):
    for k in range(21):
        rho, n = F(k, 20), 12
        tabla = [[1 if i == j else rho if i // b == j // b else 0 for j in range(n)] for i in range(n)]
        assert all(sum(f) == 1 + (b - 1) * rho for f in tabla)
assert 1 + 3 * F(1, 4) == F(7, 4) and f"{12 / 1.75:.1f}" == "6.9"

# 4. Una receta para tres listas: las casas, una muestra y los promedios posibles
CASAS = [F(v) for v in (2, 4, 6, 8)]
PARES = list(combinations(CASAS, 2))
PROMEDIOS = [media(p) for p in PARES]
S2, V = var(CASAS), sum((m - 5) ** 2 for m in PROMEDIOS) / 6
assert S2 == F(20, 3) and f"{sqrt(S2):.2f}" == "2.58"
assert var(PARES[2]) == 18 and PARES[2] == (2, 8)
assert V == F(5, 3) == F(1, 2) * S2 / 2 and S2 / V == 4 and f"{sqrt(V):.2f}" == "1.29"
# La estimada, 1/2 por s2 entre 2, acierta en promedio
assert sum(F(1, 2) * var(p) / 2 for p in PARES) / 6 == V

# 5. Una casa por calle: la fórmula contra la lista de muestras posibles
for calles, dentro, total in [(((2, 4), (6, 8)), 4, F(1, 2)), (((2, 6), (4, 8)), 16, F(2)), (((2, 8), (4, 6)), 20, F(5, 2))]:
    k = [[F(v) for v in c] for c in calles]
    posibles = [(a + b) / 2 for a in k[0] for b in k[1]]
    lista = sum((m - 5) ** 2 for m in posibles) / 4
    assert lista == sum(F(1, 4) * F(1, 2) * var(c) for c in k) == total
    assert sum(sum((v - media(c)) ** 2 for v in c) for c in k) == sum(var(c) for c in k) == dentro
assert sum((v - 5) ** 2 for v in CASAS) == 20 and f"{sqrt(0.5):.2f}" == "0.71"

# 6. La soga más corta
y, x = (6, 6, 12), (1, 2, 3)
soga = lambda a, b: sum((v - a - b * u) ** 2 for u, v in zip(x, y))
assert [soga(4, 1), soga(10, -1), soga(0, 4), soga(2, 3)] == [26, 38, 8, 6]
assert all(soga(F(a, 4), F(b, 4)) >= 6 for a in range(-40, 60) for b in range(-20, 40))
e = [v - 2 - 3 * u for u, v in zip(x, y)]
assert e == [1, -2, 1] and sum(e) == 0 and sum(u * v for u, v in zip(e, x)) == 0
assert 3 * 2 + 6 * 3 == 24 == sum(y) and 6 * 2 + 14 * 3 == 54 == sum(u * v for u, v in zip(x, y))
print("Recorridos: los seis cuadran.")
