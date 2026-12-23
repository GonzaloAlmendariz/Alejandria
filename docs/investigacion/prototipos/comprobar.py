"""Rehace los números que muestran los tres prototipos. Uso: python3 docs/investigacion/prototipos/comprobar.py"""
import json
from fractions import Fraction as F
from math import sqrt
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[3]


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
    print(f"error estándar con {n}: {sqrt((1 - n / 900) * S * S / n):.2f}")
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
    print(f"covarianza: a favor {float(a):.2f}, en contra {float(b):.2f}, resultado {float(c):.2f}")

# 3. Efecto de diseño: cada fila de la tabla suma 1 + (b - 1) rho
for b in (1, 2, 3, 4, 6, 12):
    for k in range(21):
        rho, n = F(k, 20), 12
        tabla = [[1 if i == j else rho if i // b == j // b else 0 for j in range(n)] for i in range(n)]
        assert all(sum(f) == 1 + (b - 1) * rho for f in tabla)
assert 1 + 3 * F(1, 4) == F(7, 4) and f"{12 / 1.75:.1f}" == "6.9"
print("Los tres prototipos cuadran.")
