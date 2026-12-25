"""Capítulo 39: Bayes en la práctica."""
from math import comb, exp, log
from random import Random

from comun import *  # noqa: F403

M = 4000


def beta(a, b):
    """Función acumulada de una beta, sumando su densidad en una rejilla."""
    l = [(a - 1) * log((i + .5) / M) + (b - 1) * log(1 - (i + .5) / M) for i in range(M)]
    d = [exp(v - max(l)) for v in l]
    t, s, r = sum(d), 0, []
    for v in d:
        s += v
        r.append(s / t)
    return r


def cuantil(F_, q):
    return next(i for i, v in enumerate(F_) if v >= q) / M


# Elección de una previa
v = F(3, 10) * F(7, 10) / F(5, 100) ** 2 - 1
assert v == 83 and F(3, 10) * v == F(249, 10) and F(7, 10) * v == F(581, 10)
b = beta(24.9, 58.1)
cerca(cuantil(b, .025), .21, .005), cerca(cuantil(b, .975), .40, .005)
for (a, t), chica, grande in (((1, 2), 59.1, 60.0), ((10, 20), 55.0, 59.9), ((2, 20), 35.0, 59.5)):
    cerca(100 * F(a + 12, t + 20), chica, .05), cerca(100 * F(a + 1200, t + 2000), grande, .05)
comprueba("elegir-previa", F(2, 10) * F(8, 10) / F(4, 100) ** 2 - 1, 100 * F(14, 40))

# Promedio con previa


def mezcla(m0, v0, y, w):
    p = 1 / F(v0) + 1 / F(w)
    return (F(m0) / v0 + F(y) / w) / p, 1 / p


assert mezcla(7, 2, 4, 2) == (F(11, 2), 1)
assert mezcla(*mezcla(7, 2, 4, 2), 6, 1)[0] == F(23, 4) == mezcla(*mezcla(7, 2, 6, 1), 4, 2)[0]
m1, v1 = mezcla(120, 100, 150, 400)
e1 = sqrt(v1)
assert m1 == 126 and v1 == 80
cerca(e1, 8.9, .05), cerca(126 - 1.96 * e1, 108, .5), cerca(126 + 1.96 * e1, 144, .5), cerca((110 - 126) / e1, -1.79, .005)
cerca(1 - Phi((110 - 126) / e1), .96, .005), cerca(sqrt(500), 22, .5), cerca(150 - 39.2, 111, .5), cerca(150 + 39.2, 189, .5)
assert mezcla(5, 2, 5, 2) == (5, 1)
comprueba("media-bayes", mezcla(4, 1, 10, 2)[0], sqrt(1 / (F(1, 9) + F(1, 16))), 1 - Phi(-1))

# Regresión con previas
for est, ee, peso, fin, err in ((4, 1, .90, 3.6, .9), (5, 3, .50, 2.5, 2.1), (12, 6, .20, 2.4, 2.7)):
    m, w = mezcla(0, 9, est, ee * ee)
    cerca(F(9, 9 + ee * ee), peso, 1e-9), cerca(m, fin, 1e-9), cerca(sqrt(w), err, .05)
assert mezcla(0, 36, 12, 36)[0] == 6
comprueba("regresion-bayes", mezcla(0, 16, 8, 16)[0], F(10, 2))

# Probabilidad de ser mejor: suma en una rejilla
A, B = beta(41, 161), beta(57, 145)
fB = [B[0]] + [B[i] - B[i - 1] for i in range(1, M)]
fA = [A[0]] + [A[i] - A[i - 1] for i in range(1, M)]


def gana(d):
    k = round(d * M)
    return sum(fB[i] * A[i - k] for i in range(k, M))


cerca(gana(0), .97, .005), cerca(gana(.05), .76, .006)
r = Random(4)
s = sorted(r.betavariate(57, 145) - r.betavariate(41, 161) for _ in range(200000))
cerca(100 * s[5000], -.4, .15), cerca(100 * s[195000], 16.2, .15), cerca(100 * sum(-x for x in s if x < 0) / 200000, .05, .006)
comprueba("comparar-bayes", 1 - F(8, 10), Phi(1.5))
una = varias = 0
for _ in range(1500):
    x = y = 0
    paso = []
    for k in range(1, 11):
        x += sum(r.random() < .2 for _ in range(100))
        y += sum(r.random() < .2 for _ in range(100))
        n = 100 * k
        p, q = (x + 1) / (n + 2), (y + 1) / (n + 2)
        paso.append(Phi((q - p) / sqrt((p * (1 - p) + q * (1 - q)) / (n + 3))) > .95)
    una, varias = una + paso[-1], varias + any(paso)
cerca(una / 1500, .05, .02), cerca(varias / 1500, .17, .035)


# Predicción
def predice(a, b, n):
    """Probabilidad de cada resultado, dando un paso por persona (urna de Pólya)."""
    p = [1.0]
    for t in range(n):
        q = [0.0] * (t + 2)
        for k, u in enumerate(p):
            s_ = (a + k) / (a + b + t)
            q[k + 1] += u * s_
            q[k] += u * (1 - s_)
        p = q
    return p


def desv(p):
    m = sum(k * u for k, u in enumerate(p))
    return sqrt(sum((k - m) ** 2 * u for k, u in enumerate(p)))


p = predice(75, 125, 100)
cerca(desv(p), 5.9, .05), cerca(sqrt(100 * .375 * .625), 4.8, .05), cerca(desv(p) ** 2, 35, .05), cerca(300 / 201, 1.49, .005)
cerca(sum(p[45:]), .12, .005), cerca(sum(comb(100, k) * .375 ** k * .625 ** (100 - k) for k in range(45, 101)), .075, .0005)
ac = [sum(p[:k + 1]) for k in range(101)]
assert next(k for k in range(101) if ac[k] >= .025) == 26 and next(k for k in range(101) if ac[k] >= .975) == 49
t = predice(8, 12, 30)
cerca(sum(t[:19]), .94, .006), cerca(50 / 21, 2.38, .005)
comprueba("predecir-bayes", F(151, 51), desv(t))


# Factor de Bayes
def bf01(k, n):
    return float(F(comb(n, k), 2 ** n) * (n + 1))


def dos_lados(k, n):
    return float(2 * F(sum(comb(n, j) for j in range(max(k, n - k), n + 1)), 2 ** n))


cerca(bf01(60, 100), 1.10, .005), cerca(bf01(5100, 10000), 11, .3), cerca(comb(100, 60) / 2 ** 100, .0108, .00005)
cerca(dos_lados(60, 100), .057, .0005), cerca(dos_lados(5100, 10000), .047, .0005), cerca(1 / .8, 1.25, 1e-9)
g = beta(61, 41)
cerca(cuantil(g, .025), .50, .005), cerca(cuantil(g, .975), .69, .005), cerca(comb(20, 10) / 2 ** 20, .176, .0005)
comprueba("factor-bayes", F(8 * F(1, 4)) / (1 + 8 * F(1, 4)), bf01(10, 20))

# Cadenas: matriz de paso de las cuatro casas
pi = [F(1), F(3), F(4), F(8)]
T = [[F(0)] * 4 for _ in range(4)]
for i in range(4):
    for j in (i - 1, i + 1):
        if 0 <= j < 4:
            T[i][j] = F(1, 2) * min(1, pi[j] / pi[i])
    T[i][i] = 1 - sum(T[i])
assert all(pi[i] * T[i][j] == pi[j] * T[j][i] for i in range(4) for j in range(4))
assert [sum(pi[i] * T[i][j] for i in range(4)) for j in range(4)] == pi
assert pi[2] * T[2][1] == F(3, 2) and pi[1] * T[1][1] == 1 and pi[0] * T[0][1] == F(1, 2)
cerca(4000 * .1 / 1.9, 211, .6)


def paseo(w, n=20000):
    """Acepta, parecido con el paso anterior y muestras efectivas de cada 5000, sobre una normal."""
    r, x, xs, si = Random(8), 0.0, [], 0
    for _ in range(n):
        y = x + r.uniform(-w, w)
        if r.random() < exp(min(0, (x * x - y * y) / 2)):
            x, si = y, si + 1
        xs.append(x)
    m = sum(xs) / n
    c = [x - m for x in xs]
    v = sum(x * x for x in c)
    h, k = 0, 1
    while k < 1500 and (a := sum(p * q for p, q in zip(c, c[k:])) / v) > .02:
        h, k = h + a, k + 1
    return si / n, sum(p * q for p, q in zip(c, c[1:])) / v, 5000 / (1 + 2 * h)


for w, acepta, rho, ef, tol in ((.2, .97, .99, 20, 25), (2.4, .58, .62, 1200, 250), (30, .06, .92, 200, 60)):
    a, q, e = paseo(w)
    cerca(a, acepta, .02), cerca(q, rho, .02), cerca(e, ef, tol)
comprueba("cadenas", F(2, 8), 10000 * F(4, 16), 8000 * F(3, 16))

# Comprobación con datos simulados
cerca(exp(-2), .135, .0005), cerca(sqrt(100 * exp(-2) * (1 - exp(-2))), 3.4, .05), cerca((33 - 13.5) / 3.42, 5.7, .05)
assert sum(comb(100, k) * exp(-2) ** k * (1 - exp(-2)) ** (100 - k) for k in range(33, 101)) < 1e-5
cerca(sum(comb(100, k) * (1 / 3) ** k * (2 / 3) ** (100 - k) for k in range(33, 101)), .56, .01)
comprueba("comprobar-modelo", 200 * exp(-1), (15 - 9) / 1.5)

# Informe
for (a, b), m, de, a_, meta in (((61, 91), .401, .325, .480, .90), ((75, 125), .375, .309, .443, .77), ((65, 135), .325, .262, .391, .22)):
    g = beta(a, b)
    cerca(a / (a + b), m, .0006), cerca(cuantil(g, .025), de, .001), cerca(cuantil(g, .975), a_, .001), cerca(1 - g[round(.35 * M) - 1], meta, .005)
comprueba("informe-bayes", 90 - 77)
print("Capítulo 39: previas, predicciones, factores y cadenas, sin diferencias.")
