"""Rehace los números que citan las dinámicas del laboratorio."""
import json
from itertools import combinations
from math import erf, exp, lgamma, log, pi, sqrt
from random import Random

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


# Prueba piloto y orden de regiones: se simulan otra vez, con otro generador y el reparto hecho por proporción.
azar = Random(20261223)
VECES = 6000


def error4(n, s):
    return sqrt(sum(x * x * (1 / a - 1 / 225) for a, x in zip(n, s)) / 16)


def segun_piloto(s, k):
    est = [sqrt(S2([azar.gauss(0, x) for _ in range(k)])) for x in s]
    libres, n, quedan = set(range(4)), [k] * 4, 100  # nadie recibe menos de lo que ya tuvo en la prueba
    while True:
        total = sum(est[i] for i in libres)
        bajo = [i for i in libres if quedan * est[i] / total < k]
        if not bajo:
            break
        libres -= set(bajo)
        quedan -= k * len(bajo)
    for i in libres:
        n[i] = quedan * est[i] / total
    return n


def piloto(s, k):
    igual = error4([25] * 4, s)
    e = [error4(segun_piloto(s, k), s) for _ in range(VECES)]
    return 100 * sum(x > igual for x in e) / VECES, 100 * (media(e) / igual - 1)


peor, sube = piloto((7, 8, 9, 10), 5)
cerca(peor, 90, 4)
cerca(sube, 6, 1)
cerca(piloto((3, 4, 6, 15), 5)[1], -15, 2)
dice("piloto", "9 de cada 10 veces", "sube cerca de 6 %", "baja cerca de 15 %")
gemelo("piloto", 80 * 6 / 8)

REGIONES = (45, 41, 47, 43, 48, 40, 46, 44, 42, 45)


def primera(n):
    acierta = exceso = 0
    for _ in range(VECES):
        y = [azar.gauss(p, 100 * sqrt(p / 100 * (1 - p / 100) * 1.5 / n)) for p in REGIONES]
        i = max(range(10), key=y.__getitem__)
        acierta += i == 4
        exceso += y[i] - REGIONES[i]
    return 100 * acierta / VECES, exceso / VECES


bien, exceso = primera(100)
cerca(bien, 23, 2)
cerca(exceso, 9, 0.7)
bien, exceso = primera(1600)
cerca(bien, 60, 4)
cerca(exceso, 1.3, 0.3)
cerca(196 * sqrt(0.48 * 0.52 * 1.5 / 100), 12, 0.5)
dice("regiones", "unas 23 de cada 100", "unos 9 puntos", "cerca de 6 de cada 10", "poco más de 1 punto", "es de unos 12")
gemelo("regiones", sqrt(4**2 + 4**2))

# Muestra elegida a ojo: el mapa sale del código y el resto son cuadros sueltos.
fuente = (RAIZ / "src" / "laboratorio" / "parcelas.ts").read_text(encoding="utf8")
grandes = json.loads(fuente.split("const GRANDES = ")[1].split(";\n")[0])
ocupado = [(x + i, y + j) for x, y, w, h in grandes for i in range(w) for j in range(h)]
assert len(ocupado) == len(set(ocupado)) and all(0 <= x < 20 and 0 <= y < 10 for x, y in ocupado)
tamano = [w * h for _, _, w, h in grandes] + [1] * (200 - len(ocupado))
assert len(tamano) == 101 and tamano.count(1) == 83 and max(tamano) == 16
cerca(media(tamano), 2.0, 0.05)
cerca(sum(t * t for t in tamano) / 200, 6.1, 0.05)
dice("ojo", "101 parcelas", "83 de las 101", "mide en promedio 2.0 cuadros", "promedian 6.1", "una de 16 cuadros")
gemelo("ojo", (40 * 10 + 60 * 60) / 100)

# Resultado sin el programa: tres comparaciones y otra historia previa.
sin, con, con_mas = (16, 18, 20, 24), (11, 13, 15, 22), (7, 11, 15, 22)
assert con[3] - con[2] == 7 and con[3] - sin[3] == -2
paralelo = con[2] + sin[3] - sin[2]
assert (paralelo, con[3] - paralelo) == (19, 3) and sin[2] - con[2] == 5
assert con[1] - con[0] == con[2] - con[1] == sin[1] - sin[0] == sin[2] - sin[1] == 2
de_mas = (con_mas[2] - con_mas[1]) - (sin[2] - sin[1])
assert de_mas == 2 and paralelo + de_mas == 21 and con[3] - paralelo - de_mas == 1
dice("sin-programa", "da 7", "da −2", "llegado a 19 y el efecto es 3", "llegado a 21 y el efecto es 1")
gemelo("sin-programa", (41 - 30) - (33 - 26))

# Los veinte peores centros: se simulan otra vez, con cien centros y la misma parte estable.
def peores(parte):
    sube = lejos = 0
    for _ in range(3000):
        firme = [azar.gauss(0, sqrt(parte)) for _ in range(100)]
        antes = [x + azar.gauss(0, sqrt(1 - parte)) for x in firme]
        van = sorted(range(100), key=antes.__getitem__)[:20]
        lejos -= media([antes[i] for i in van])
        sube += media([firme[i] - antes[i] for i in van])
    return 10 * sube / 3000, 10 * lejos / 3000


sube, lejos = peores(0.5)
cerca(sube, 7, 0.2)
cerca(lejos, 13.9, 0.2)
cerca(peores(0.8)[0], 2.8, 0.2)
cerca(peores(0.2)[0], 11.1, 0.2)
dice("peores", "unos 14 puntos por debajo", "suben solos unos 7 puntos", "suben cerca de 3 puntos", "Con 20 %, cerca de 11")
gemelo("peores", 0.25 * 12)

# Beneficio para los vecinos.
assert 10 - 6 == 4 and 40 * 50 == 2000
cerca(1.96 * sqrt(2 * (6**2 / 20 + 30**2 / 1000)), 4.6, 0.05)
cerca(1.96 * sqrt(2 * 30**2 / 1000), 2.6, 0.05)
dice("vecinos", "La resta da 4", "a unos 4.6 soles", "a unos 2.6")
gemelo("vecinos", 30 - -10)


# Personas que faltan: la mitad baja y la mitad alta quedan a 0.798 desviaciones del promedio.
def falta(baja, alta):
    return 200 * sqrt(2 / pi) * ((1 - alta) - (1 - baja)) / ((1 - alta) + (1 - baja))


cerca(falta(0.5, 0.1), 46, 0.5)
cerca(falta(0.18, 0.02), 14, 0.5)
assert (50 + 10) / 2 == 30 and (18 + 2) / 2 == 10
dice("sin-encontrar", "unos 46 soles", "unos 14 soles")
gemelo("sin-encontrar", (20 * 800 + 50 * 1200) / 70, 0.5)
cerca((50 * 800 + 20 * 1200) / 70, 914, 0.5)  # quitar a las que ganan más

# Subgrupos.
cerca(100 * (1 - 0.95**10), 40, 0.5)
cerca(100 * (1 - 0.95**20), 64, 0.5)
cerca(100 * (1 - 0.995**10), 5, 0.2)
dice("subgrupos", "en las otras 40", "son 64 de cada 100")
gemelo("subgrupos", 100 * (1 - 0.9**3))


# Mirar antes de tiempo: la suma de los datos se sigue sobre una rejilla, sin simular.
def alarma(k, paso=0.05):
    n = 400
    dens = [exp(-((i * paso) ** 2) / 2) / sqrt(2 * pi) for i in range(-n, n + 1)]
    nucleo = [exp(-((j * paso) ** 2) / 2) / sqrt(2 * pi) * paso for j in range(-100, 101)]
    cruzo = 0
    for etapa in range(1, k + 1):
        if etapa > 1:
            dentro = [i for i, d in enumerate(dens) if d]
            nueva = [0.0] * (2 * n + 1)
            for i in dentro:
                d = dens[i]
                for j, w in enumerate(nucleo):
                    q = i + j - 100
                    if 0 <= q <= 2 * n:
                        nueva[q] += d * w
            dens = nueva
        tope = 1.96 * sqrt(etapa) / paso
        for i in range(2 * n + 1):
            if abs(i - n) > tope:
                cruzo += dens[i] * paso
                dens[i] = 0.0
    return 100 * cruzo


for k, v in ((1, 5), (2, 8.3), (5, 14.2), (10, 19.3)):
    cerca(alarma(k), v, 0.4)
dice("mirar-antes", "unos 19 de cada 100", "Con dos ya son 8", "casi cuatro veces")
gemelo("mirar-antes", 100 * (1 - 0.95**2))


# La oferta más baja: el menor de n cálculos parejos entre 170 y 230, con utilidad.
def ganancia(n, u):
    return (200 - 30 * (n - 1) / (n + 1)) * (1 + u) - 200


cerca(ganancia(10, 0.1), -7, 0.05)
cerca(ganancia(2, 0.1), 9, 0.05)
cerca(30 * 9 / 11, 25, 0.5)
dice("ganador", "pierde unos 7 mil soles", "quedó corta en unos 25 mil", "gana unos 9 mil")
gemelo("ganador", 100 - 20 * 2 / 4)


# Una fila: la probabilidad de encontrar j personas se calcula paso a paso, y la espera sale de ahí.
def fila(o, v, tope=3000):
    p = [1.0]
    for j in range(1, tope):
        p.append(p[-1] * o * v / min(j, v))
    total = sum(p)
    return 6 * sum(q * (j - v + 1) / v for j, q in enumerate(p) if j >= v) / total


for o, v, m in ((0.9, 1, 54), (0.8, 1, 24), (0.5, 1, 6), (0.9, 2, 25.6)):
    cerca(fila(o, v), m, 0.05)
assert 54 / 6 == 9 and 24 < 54 / 2
dice("fila", "es de 54 minutos, nueve veces", "baja a 24 minutos, y con 50 % a 6", "de 54 a unos 26 minutos")
gemelo("fila", 0.75 / 0.25 * 15)

# Tareas para la misma fecha.
cerca(100 * 0.8**5, 33, 0.3)
cerca(100 * 0.8**10, 11, 0.3)
cerca(100 * 0.8**2, 64)
assert 0.95**5 < 0.8 < 0.957**5
dice("a-tiempo", "Solo 33 de cada 100", "quedan 11 de cada 100", "más de 95")
gemelo("a-tiempo", 100 * 0.9**3)


# Un plan de ahorro con la casilla marcada: 60 % quiere y solo parte hace trámites.
cerca(100 * 0.6 * 0.3, 18), cerca(100 * (1 - 0.4 * 0.3), 88), cerca(100 * 0.4 * 0.7, 28), cerca(100 * (1 - 0.4 * 0.9), 64)
dice("de-entrada", "Quedan inscritos 88 de cada 100", "los 28 que no hicieron", "quedan 64")
gemelo("de-entrada", 100 - 30 * 0.5)


# El mejor de siete mensajes iguales: esperanza del menor de k binomiales, sumada valor por valor.
def mejora(k, n, q=0.11):
    p = [exp(lgamma(n + 1) - lgamma(j + 1) - lgamma(n - j + 1) + j * log(q) + (n - j) * log(1 - q)) for j in range(n + 1)]
    cola, menor = 1.0, 0.0
    for j in range(n + 1):
        nueva = max(0.0, cola - p[j])
        menor += j * (cola**k - nueva**k)
        cola = nueva
    return 100 * (q - menor / n)


cerca(mejora(7, 200), 3, 0.15), cerca(mejora(7, 2000), 1, 0.1), cerca(mejora(1, 200), 0, 1e-6)
dice("siete-textos", "bajar las faltas en 3 puntos", "cerca de 1 punto", "falta el 11 %")
gemelo("siete-textos", 10 * 0.05)
