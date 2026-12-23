"""Rehace los números de didactica.md. Correr: python3 docs/investigacion/didactica-cuentas.py"""
import re
from fractions import Fraction as F
from itertools import combinations
from math import sqrt
from pathlib import Path

FICHAS = Path(__file__).resolve().parents[2] / "contenido" / "fichas"


def cerca(a, b, tol):
    assert abs(float(a) - b) <= tol, f"sale {float(a)} y el informe dice {b}"


# Valor p: los 70 repartos de ocho hogares, cuatro con programa.
y = [10, 12, 13, 17, 15, 18, 19, 20]
repartos = list(combinations(range(8), 4))
dif = [abs(F(sum(y[i] for i in r), 4) - F(sum(y) - sum(y[i] for i in r), 4)) for r in repartos]
p = [F(sum(d >= x for d in dif), 70) for x in dif]
assert len(repartos) == 70
assert [(x, dif.count(x)) for x in (6, 5, F(9, 2), 4)] == [(6, 2), (5, 2), (F(9, 2), 2), (4, 4)]
assert sorted(set(p))[:4] == [F(2, 70), F(4, 70), F(6, 70), F(10, 70)]
assert p[repartos.index((4, 5, 6, 7))] == F(4, 70)
for corte, cuantos in ((F(5, 100), 2), (F(6, 100), 4), (F(10, 100), 6), (F(20, 100), 10)):
    k = sum(x <= corte for x in p)
    assert k == cuantos and F(k, 70) <= corte
cerca(F(2, 70), 0.029, 5e-4), cerca(F(4, 70), 0.057, 5e-4), cerca(F(6, 70), 0.086, 5e-4), cerca(F(10, 70), 0.143, 5e-4)

# El paso en blanco: las cuatro casas, con programa en A y B y un corte de 0.70.
casas = [5, 6, 6, 8]
t = [abs(F(sum(casas[i] for i in r), 2) - F(sum(casas) - sum(casas[i] for i in r), 2)) for r in combinations(range(4), 2)]
q = [F(sum(d >= x for d in t), 6) for x in t]
assert sum(x <= F(7, 10) for x in q) == 4

# Intervalo: las seis redes del pueblo de cuatro casas (2, 4, 6 y 8; promedio 5).
redes = []
for a, b in combinations((2, 4, 6, 8), 2):
    m, ee = (a + b) / 2, sqrt((1 - 2 / 4) * ((a - b) ** 2 / 2) / 2)
    redes.append((round(m - 1.96 * ee, 1), round(m + 1.96 * ee, 1), m - 1.96 * ee <= 5 <= m + 1.96 * ee))
assert redes == [(1.6, 4.4, False), (1.2, 6.8, True), (0.8, 9.2, True), (3.6, 6.4, True), (3.2, 8.8, True), (5.6, 8.4, False)]

# Efecto de diseño: (puntos, entrevistas por punto, ICC, deff, valen, si usa b, si usa la raíz)
for c, b, icc, deff, valen, con_b, con_raiz in (
    (60, 20, 0.10, 2.9, 414, 400, 705),
    (80, 15, 0.05, 1.7, 706, 686, 920),
    (50, 12, 0.15, 2.65, 226, 214, 369),
    (40, 25, 0.08, 2.92, 342, 333, 585),
):
    d = 1 + (b - 1) * icc
    cerca(d, deff, 1e-9), cerca(c * b / d, valen, 0.5), cerca(c * b / (1 + b * icc), con_b, 0.5), cerca(c * b / sqrt(d), con_raiz, 0.5)
cerca(196 * sqrt(0.25 / (1200 / 2.9)), 4.8, 0.05)

# Lo que se contó en las fichas (el 23 de diciembre de 2026).
completas = demostraciones = explica = blancos = 0
for f in FICHAS.glob("*.md"):
    s = f.read_text(encoding="utf8")
    demostraciones += "\n## Demostración\n" in s
    if "\n## Explícalo sin mirar\n" in s:
        completas += 1
        explica += len(re.findall(r"^1\. ", s.split("\n## Explícalo sin mirar\n")[1], re.M))
        blancos += "paso que falta" in s
print(f"Todo cuadra. Fichas completas {completas}, demostraciones {demostraciones}, preguntas para explicar {explica}, fichas con un paso en blanco {blancos}.")
