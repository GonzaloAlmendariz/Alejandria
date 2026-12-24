"""Rehace los números que citan las dinámicas del laboratorio."""
import json
from itertools import combinations
from math import erf, exp, pi, sqrt

from comun import RAIZ, cerca

L = {a.stem: a.read_text(encoding="utf8") for a in (RAIZ / "contenido" / "laboratorio").glob("*.md")}
C = json.loads((RAIZ / "src" / "figuras" / "ciudad.json").read_text(encoding="utf8"))


def media(l):
    return sum(l) / len(l)


def S2(l):
    m = media(l)
    return sum((x - m) ** 2 for x in l) / (len(l) - 1)


def dice(cual, *trozos):
    for t in trozos:
        assert t in L[cual], f"laboratorio {cual}: no encuentro {t!r}"


def gemelo(cual, valor, tol=0.006):
    r = float(L[cual].split(":::respuesta ")[1].split()[0])
    assert abs(r - valor) <= tol, (cual, r, valor)


# La montaña: cuatro errores estándar de ancho.
Y = C["parecidos"]
for n, t in ((100, 3.3), (25, 7.0), (400, 1.3)):
    cerca(2 * 1.96 * sqrt((1 - n / 900) * S2(Y) / n), t, 0.05)
dice("montana", "3.3 soles", "son 7.0", "son 1.3")
gemelo("montana", 1.96 * 12 / 6)


# Pueblos: el error sale de las seis visitas posibles, no de la fórmula.
def seis(c):
    return sqrt(media([(media(p) - media(c)) ** 2 for p in combinations(c, 2)]))


P = {"Alisos": (3, 4, 6, 7), "Sauces": (2, 3, 7, 8), "Cedros": (1, 5, 5, 9), "Olmos": (2, 2, 8, 8)}
assert sorted(P, key=lambda k: seis(P[k])) == ["Alisos", "Sauces", "Cedros", "Olmos"]
assert max(P, key=lambda k: max(P[k]) - min(P[k])) == "Cedros"
distancia = {k: media([abs(x - 5) for x in c]) for k, c in P.items()}
assert distancia["Sauces"] > distancia["Cedros"]
for c in P.values():
    cerca(seis(c), sqrt(S2(c) / 4))
gemelo("inventa", seis((4, 4, 10, 10)))
cerca(seis((3, 7, 7, 11)), 1.63, 0.005)

# El filtro.
cerca(81 / (81 + 121.5), 0.40)
dice("filtro", "81 dicen que sí", "unos 122", "203 síes", "40 de cada 100")
gemelo("filtro", 100 * 45 / 140)
cerca(100 * 405 / (405 + 0.15 * 450), 86, 0.5)  # segunda apuesta, con la mitad de los hogares en el programa

# Repartos: la brecha de partida más los 3 soles.
o = sorted(Y)
cerca(media(o[:450]) - media(o[450:]) + 3, -12, 0.05)
gemelo("a-quien", -15 + 18)


# Publica o calla: poder con la normal, y promedio de los que salen significativos.
def publican(n):
    e = 20 / sqrt(n / 4)
    a, b = (1.96 * e - 5) / e, (-1.96 * e - 5) / e
    acumula = [(1 + erf(z / sqrt(2))) / 2 for z in (a, b)]
    altura = [exp(-z * z / 2) / sqrt(2 * pi) for z in (a, b)]
    p = 1 - acumula[0] + acumula[1]
    return p, 5 + e * (altura[0] - altura[1]) / p


p, d = publican(200)
assert 0.41 < p < 0.44
cerca(d, 7.6, 0.06)
p, d = publican(500)
assert 0.78 < p < 0.82 and d < 5.8
p, d = publican(50)
cerca(d, 13.6, 0.05)  # segunda apuesta
dice("publica", "7.6 en vez de 5", "8 de cada 10")
gemelo("publica", 2 * 2.8**2 * 100 / 4)
gemelo("sube-baja", 120 - 50 * 0.6)

# Dos etapas en La Ciudad con vecinos mezclados.
Z = C["mezclados"]
MZ = [[Z[k] for k in range(900) if (k // 150) * 6 + (k % 30) // 5 == m] for m in range(36)]


def dos(m, k):
    entre = (1 - m / 36) * S2([media(l) for l in MZ]) / m
    return sqrt(entre + (1 - k / 25) * media([S2(l) for l in MZ]) / (m * k))


cerca(dos(6, 22), 1.91, 0.005)
cerca(dos(20, 4), 1.09, 0.005)
assert 6 * (60 + 22 * 15) <= 2400 and 20 * (60 + 4 * 15) == 2400
dice("encargo", "132 entrevistas y un error de 1.91", "80 entrevistas y 1.09")
cerca(1.91 * sqrt(132 / 80), 2.45, 0.005)  # el error de la segunda apuesta, si solo contara el número de entrevistas
cerca(sqrt((1 - 132 / 900) * S2(Z) / 132), 0.73, 0.005)  # sortear 132 hogares uno por uno
# Repartir por manzanas frente a hogares: las 18 manzanas de cada grupo son la mitad de las 36.
for cual, veces in (("mezclados", 2.8), ("parecidos", 4.5)):
    V = C[cual]
    cerca(sqrt(25 * S2([media([V[k] for k in range(900) if (k // 150) * 6 + (k % 30) // 5 == m]) for m in range(36)]) / S2(V)), veces, 0.06)
dice("a-quien", "casi tres veces mayor", "pasa de cuatro veces")
gemelo("encargo", sqrt(9 * 0.95 / 0.05))
gemelo("auditoria", 4 * sqrt(1 + 11 * 0.10), 0.01)


# La segunda visita: sesgo de quien responde a la primera y a la tercera.
def sesgo(q):
    return sum(a * b for a, b in zip(q, Z)) / sum(q) - media(Z)


abre = [max(0.15, min(0.9, 1.05 - 0.025 * g)) for g in Z]
assert 0.47 < media(abre) < 0.55
una, tres = sesgo(abre), sesgo([1 - (1 - x) ** 3 for x in abre])
assert 0.45 < tres / una < 0.58, tres / una
cerca(tres, -1.9, 0.1)  # segunda apuesta
dice("segunda", "cerca de la mitad", "se equivoca la mitad")
gemelo("segunda", 20 - 24)
