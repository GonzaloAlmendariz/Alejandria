"""Capítulo 55: varianza por parejas, con reemplazo, sorteo por separado, sesgo de razón, razón con estratos, combinación y conjuntos ordenados."""
from comun import *  # noqa: F403
from itertools import product

C = (2, 4, 6, 8)
PARES = muestras(4, 2)
y = [F(k) for k in C]


def parejas(q, a):
    """Cuatro casas, salen dos. A y B con probabilidad q, C y D con 1 - q, y A con B juntas en a."""
    p, x = [q, q, 1 - q, 1 - q], (q - a) / 2
    return p, dict(zip(PARES, (a, x, x, x, x, 1 - 2 * q + a)))


# Teorema por parejas: exacto, en muchos diseños.
for i in range(2, 13):
    for j in range(0, i + 1):
        q, a = F(i, 20), F(j, 20)
        if 1 - 2 * q + a < 0:
            continue
        p, ps = parejas(q, a)
        z = [u / v for u, v in zip(y, p)]
        assert sum(ps.values()) == 1 and all(sum(v for k, v in ps.items() if h in k) == p[h] for h in range(4))
        V = sum(v * (z[k[0]] + z[k[1]] - 20) ** 2 for k, v in ps.items())
        D = {k: p[k[0]] * p[k[1]] - v for k, v in ps.items()}
        assert V == sum(D[k] * (z[k[0]] - z[k[1]]) ** 2 for k in PARES)
        assert all(sum(D[k] for k in PARES if h in k) == p[h] * (1 - p[h]) for h in range(4))
p, ps = parejas(F(2, 5), F(1, 10))
z = [u / v for u, v in zip(y, p)]
D = {k: p[k[0]] * p[k[1]] - v for k, v in ps.items()}
par = {k: D[k] * (z[k[0]] - z[k[1]]) ** 2 for k in PARES}
V = sum(par.values())
for k, v in zip(PARES, (1.5, 2.25, 6.25, 0, 1, .67)):
    cerca(par[k], v, .005)
cerca(V, 11.67, .005), cerca(sqrt(V), 3.4, .05), cerca(z[0] + z[3], 18.3, .05)
assert D[(0, 1)] == F(6, 100) and D[(0, 3)] == F(9, 100) and 2 * (1 - F(1, 2)) * S2(y) * 16 / 4 == F(80, 3)
cerca(sum(p[i] * (1 - p[i]) * z[i] ** 2 for i in range(4)), 96.67, .005)
assert 2 * sum(D[k] * z[k[0]] * z[k[1]] for k in PARES) == 85
cerca(par[(0, 3)] / ps[(0, 3)], 41.7, .05)
assert sum(ps[k] * (par[k] / ps[k]) for k in PARES) == V
ht = lambda i, j: (1 - p[i]) * z[i] ** 2 + (1 - p[j]) * z[j] ** 2 - 2 * D[(i, j)] / ps[(i, j)] * z[i] * z[j]
assert ht(1, 2) == -20 and par[(1, 2)] == 0 and sum(ps[k] * ht(*k) for k in PARES) == V

# Con reemplazo: las 16 muestras.
pr = [F(1, 5), F(1, 5), F(3, 10), F(3, 10)]
u = [a / b for a, b in zip(y, pr)]
V1 = sum(a * (b - 20) ** 2 for a, b in zip(pr, u))
M16 = [(pr[i] * pr[j], (u[i] + u[j]) / 2, (u[i] - u[j]) ** 2 / 4) for i, j in product(range(4), repeat=2)]
assert sum(a * b for a, b, _ in M16) == 20 and sum(a * (b - 20) ** 2 for a, b, _ in M16) == V1 / 2 == sum(a * c for a, _, c in M16)
cerca(V1, 33.3, .05), cerca(V1 / 2, 16.7, .05), cerca(sqrt(V1 / 2), 4.1, .05)
assert (u[0] - u[1]) ** 2 / 4 == 25 and sqrt(1 - 6 / 8) == .5

# Sorteo por separado.
assert 100 * F(1, 5) * F(4, 5) == 16 and 24 * 250 == 6000 and 4000 * F(92, 230) == 1600 and 92 * 20 == 1840
cerca(.9 ** 20, 1 / 8, .005), cerca(4 * 250, 1000, .1), cerca(40 - 2 * 6, 28, .01), cerca(40 + 2 * 6, 52, .01)

# Sesgo de la razón: la fórmula exacta y la cota, en muchas poblaciones.
de = lambda a: sqrt(media([(k - media(a)) ** 2 for k in a]))
def razon(x, y):
    xm = [F(x[i] + x[j], 2) for i, j in PARES]
    b = [F(y[i] + y[j], x[i] + x[j]) for i, j in PARES]
    B, mx = F(sum(y), sum(x)), media([F(k) for k in x])
    assert media(b) - B == -media([(q - media(b)) * (w - mx) for q, w in zip(b, xm)]) / mx
    return b, media(b) - B, de(b), de(xm) / float(mx)
for x4 in range(2, 13):
    for y4 in range(1, 12):
        _, se, eb, cv = razon((1, 2, 3, x4), (5, 6, 7, y4))
        assert abs(se) <= eb * cv + 1e-12
b, se, eb, cv = razon((1, 2, 3, 6), (5, 6, 7, 6))
for a, c in zip(b, (3.67, 3, 1.57, 2.6, 1.5, 1.44)):
    cerca(a, c, .005)
cerca(media(b), 2.3, .005), cerca(se, .30, .005), cerca(eb, .85, .005), cerca(se / eb, .35, .005), cerca(cv, .36, .005)
cerca((1 + 1 / 3) / 2, .67, .005)

# Razón con estratos.
X, ty, tx = (1000, 500), (2700, 3000), (900, 600)
assert sum(a * F(b, c) for a, b, c in zip(X, ty, tx)) == 5500 and F(sum(ty), sum(tx)) * 1500 == 5700 and 5 * 10 == 50

# Combinación de dos encuestas.
junta = lambda t, w: sum(a * b for a, b in zip(t, w)) / sum(w)
t, W = (100, 160), (F(1, 400), F(1, 1600))
assert junta(t, W) == 112 and W[0] / sum(W) == F(4, 5)
R = (F(100, 400), F(160, 1600))
cerca(junta(t, R), 117, .2), cerca(R[0] / sum(R), .71, .005), cerca(sqrt(1 / sum(W)), 17.9, .05)
cerca(sqrt(144 / 25), 2.4, .001), cerca(25 / sqrt(8), 8.8, .05), cerca(sqrt(2), 1.4, .05), cerca(sqrt(8), 2.8, .05)

# Conjuntos ordenados: la menor de una pareja y la mayor de otra, en las 36 muestras.
mn, mx = [min(y[i], y[j]) for i, j in PARES], [max(y[i], y[j]) for i, j in PARES]
v = [(a + b) / 2 for a in mn for b in mx]
assert media(v) == 5
cerca(media(mn), 3.33, .005), cerca(media(mx), 6.67, .005), cerca(de(v), 1.05, .005), cerca(sqrt(F(5, 2) * F(2, 3)), 1.29, .005)
for m in range(2, 9):  # valores parejos entre 0 y 1: la ganancia máxima
    vo = (F(1, 12) - sum((F(r, m + 1) - F(1, 2)) ** 2 for r in range(1, m + 1)) / m) / m
    assert F(1, 12 * m) / vo == F(m + 1, 2)
    assert sum((F(r, m + 1) - F(1, 2)) ** 2 for r in range(1, m + 1)) / m * 12 == F(m - 1, m + 1)
assert 2.18 / 4.55 < .5

comprueba("varianza-parejas", F(4, 25) - F(1, 10), F(5, 100) / F(15, 100) * 900)
comprueba("con-reemplazo", sqrt(10000 / 3), F(300 + 300 + 250, 3))
comprueba("muestreo-poisson", sqrt(400 * .1 * .9))
comprueba("sesgo-razon", 100 * .2 / 4)
comprueba("razon-estratos", sqrt(36) * 5)
comprueba("varianza-inversa", junta((50, 60), (F(1, 9), F(1, 16))))
comprueba("conjuntos-ordenados", 50 / F(5, 2))
print("Capítulo 55: parejas, reemplazo, sorteo por separado, razones, combinación y conjuntos ordenados, sin diferencias.")
