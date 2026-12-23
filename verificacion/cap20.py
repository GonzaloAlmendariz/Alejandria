"""Capítulo 20: máxima verosimilitud, información, cotas, pruebas, límite central y Bayes."""
from comun import *  # noqa: F403

ln, ex = math.log, math.exp
ele = lambda k, n: lambda p: (k * ln(p) if k else 0) + ((n - k) * ln(1 - p) if n - k else 0)
bino = lambda n, k, p: comb(n, k) * p**k * (1 - p)**(n - k)


def d1(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)


def d2(f, x, h=1e-4):
    return (f(x + h) - 2 * f(x) + f(x - h)) / h**2


# Máximo de la curva
l = ele(7, 10)
assert max(range(1, 1000), key=lambda i: l(i / 1000)) == 700
t = 0
for p, u, j, a in [(.500, 2.000, 2.500, .800), (.690, .100, 2.139, .047), (.700, .001, 2.100, .0004)]:
    q = 1 / (1 + ex(-t))
    U, J = 7 - 10 * q, 10 * q * (1 - q)
    cerca(q, p, .0005), cerca(U, u, .0006), cerca(J, j, .0006), cerca(U / J, a, .0005 if a > .01 else .00006)
    cerca(d1(lambda s: 7 * s - 10 * ln(1 + ex(s)), t), U, 1e-6), cerca(d2(lambda s: 7 * s - 10 * ln(1 + ex(s)), t), -J, 1e-4)
    t += U / J
cerca(t, ln(7 / 3), 1e-6), cerca(ln(7 / 3), .847, .0005)
for p in (.2, .5, .9):
    cerca(p / p - (1 - p) / (1 - p), 0)
    cerca(sum(d1(ele(k, 12), p) * bino(12, k, p) for k in range(13)), 0, 1e-6)
comprueba("maximo-curva", F(3 + 5 + 2 + 6, 4), d1(l, .5), 1 + 6 / 20)

# Curvatura
c = ele(60, 100)
cerca(-d2(c, .6), 416.7, .05), cerca(sqrt(416.7), 20.4, .05), cerca(1 / sqrt(416.7), .049, .0005)
cerca(.6 - 1.96 * .04899, .504, .0005), cerca(.6 + 1.96 * .04899, .696, .0005)
cerca(c(.6) - c(.5), 2.01, .005), cerca(.5 * 416.67 * .01, 2.08, .005)
cerca(1 / sqrt(10 / .24), .155, .0005), cerca(1 / sqrt(24), .204, .0005), cerca(.049 / .24, .204, .0005)
for p in (.2, .6):  # V(U) = E(-l'') = n / pq
    n = 12
    vu = sum(d1(ele(k, n), p)**2 * bino(n, k, p) for k in range(n + 1))
    inf = sum(-d2(ele(k, n), p) * bino(n, k, p) for k in range(n + 1))
    cerca(vu, n / (p * (1 - p)), 1e-4), cerca(inf, n / (p * (1 - p)), 1e-3)
w = 1.96 * sqrt(.05 * .95 / 20)
cerca(.05 - w, -.05, .005), cerca(.05 + w, .15, .005)
comprueba("curvatura", 1 / sqrt(100), -d2(ele(20, 200), .1), 1 / sqrt(256 / 64))


# Buen estimador
def ecm(f, n, p):
    return sum((f(k) - p)**2 * bino(n, k, p) for k in range(n + 1))


g = lambda k: (k + 1) / 12
cerca(ecm(lambda k: k / 10, 10, .1), .009), cerca(ecm(g, 10, .1), .0107, .00005), cerca(2 / 12 - .1, .067, .0005), cerca(.9 / 144, .00625)
cerca(ecm(lambda k: k / 10, 10, .3), .021), cerca(ecm(g, 10, .3), .0157, .00005)
cerca(math.pi / 2, 1.571, .0005), cerca(2 / math.pi, .64, .005), cerca(81 / 900, .09), cerca(2 * (1 - Phi(1 / .3)), .0009, .00005)
comprueba("buen-estimador", 400 * math.pi / 2, 4 / 100)

# Cramér-Rao
for p in (.3, .8):
    n = 10
    cov = sum(k / n * d1(ele(k, n), p) * bino(n, k, p) for k in range(n + 1))
    cerca(cov, 1, 1e-6)
    cerca(ecm(lambda k: k / n, n, p), p * (1 - p) / n)
cerca(.3 * .7 / 200, .00105)
for n in (2, 5, 9):  # máximo de n uniformes en [0, 1], por (n+1)/n: E(M²) = n/(n+2)
    assert F((n + 1)**2, n * n) * F(n, n + 2) - 1 == F(1, n * (n + 2))
comprueba("cramer", F(36, 144), 100 * 2 / 2.5)

# Tres pruebas
wald = lambda k, n, p: (k / n - p)**2 / (k / n * (1 - k / n) / n)
punt = lambda k, n, p: (k / n - p)**2 / (p * (1 - p) / n)
raz = lambda k, n, p: 2 * ((k * ln(k / n / p) if k else 0) + ((n - k) * ln((1 - k / n) / (1 - p)) if n - k else 0))
chi1 = lambda x: 2 * (1 - Phi(sqrt(x)))
for f, v, p in [(wald, 4.17, .041), (punt, 4.00, .046), (raz, 4.03, .045)]:
    cerca(f(60, 100, .5), v, .005), cerca(chi1(f(60, 100, .5)), p, .0005)
cerca(chi1(3.84), .05, .0002), cerca(punt(0, 20, .05), 1.05, .005), cerca(raz(0, 20, .05), 2.05, .005), cerca(.95**20, .36, .005)
cerca(d1(ele(60, 100), .5)**2 / (100 / .25), 4, 1e-6)
comprueba("tres-pruebas", wald(45, 100, .5), 2 * (520 - 516))

# Neyman-Pearson, contra todas las zonas posibles
P0, P1 = [bino(10, k, .5) for k in range(11)], [bino(10, k, .7) for k in range(11)]
for k, a, b, r in [(10, .001, .028, 28.9), (9, .010, .121, 12.4), (8, .044, .233, 5.3), (7, .117, .267, 2.3)]:
    cerca(P0[k], a, .0005), cerca(P1[k], b, .0005), cerca(P1[k] / P0[k], r, .05)
al, po = sum(P0[8:]), sum(P1[8:])
cerca(al, .055, .0005), cerca(po, .38, .005), cerca(sum(P0[:3]), al), cerca(sum(P1[:3]), .002, .0005)
for z in range(1 << 11):
    if sum(P0[k] for k in range(11) if z >> k & 1) <= al + 1e-12:
        assert sum(P1[k] for k in range(11) if z >> k & 1) <= po + 1e-12
cerca(sum(P0[9:]), .011, .0005)
comprueba("np", sum(P1[9:]), .10 / .02)

# Límite central
z3 = 2 * sqrt(2 / math.pi)
for n, a, dif, cota in [(1, .5403, .0662, .433), (4, .5931, .0134, .216), (100, .6060, .0005, .043)]:
    v = math.cos(1 / sqrt(n))**n
    cerca(v, a, 6e-5), cerca(ex(-.5) - v, dif, 6e-5), cerca((1 + z3) / (6 * sqrt(n)), cota, .0006)
    assert ex(-.5) - v < cota
cerca(ex(-.5), .6065, 5e-5), cerca(1 / sqrt(2 * math.pi), .4, .002)
# E|X|³ de un sí o no estandarizado: [q p³ + p q³] / (pq)^1.5 = (p² + q²) / sqrt(pq)
p, q = .1, .9
m3 = (p * q**3 + q * p**3) / (p * q)**1.5
cerca(m3, (p * p + q * q) / sqrt(p * q))
comprueba("tcl-demo", sqrt(400 / 100), m3)


# Bayes
def beta(a, b, M=40000):
    d = [ex((a - 1) * ln((i + .5) / M) + (b - 1) * ln(1 - (i + .5) / M) + 0) for i in range(M)]
    T, ac, r = sum(d), 0, []
    for i, x in enumerate(d):
        ac += x / T
        r.append(ac)
    q = lambda p: next(i for i, x in enumerate(r) if x >= p) / M
    return q, lambda p: r[int(p * M) - 1]


q, F_ = beta(75, 125)
cerca(q(.025), .309, .0006), cerca(q(.975), .443, .0006), cerca(1 - F_(.35), .77, .005)
cerca(75 / 200, .25 * .3 + .75 * .4)
q, _ = beta(61, 91)
cerca(q(.025), .325, .0006), cerca(q(.975), .480, .0006), cerca(61 / 152, .401, .0005)
e = 1.96 * sqrt(.24 / 150)
cerca(.4 - e, .322, .0005), cerca(.4 + e, .478, .0005), cerca(1 / 32, .031, .0005)
comprueba("conjugados", F(4 + 12, 30), 100 * 20 / 200)
print("Capítulo 20: verosimilitud, pruebas, límite central y Bayes, sin diferencias.")
