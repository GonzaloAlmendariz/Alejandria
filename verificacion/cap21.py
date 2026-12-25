"""Capítulo 21: cuestionarios. Proceso de respuesta, escalas, aquiescencia, recuerdo, kappa e índice de recomendación."""
import math
import random

from comun import *  # noqa: F403

random.seed(21)
prod = math.prod

# Proceso de respuesta.
cerca(prod((.95, .8, .95, .9)), .65, .005), cerca(prod((.95, .95, .95, .9)), .77, .005), cerca(prod((1, .8, .95, .9)), .68, .005)
cerca(.9 * .8 * .9, .648), cerca(.7 * .9, .63)

# Pregunta doble.
assert 80 + 70 + 10 + 40 == 200 and F(150, 200) == F(3, 4) and F(90, 200) == F(45, 100) and F(80 + 40, 200) == F(6, 10)

# Escalas: con opiniones parejas, el centro de cada casillero conserva 1 - 1/k².
for k, dice_ in ((2, .75), (3, .889), (5, .96), (7, .98), (11, .992), (4, .9375)):
    M = 60 * k
    x = [F(2 * i + 1, 2 * M) for i in range(M)]
    g = [F(int(v * k) * 2 + 1, 2 * k) for v in x]
    r2 = (media([a * b for a, b in zip(x, g)]) - media(x) * media(g)) ** 2 / (media([a * a for a in x]) - media(x) ** 2) / (media([a * a for a in g]) - media(g) ** 2)
    cerca(1 - 1 / k ** 2, dice_, .0006), cerca(r2, 1 - 1 / k ** 2, .0006)
assert [v < 50 for v in (5, 20, 45, 55, 80, 95)] == [True] * 3 + [False] * 3 and 45 // 20 == 55 // 20 == 2 and 5 // 20 != 45 // 20

# Aquiescencia.
for _ in range(40):
    a, t = F(random.randint(0, 50), 100), F(random.randint(0, 100), 100)
    mas, menos = a + (1 - a) * t, a + (1 - a) * (1 - t)
    assert mas + menos - 1 == a and (mas - a) / (1 - a) == t
cerca(.48 / .84, .57, .002), cerca(1.96 * sqrt(.64 * .36 / 300 + .52 * .48 / 300), .078, .0005)

# Orden de las preguntas.
marg = lambda p, q, n, m=None: 196 * sqrt(p * (1 - p) / n + q * (1 - q) / (m or n))
cerca(marg(.48, .38, 500), 6.1, .02), cerca(10 - marg(.48, .38, 500), 3.9, .02), cerca(10 + marg(.48, .38, 500), 16.1, .02)
cerca(98 / 20 + 196 * sqrt(.24 / 400), 9.7, .01)

# Período de recuerdo: suma día a día, con pasos muy cortos, contra la fórmula.
sesgo = lambda d, t, o: t / d - o * d / 2
for d, t, o in ((7, 1, .02), (30, .5, .01), (6, 1, .02), (14, 1, .02)):
    K = 20000
    declara = sum(1 - o * d * (i + .5) / K for i in range(K)) * d / K + t
    cerca(declara / d - 1, sesgo(d, t, o), 1e-9)
for d, s, e, o in ((7, 14.3, 7, 7.3), (10, 10, 10, 0), (14, 7.1, 14, -6.9), (30, 3.3, 30, -26.7)):
    cerca(100 / d, s, .05), cerca(d, e), cerca(100 * sesgo(d, 1, .02), o, .06)
assert F(20, 30) * 6 == 4 and 4 * F(94, 100) == F(376, 100) and sqrt(2 / .02) == 10
cerca(3.76 + 2 / 3, 4.43, .004), cerca(4.4267 / 6, .738, .0005), cerca(100 * sesgo(6, 1, .02), 10.7, .04), cerca(1 / 6, .167, .0005)
cerca(sqrt(1 / 6 / 700), .0154, .00005), cerca(sqrt(1 / 6 / 3000), .0075, .00005), cerca(.0154 * 6, .09, .003), cerca(.0075 * 6, .045, .006)
ecm = lambda d, lam=1 / 6, n=100: lam / (n * d) + (lam * sesgo(d, 1, .02)) ** 2
mejor = min((x / 100 for x in range(300, 4000)), key=ecm)
assert 10 < mejor < 11.5
cerca(1.073 - .931, .142, .001)

# Entrevista cognitiva y piloto.
ve = lambda n, p, d=1: 1 - (1 - d * p) ** n
cerca(ve(15, .2, .5), .794, .0005), cerca(ve(15, .2, .9), .949, .0005)
assert .5 < ve(7, .2, .5) < .57 and math.ceil(math.log(.2) / math.log(.9)) == 16
cerca(.9 ** 10, .349, .0005)
cerca(-math.log(.05), 3, .005), cerca(1 - .05 ** (1 / 40), .072, .0005), cerca(2.02 * 12 / sqrt(40), 3.8, .04)
assert F(8 * 1200, 60) == 160 and F(3, 40) * 1200 == 90 and F(3, 60) * 2000 == 100
cerca(196 * sqrt(.62 * .38 / 50), 13.5, .06), cerca(98 / sqrt(50), 14, .2), cerca(98 / sqrt(30), 18, .15)

# Traducción y análisis conjunto.
assert (60 - 45, 58 - 49, 15 - 9) == (15, 9, 6) and 600 * 5 * 2 == 6000 and F(1770, 3000) - F(1230, 3000) == F(18, 100)
cerca(marg(.58, .49, 200), 9.7, .05)


# Kappa: contra la correlación, con listas al azar de iguales proporciones.
def kappa(a, b):
    n, cs = len(a), set(a) | set(b)
    po = F(sum(x == y for x, y in zip(a, b)), n)
    pe = sum(F(a.count(k), n) * F(b.count(k), n) for k in cs)
    return po, pe, (po - pe) / (1 - pe)


assert kappa([1, 1, 0, 0], [1, 0, 0, 0]) == (F(3, 4), F(1, 2), F(1, 2)) and kappa([1, 1, 0, 0], [1, 0, 1, 0])[2] == 0
for _ in range(60):
    n = random.randint(4, 12)
    a = [1] * random.randint(1, n - 1)
    a += [0] * (n - len(a))
    b = random.sample(a, n)
    po, pe, k = kappa(a, b)
    p, p11 = F(sum(a), n), F(sum(x * y for x, y in zip(a, b)), n)
    assert k == (p11 - p * p) / (p * (1 - p)) == 1 - (1 - po) / (2 * p * (1 - p)) and pe == 1 - 2 * p * (1 - p) and 1 - po == 2 * (p - p11)
    assert -pe / (1 - pe) <= k <= 1
A, B = [1] * 50 + [0] * 150, [1] * 40 + [0] * 10 + [1] * 20 + [0] * 130
assert kappa(A, B) == (F(85, 100), F(6, 10), F(5, 8))
ee = sqrt(.85 * .15 / 200) / .4
cerca(ee, .063, .0005), cerca(.625 - 1.96 * ee, .501, .0006), cerca(.625 + 1.96 * ee, .749, .0006)
cerca(1 / (2 * .04 * .96), 13, .05), cerca(2 * .04 * .96, .077, .0003), cerca(1 / .42, 2.4, .02)
assert (100 - 90) / 2 == 5 and 10 - 5 == 5

# Índice de recomendación: enumera todas las muestras de tres personas de una población chica, con reemplazo.
v = lambda p, d: p + d - (p - d) ** 2
P = [1, 1, 0, -1]
todas = [F(a + b + c, 3) for a in P for b in P for c in P]
assert media(todas) == F(1, 4) and media([(x - F(1, 4)) ** 2 for x in todas]) == v(F(1, 2), F(1, 4)) / 3 and v(F(1, 2), F(1, 4)) == F(11, 16)
for i in range(21):
    for j in range(21 - i):
        p, d = F(i, 20), F(j, 20)
        assert v(p, d) == p * (1 - p) + d * (1 - d) + 2 * p * d <= 1
assert v(F(1, 2), F(1, 2)) == 1 and v(F(1, 2), F(1, 5)) == F(61, 100) and v(F(1, 4), F(1, 20)) == F(26, 100) and v(F(55, 100), F(35, 100)) == F(86, 100)
m = lambda p, d, n: 196 * sqrt(v(p, d) / n)
cerca(.61 / 400, .001525), cerca(sqrt(.001525), .0391, .0001), cerca(m(.5, .2, 400), 7.7, .05), cerca(sqrt(2) * 7.65, 10.8, .03), cerca(196 / 20, 9.8), cerca(98 / 20, 4.9)
cerca(m(.25, .05, 500), 4.5, .04), cerca(m(.55, .35, 500), 8.1, .04), cerca(sqrt(288), 17, .05), cerca(196 * sqrt(.24 / 900), 3.2, .01)
cerca(30 - 100 * 1.96 * sqrt(.61 / 399), 22.3, .05), cerca(30 + 100 * 1.96 * sqrt(.61 / 399), 37.7, .05)

comprueba("respuesta-pasos", 100 * .9 * .7 * .9)
comprueba("redaccion", (300 - 200) + (260 - 200))
comprueba("escalas", 100 * (1 - F(1, 16)))
comprueba("aquiescencia", 100 * (.7 + .45 - 1), 100 * F(55, 85))
comprueba("orden-preguntas", marg(.6, .5, 400))
comprueba("recuerdo", 100 * sesgo(30, .5, .01), sqrt(2 * 2 / .04))
comprueba("cognitiva", 100 * ve(10, .1))
comprueba("prueba-piloto", 300 / 60)
comprueba("traduccion", 20 - 8)
comprueba("conjunto", 100 * (F(1120, 2000) - F(880, 2000)))
comprueba("kappa", (F(8, 10) - F(1, 2)) / F(1, 2), (F(9, 10) - F(82, 100)) / F(18, 100))
comprueba("nps", m(.4, .3, 900), math.ceil(1.96 ** 2 * .61 / .0025))
print("Capítulo 21: preguntas, escalas, recuerdo, pruebas, acuerdo e índices, sin diferencias.")
