"""Capítulo 17: pendientes, derivadas, óptimos, Lagrange, Taylor y método delta."""
from comun import *  # noqa: F403


def d1(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)


def d2(f, x, h=1e-3):
    return (f(x + h) - 2 * f(x) + f(x - h)) / h**2


def menor(f, a, b):
    """Mínimo por sección áurea de una función con un solo valle."""
    r = (sqrt(5) - 1) / 2
    for _ in range(200):
        c, d = b - r * (b - a), a + r * (b - a)
        a, b = (a, d) if f(c) < f(d) else (c, b)
    return (a + b) / 2


# Altura
assert 60 - 3 * 6 == 30 + 2 * 6 == 42 and (60 - 9, 30 + 6) == (51, 36)
assert 40 + 2 * 5 - 4 + 3 == 49
E_ = lambda n: 98 / sqrt(n)
cerca(E_(400), 4.9), cerca(E_(900), 3.3, .05), cerca((3.3 - 4.9) / 500, -.0032)
fin = 50 - 4 * 3 + 2 * 5
comprueba("altura", F(29 - 26, 2), fin, F(fin - 50, 8))

# Derivada: cada fórmula contra una pendiente numérica
for f, g in [(lambda x: x * x, lambda x: 2 * x), (lambda x: 1 / x, lambda x: -1 / x**2), (sqrt, lambda x: 1 / (2 * sqrt(x))),
             (lambda x: 1 / sqrt(x), lambda x: -1 / (2 * x * sqrt(x))), (math.exp, math.exp), (math.log, lambda x: 1 / x),
             (lambda p: p * (1 - p), lambda p: 1 - 2 * p), (lambda p: math.log(p / (1 - p)), lambda p: 1 / (p * (1 - p))),
             (lambda p: sqrt(p * (1 - p)), lambda p: (1 - 2 * p) / (2 * sqrt(p * (1 - p))))]:
    for x in (.2, .5, .7):
        cerca(d1(f, x), g(x), 1e-6)
dE = lambda n: -49 / n**1.5
for n, m, t in [(100, 9.8, -.049), (400, 4.9, -.0061), (1600, 2.45, -.00077)]:
    cerca(E_(n), m, .001), cerca(dE(n), t, 6e-5 if n < 1600 else 6e-6), cerca(d1(E_, n, .01), dE(n), 1e-7)
cerca(dE(100) / dE(400), 8)
comprueba("derivada", 2 * 5, F(F(51, 10)**2 - 25) / F(1, 10), 100 * dE(900))

# Reglas
cerca(4 * .5 + 6 * .3, 3.8), cerca(.5 * .3, .15), cerca(6.5 * 4.3 - 24, 3.95)
for i in range(1, 400):
    x = i / 50
    assert math.log(x) <= x - 1 + 1e-12
comprueba("reglas", d1(lambda x: x**-2, 2), d1(lambda x: (3 * x + 1)**2, 1), d1(lambda p: math.log(p / (1 - p)), .2))

# La siguiente
for n in range(1, 300):
    e = F(1, n) - F(1, n + 1)
    assert e == F(1, n * (n + 1)) and F(1, (n + 1)**2) < e < F(1, n * n) and F(1, n * n) / e == 1 + F(1, n)
cerca(1 / 100 - 1 / 101, .00009901, 1e-8), cerca(1 - 1 / sqrt(2), .29, .003)
ee = lambda n: 9 / sqrt(n)
for n, a, b in [(100, .90, .26), (400, .45, .05), (900, .30, .015)]:
    cerca(ee(n), a, .005), cerca(ee(n) - ee(n + 100), b, .005 if n < 900 else .0005)
cerca((ee(100) - ee(200)) / (ee(900) - ee(1000)), 17, .5)
cerca(E_(1500), 2.53, .005), cerca(E_(1800), 2.31, .005)
assert F(1, 110) / F(1, 40 * 41) > 14.9
comprueba("siguiente", F(90, 9) - F(90, 10), 100 * F(1, 50), 600 * 4)
cerca(E_(600), 4, .005)

# Mínimo
X = [2, 4, 6, 8]
S = lambda c, X=X: sum((x - c)**2 for x in X)
dS = lambda c, X=X: -2 * sum(x - c for x in X)
assert [S(c) for c in (3, 5, 6, 8)] == [36, 20, 24, 56] and [dS(c) for c in (3, 5, 6, 8)] == [-16, 0, 8, 24]
assert all(S(F(c, 7)) == 20 + 4 * (F(c, 7) - 5)**2 for c in range(99)) and S(4) == 24
abso = lambda c: sum(abs(x - c) for x in X)
assert all(abso(F(k, 10)) == 8 for k in range(40, 61)) and abso(3.9) > 8 and abso(6.1) > 8
for p, m in [(.5, 4.0), (.3, 3.7), (.1, 2.4)]:
    cerca(196 * sqrt(p * (1 - p) / 600), m, .05)
Y = [3, 7, 8, 10]
assert media([F(y) for y in Y]) == 7 and S(7, Y) == 26
comprueba("minimo", dS(5, Y), menor(lambda x: x * x - 6 * x + 20, -10, 10), S(5, [2, 4]) - S(3, [2, 4]))

# Encuestas por manzana
g = lambda b, c1=90, c2=10, r=.1: (c1 + c2 * b) * (1 + (b - 1) * r) / b
for b, v, p in [(1, 100, -80), (5, 39.2, -2.24), (9, 36, 0), (15, 38.4, .64), (20, 42.1, .8), (30, 50.7, .91)]:
    cerca(g(b), v, .05), cerca(d1(g, b), p, .005), cerca(g(b), 18 + 81 / b + b)
cerca(menor(g, 1, 60), 9, 1e-5)
deff = lambda b, r=.1: 1 + (b - 1) * r
cerca(450 / deff(9), 250), cerca(620 / deff(20), 214, .3)
assert 50 * (90 + 90) == 9000 and 31 * (90 + 200) == 8990
cerca(g(15) / g(9), 1.07, .005), cerca((5 / 3 + 3 / 5) / 2, 1.13, .005)
op = lambda c1, c2, r: sqrt(c1 / c2 * (1 - r) / r)
cerca(op(90, 10, .02), 21), cerca(op(90, 10, .25), 5, .2), cerca(sqrt(21 * 5.196), 10.4, .1), cerca(op(360, 10, .1), 18)
comprueba("optimo-manzana", menor(lambda b: g(b, 40, 10, .2), 1, 60), d1(g, 3), 100 * ((2 + .5) / 2 - 1))

# Parcial
f = lambda x, z: x * x * z + 3 * z
assert 80 + 20 * -2 == 40 and 80 + 1.5 * 20 == 110 and 80 + 1.5 * 40 == 140
comprueba("parcial", d1(lambda x: f(x, 5), 2), 3 - 2 * 4, F(6) / F(1, 2))

# Dos mandos
px, py = [1, 2, 3], [6, 6, 12]
sce = lambda a, b: sum((y - a - b * x)**2 for x, y in zip(px, py))
da = lambda a, b: -2 * sum(y - a - b * x for x, y in zip(px, py))
db = lambda a, b: -2 * sum(x * (y - a - b * x) for x, y in zip(px, py))
assert da(2, 3) == db(2, 3) == 0 and (da(6, 1), db(6, 1)) == (0, -8) and da(0, 4) == 0
assert all(sce(a, b) == sce(2, 3) + sum((a - 2 + (b - 3) * x)**2 for x in px) for a in range(-3, 9) for b in range(-3, 9))
comprueba("dos-mandos", db(0, 4), 50 - 3 * 10)

# Gradiente
h = lambda x, z: x * x + 3 * z * z
cerca(d1(lambda x: h(x, 1), 3), 6, 1e-6), cerca(d1(lambda z: h(3, z), 1), 6, 1e-6), cerca(sqrt(72), 8.49, .005), cerca(h(3.1, 1) - h(3, 1), .61)
comprueba("gradiente", d1(lambda x: x * 3, 4), math.hypot(3, 4))

# Lagrange
W, Sd, C = [F(2, 3), F(1, 3)], [4, 16], [10, 40]
V = lambda n: sum((w * s)**2 / F(k) for w, s, k in zip(W, Sd, n))
cerca((W[0] * 4)**2, 7.11, .005), cerca((W[1] * 16)**2, 28.44, .005)
conpf = lambda n: sqrt(V(n) - W[0]**2 * 16 / 600 - W[1]**2 * 256 / 300)
for n, v, e in [((60, 30), 1.067, .98), ((45, 45), .790, .83), ((30, 60), .711, .78)]:
    cerca(V(n), v, .0006), cerca(conpf(n), e, .005)
assert min(range(1, 90), key=lambda k: V((k, 90 - k))) == 30


def reparto(B, W=W, S=Sd, C=C):
    k = sum(float(w) * s * sqrt(c) for w, s, c in zip(W, S, C))
    return [B * float(w) * s / sqrt(c) / k for w, s, c in zip(W, S, C)], k


n, K = reparto(3000)
cerca(n[0], 60), cerca(n[1], 60), cerca(K, 42.16, .005), cerca(V((60, 60)), .593, .0006), cerca(V((60, 60)), K * K / 3000)
cerca(V((100, 50)), .640), cerca(V((F(100, 3), F(200, 3))), .640)
assert 100 * 10 + 50 * 40 == 3000
cerca(menor(lambda a: float(V((a, (3000 - 10 * a) / 40))), 5, 290), 60, 1e-4)
lam = K * K / 3000**2
cerca(lam, .0001975, 6e-8), cerca(100 * lam, .0198, .00006), cerca(K * K / 3000 - K * K / 3100, .0191, .00006), cerca(K * K / 6000**2, .0000494, 6e-8)
cerca(V((36, 54)), .724, .0006), cerca(V((36, 54)) / V((30, 60)), 1.02, .005)
cerca(36 / 54, 600 * 4 / (300 * 12)), cerca(1 - .593 / .640, .07, .005), cerca(7.11 / 3600, .002, .0001)
comprueba("lagrange", (30 / 10) / (10 / 5), V((60, 30)) - V((60, 30)) + (W[1] * 16)**2 / 900, reparto(6000)[0][0])

# Taylor
r = lambda x: 1 / sqrt(x)
cerca(d2(r, 100, .5), .0000075, 1e-9)
recta, parab = .1 - .0005 * 21, .1 - .0005 * 21 + .0000075 / 2 * 441
cerca(recta, .0895), cerca(parab, .0912, .00006), cerca(1 / 11, .0909, .00006), cerca(.5 * .0000075 * 441, .00165, 6e-6)
assert 0 < 1 / 11 - recta < .00165
cerca(math.exp(.08), 1.083, .0005), cerca(math.log(1.05), .049, .0005), cerca(1 / 1.02, .980, .0005)
cerca(sqrt(104), 10.198, .0005), cerca(math.exp(.4), 1.492, .0005), cerca(math.log(1.3), .262, .0005), cerca(math.exp(.1) - 1.1, .005, .0005)
comprueba("taylor", 10 + 4 / 20, 1 + .4 + .08, .5 * 3 * .04)

# Método delta
ep = sqrt(.3 * .7 / 600)
cerca(ep, .0187, 6e-5), cerca(1 / .21, 4.76, .005), cerca(ep / .21, .0891, 6e-5)
lo = math.log(3 / 7)
inv = lambda t: 1 / (1 + math.exp(-t))
cerca(lo, -.847, .0005)
for a, b in zip([inv(lo - 1.96 * ep / .21), inv(lo + 1.96 * ep / .21), .3 - 1.96 * ep, .3 + 1.96 * ep], [.265, .338, .263, .337]):
    cerca(a, b, .0005)


def binom(n, p):
    return [comb(n, k) * p**k * (1 - p)**(n - k) for k in range(n + 1)]


def desv(v, P):
    s = sum(P)
    m = sum(a * b for a, b in zip(v, P)) / s
    return sqrt(sum((a - m)**2 * b for a, b in zip(v, P)) / s)


P = binom(600, .3)
cerca(desv([math.log(k / (600 - k)) for k in range(1, 600)], P[1:-1]), ep / .21, .0004)
cerca(desv([k / 100 * (1 - k / 100) for k in range(101)], binom(100, .5)), .0035, .00005)
si, al = [14, 15, 8, 23], [20, 30, 20, 30]
R = F(sum(si), sum(al))
e = [y - R * x for y, x in zip(si, al)]
assert e == [2, -3, -4, 5] and S2(e) == 18
cerca(18 / 4 / 625, .0072), cerca(sqrt(.0072), .085, .0005)
Rj = [F(60 - y, 100 - x) for y, x in zip(si, al)]
cerca(sqrt(F(3, 4) * sum((q - media(Rj))**2 for q in Rj)), .087, .0005)
vr = (36 - 2 * .35 * .8 * 6 * 20 + .35**2 * 400) / (400 * 1600)
cerca(vr, .0000278, 6e-8), cerca(sqrt(vr), .0053, 6e-5), cerca(6 / 20 / 40, .0075), cerca(.8 * 6 * 20, 96), cerca(14 / 40, .35)
cerca(2 / 50, .04)
comprueba("delta", 2 * 10 * .5, math.exp(.2) * .05, sqrt(160 / 10) / 40)
# errores comunes, en "Se confunde con"
assert round(F(100 * 101, 10 * 11)) == 92  # V(10) - V(11) entre V(100) - V(101)
dice("siguiente", "unas 92 veces menos")
a = [1, 2, 9]
assert media(a) == 4 and sum(abs(x - 4) for x in a) == 10 and sum(abs(x - 2) for x in a) == 8
assert min(sum(abs(x - F(c, 10)) for x in a) for c in range(0, 101)) == 8
dice("minimo", "suman 10", "a la mediana, 8")
cerca(2 / 50, .04), cerca(math.log(2), .69, .005), dice("delta", "da 0.04", "es 0.69")
print("Capítulo 17: derivadas, óptimos y método delta, sin diferencias.")
