"""Capítulo 47: diseño factorial, diseño cruzado, revisiones antes de tiempo y experimentos por rondas o por turnos."""
import math
import random
from fractions import Fraction as F
from itertools import product

from comun import cerca, comprueba

random.seed(47)
R = lambda a, b: F(random.randint(a, b))


# Diseño factorial: cada cantidad es una lista de pesos sobre los cuatro promedios (nada, mensaje, pasaje, ambos).
MEDIO = F(1, 2)
prom, inter, solo = (-MEDIO, MEDIO, -MEDIO, MEDIO), (1, -1, -1, 1), (-1, 1, 0, 0)
aplica = lambda w, m: sum(a * b for a, b in zip(w, m))
var = lambda w, n: sum(F(a) ** 2 / k for a, k in zip(w, n) if a)
for _ in range(200):
    mu, b1, b2, b12, N = R(0, 60), R(-20, 20), R(-20, 20), R(-20, 20), 12 * R(1, 90)
    m = (mu, mu + b1, mu + b2, mu + b1 + b2 + b12)
    assert aplica(prom, m) == b1 + b12 / 2 and aplica(inter, m) == b12 and aplica(solo, m) == b1
    n4 = (N / 4,) * 4
    assert var(prom, n4) == 4 / N == 1 / (N / 2) + 1 / (N / 2)
    assert var(inter, n4) == 16 / N and var(solo, n4) == 8 / N and var(solo, (N / 3, N / 3, N / 3, 1)) == 6 / N
m = (40, 46, 48, 60)
assert (aplica(prom, m), aplica((-MEDIO, -MEDIO, MEDIO, MEDIO), m), aplica(inter, m)) == (9, 11, 6)
for k, e in ((4, .029), (16, .058), (8, .041), (6, .035)):
    cerca(math.sqrt(k * .25 / 1200), e, .0005)

# Diseño cruzado: se rehace con las cuatro medias y con la varianza de una suma con pesos.
def cruzado(tau, pi, la, lb, base=F(40)):
    ab, ba = (base + tau) - (base + pi + la), base - (base + tau + pi + lb)
    return (ab - ba) / 2
for _ in range(200):
    t, p, la, lb = (R(-20, 20) for _ in range(4))
    assert cruzado(t, p, 0, 0) == t and cruzado(t, p, la, lb) == t - (la - lb) / 2 and cruzado(t, p, la, la) == t
    rho, n = F(random.randint(0, 95), 100), 2 * R(1, 200)
    pesos = [(MEDIO / (n / 2), -MEDIO / (n / 2))] * int(n / 2) + [(-MEDIO / (n / 2), MEDIO / (n / 2))] * int(n / 2)
    v = sum(a * a + b * b + 2 * rho * a * b for a, b in pesos)
    assert v == 2 * (1 - rho) / n
    assert 4 / (n / ((1 - rho) / 2)) == v
assert ((34 - 42) - (40 - 36)) / 2 == -6 and -((34 - 42) + (40 - 36)) / 2 == 2
assert 400 * (1 - F(3, 5)) / 2 == 80 and F(400, 2) == 200
d_ab, d_ba = (-9, -7, -10, -6, -8), (3, 5, 6, 2, 4)
assert (sum(d_ab) / 5 - sum(d_ba) / 5) / 2 == -6

# Revisiones: probabilidad de pasar algún límite, integrando paso a paso la densidad de la suma que sigue sin alarma.
Phi = lambda x: .5 * math.erfc(-x / math.sqrt(2))
def alarma(lim, mu=0.0, h=.05):
    """lim: límites de |Z|. mu: media de Z en la última revisión."""
    K, m = len(lim), mu / math.sqrt(len(lim))
    nucleo = [math.exp(-(i * h - m) ** 2 / 2) * h / math.sqrt(2 * math.pi) for i in range(-160, 161)]
    pasa = Phi(-lim[0] - m) + 1 - Phi(lim[0] - m)
    if K == 1:
        return pasa
    malla = lambda c: [-c + (i + .5) * 2 * c / max(2, round(2 * c / h)) for i in range(max(2, round(2 * c / h)))]
    x = malla(lim[0]); paso = x[1] - x[0]
    f = [math.exp(-(v - m) ** 2 / 2) / math.sqrt(2 * math.pi) for v in x]
    for k in range(2, K + 1):
        c = lim[k - 1] * math.sqrt(k)
        pasa += sum(w * paso * (Phi(-c - v - m) + 1 - Phi(c - v - m)) for v, w in zip(x, f))
        if k < K:
            y = malla(c)
            f = [sum(w * math.exp(-(u - v - m) ** 2 / 2) for v, w in zip(x, f)) * paso / math.sqrt(2 * math.pi) for u in y]
            x, paso = y, y[1] - y[0]
    return pasa
for K, e in ((1, .05), (2, .083), (5, .142), (10, .193), (20, .248)):
    cerca(alarma([1.96] * K, h=.1), e, .0008)
cerca(alarma([2.41] * 5), .05, .0008), cerca(alarma([2.80, 1.98]), .05, .0008), cerca(alarma([2.555] * 10, h=.1), .05, .0008)
obf = [2.039 * math.sqrt(5 / k) for k in range(1, 6)]
for a, b in zip(obf, (4.56, 3.22, 2.63, 2.28, 2.04)):
    cerca(a, b, .006)
cerca(alarma(obf), .05, .0008)
cerca(alarma([1.96], 2.8), .80, .002), cerca(alarma(obf, 2.8), .79, .003), cerca(alarma([2.411] * 5, 2.8), .71, .003)
for j, k in product(range(1, 9), repeat=2):
    if j <= k:  # la suma hasta j y la suma hasta k comparten j datos
        cov = sum(1 for i in range(k) if i < j)
        cerca(cov / math.sqrt(j) / math.sqrt(k), math.sqrt(j / k), 1e-12)
q = 1.96 * 2 / math.sqrt(3)
cerca(q, 2.26, .005), cerca(2 * Phi(-q), .0236, .0001), cerca(.9764 ** 100, .09, .003), cerca(math.sqrt(.5), .71, .005)
for z in [i / 50 for i in range(99)]:  # el mínimo está en Z = 0
    r = math.sqrt(3) / 2
    assert Phi((-1.96 - z / 2) / r) + 1 - Phi((1.96 - z / 2) / r) >= 2 * Phi(-q) - 1e-12

# Asignación por rondas.
reparto = lambda p: [a * (1 - a) / sum(b * (1 - b) for b in p) for a in p]
assert [round(600 * v) for v in reparto((F(6, 10), F(3, 10), F(1, 10)))] == [267, 233, 100]
cerca(.24 / .54, .44, .005)
india = ((903, 145), (3931, 757), (2234, 400), (366, 53), (1081, 182), (1485, 267))
assert sum(n for n, _ in india) == 10000
cerca(757 / 3931, .193, .0005), cerca(53 / 366, .145, .0005)
def torcido(rep=4000):
    """Dos versiones iguales (50 %): diez pruebas a cada una y las veinte siguientes a la que va ganando."""
    s = 0
    for _ in range(rep):
        x = [[random.random() < .5 for _ in range(10)] for _ in range(2)]
        g = 0 if sum(x[0]) > sum(x[1]) else 1
        x[g] += [random.random() < .5 for _ in range(20)]
        s += sum(x[0]) / len(x[0]) + sum(x[1]) / len(x[1])
    return s / rep / 2
assert torcido() < .49

# Turnos.
e = 6 * math.sqrt(.2)
cerca(e, 2.7, .02), cerca(7 - 2.10 * e, 1.4, .05), cerca(7 + 2.10 * e, 12.6, .05)

# A quién le sirve más, resultado sustituto y recorrido.
e = math.sqrt(2 * (400 / 125 + 400 / 125))
cerca(e, 3.6, .03), cerca(10 - 1.96 * e, 3, .05), cerca(10 + 1.96 * e, 17, .05)
assert (19 + 9 + 3 - 7) / 4 == (12 + 6 + 4 + 2) / 4 == 6
cerca(5 * .4, 2)
pasos = (.9, .8, 650 / 720, .6, .8)
v = 1000
for p, e in zip(pasos, (900, 720, 650, 390, 312)):
    v *= p
    cerca(v, e, 1e-6)
cerca(650 * .9 * .8, 468)

comprueba("diseno-factorial", aplica(prom, (50, 54, 60, 70)), aplica(inter, (50, 54, 60, 70)), 800 * 16 / 4)
comprueba("diseno-cruzado", ((50 - 44) - (48 - 58)) / 2, 300 * (1 - .8) / 2, cruzado(F(-6), F(0), F(-2), F(0)))
comprueba("mirar-antes", .05 / 5, math.sqrt(100 / 400))
comprueba("asignacion-adaptativa", reparto((.8, .2))[0], 150 * .1 + 150 * .2 + 600 * .3 - 300 * .6)
comprueba("por-turnos", 60 / 3 / 2)
comprueba("a-quien-sirve", 300 * (9 - 5))
comprueba("resultado-sustituto", 6 * .5, 2 / 5)
comprueba("barreras-conducta", .8 * .5 * .9, 1000 * .8 * .9 * (.75 - .5))
print("Capítulo 47: factorial, cruzado, revisiones, rondas y turnos, sin diferencias.")
