"""Capítulo 96: análisis de una encuesta en R."""
from fractions import Fraction as F
from math import sqrt

from comun import *  # noqa: F403

prom = lambda x: F(sum(x), len(x))  # noqa: E731

# Lectura de código
assert prom([round(sqrt(v)) for v in (4, 9, 16)]) == 3
comprueba("leer-codigo", round(prom((2, 4, 9)) * 10), 900)

# Etiquetas, orden y vacíos
assert prom((1, 2, 2, 9, 1)) == 3 and prom((1, 2, 2, 1)) == F(3, 2)
comprueba("leer-sav", prom((30, 42, 48)))
niveles = sorted(("10", "20", "5"))
m = {"Distancia": 21, "Espera": 38, "Horario": 14, "Otros": 19, "Trato": 8}
assert sum(m.values()) == 100 and sorted(m) == list(m)
assert sorted((k for k in m if k != "Otros"), key=lambda k: -m[k]) == ["Espera", "Distancia", "Horario", "Trato"]
comprueba("factores-r", sum(1 + niveles.index(v) for v in ("10", "20", "5")), 600 - 240)
assert 300 + 170 + 30 == 500
sexo = ["mujer"] * 430 + ["hombre"] * 350 + [None] * 20
comprueba("vacios-r", prom((1200, 1800, 1500)), sum(s is not None and s != "mujer" for s in sexo))
assert len(sexo) == 800 and sum(s != "mujer" for s in sexo) == 370

# Recodificación: borde izquierdo o derecho
edad, cortes = (18, 34, 35, 59, 60, 82), (18, 35, 60, 10 ** 6)
izq = [[e for e in edad if a <= e < b] for a, b in zip(cortes, cortes[1:])]
der = [[e for e in edad if a < e <= b] for a, b in zip(cortes, cortes[1:])]
assert izq == [[18, 34], [35, 59], [60, 82]] and der == [[34, 35], [59, 60], [82]]
comprueba("recodificar-r", 90 + 110, 1000 - 420 - 310 - 255)

# Porcentajes por grupo
assert F(90, 120) == F(3, 4) and F(20, 80) == F(1, 4) and F(90, 200) == F(45, 100) and round(100 * 90 / 110) == 82
comprueba("porcentajes-grupo-r", 100 * F(60, 90), 8)

# Diseño: conglomerados dentro de cada estrato, como dice el teorema del último conglomerado
Y = {"urbana": (300, [(30, 26), (22, 18), (28, 26)]), "rural": (100, [(12, 16), (10, 8), (14, 12)])}
N = sum(w * 6 for w, _ in Y.values())
T = sum(w * 100 * sum(map(sum, u)) for w, u in Y.values())
R = F(T, N)
assert N == 2400 and R == 2175
z = {k: [w * sum(100 * y - R for y in c) / N for c in u] for k, (w, u) in Y.items()}
var = lambda x: F(len(x), len(x) - 1) * sum((v - prom2(x)) ** 2 for v in x)  # noqa: E731
prom2 = lambda x: sum(x) / len(x)  # noqa: E731
ee = sqrt(sum(var(x) for x in z.values()))
cerca(ee, 193, .5)
solo = [a + b for a, b in zip(z["urbana"], z["rural"])]
cerca(sqrt(var(solo)), 227, .5)
todos = [100 * y for _, u in Y.values() for c in u for y in c]
assert prom(todos) == 1850
cerca(sqrt(sum((y - 1850) ** 2 for y in todos) / 11 / 12), 220, .5)
t4 = 2.776445
cerca(2175 - t4 * ee, 1640, .5), cerca(2175 + t4 * ee, 2710, .5)
for k, media, error, a, b in (("rural", 1200, 153, 776, 1624), ("urbana", 2500, 252, 1801, 3199)):
    medias = [100 * prom(c) for c in Y[k][1]]
    assert prom2(medias) == media
    e = sqrt(var(medias) / 9)
    cerca(e, error, .5), cerca(media - t4 * e, a, .5), cerca(media + t4 * e, b, .5)
comprueba("declarar-diseno", 600 * 250 + 300 * 80, len({m for _ in range(5) for m in range(1, 13)}))
comprueba("tablas-diseno", 40 - 8, 46 + 1.96 * 2.5)

# Funciones, gráficos y entregas
assert [round(100 * float(prom(x)), 1) for x in ((1, 1, 0, 1), (1, 1, 1, 1), (0, 1, 0))] == [75, 100, 33.3]
comprueba("muchas-preguntas", 60 * 2 - 1, 100 * prom((1, 0, 1, 1)))
comprueba("grafico-r", 54 + 1.96 * 3, 8 * 2)
assert f"{80101:06d}" == "080101"
comprueba("llevar-excel", 1000 - 380, 3)
comprueba("informe-r", 25 * 2 * 3, 25 - 11)
comprueba("errores-r", 1, sum(not v.isdigit() for v in ("12", "15", "no sabe", "9", "s/d")))
