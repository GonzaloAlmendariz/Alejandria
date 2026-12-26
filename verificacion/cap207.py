"""Capítulo 207: datos con valores extremos y sin forma conocida."""
from fractions import Fraction as F
from itertools import combinations
from math import comb, log, pi, sqrt
from statistics import NormalDist, median, stdev

from comun import *  # noqa: F403

G = [40, 45, 50, 52, 55, 58, 60, 65, 70, 405]
BIEN = G[:-1] + [F(81, 2)]


def prom(x):
    return F(sum(F(t) for t in x), len(x))


def recorta(x, k):
    return prom(sorted(x)[k:len(x) - k])


# Punto de quiebre
assert (prom(G), prom(BIEN), median(G), median(BIEN)) == (90, F(5355, 100), 56.5, 53.5)
cerca(recorta(G, 1), 56.875, 1e-9)
cerca(recorta(G, 2), 56.67, 0.005)
cerca(recorta(BIEN, 1), 53.1875, 1e-9)
cerca(recorta(BIEN, 2), 53.33, 0.005)
for k in range(5):  # con k malos enormes resisten el recorte de k o más y la mediana
    malo = sorted(BIEN)[:10 - k] + [10**9] * k
    assert median(malo) < 100 and all((recorta(malo, r) < 100) == (r >= k) for r in range(5))
assert median(sorted(BIEN)[:5] + [10**9] * 5) > 10**8
cerca(pi / 2, 1.571, 0.0005)
comprueba("quiebre-estimador", 10, 100 * pi / 2, 51)


# Intervalo para la mediana, contando subconjuntos
def confianza(n, j):
    return 1 - 2 * F(sum(comb(n, k) for k in range(j)), 2**n)


cerca(confianza(10, 2), 0.979, 0.0005)
cerca(confianza(10, 3), 0.891, 0.0005)
cerca(confianza(100, 40), 0.965, 0.0005)
assert confianza(5, 1) == F(15, 16)
# comprobación por otro camino: poblaciones de cuatro valores iguales de probables, mediana entre el segundo y el tercero
from itertools import product  # noqa: E402

ac = sum(1 for m in product((1, 2, 3, 4), repeat=6) if min(m) < 2.5 < max(m))
assert F(ac, 4**6) == confianza(6, 1)
cerca(log(45), 3.81, 0.005)
cerca(log(70), 4.25, 0.005)
comprueba("intervalo-mediana", 100 * confianza(6, 1), 100 * confianza(8, 2), int(200 - 0.98 * 20))

# Densidad
cerca(24 / 2000, 0.012, 1e-12)
cerca(sqrt(0.12 * 0.88 / 200) / 10, 0.0023, 0.00005)
f, h = (lambda x: 1 - x**2), 0.1  # área exacta de una curva con segunda derivada -2
area = lambda x: (x + h - (x + h)**3 / 3) - (x - h - (x - h)**3 / 3)  # noqa: E731
cerca(area(0.3) / (2 * h), f(0.3) + h**2 * -2 / 6, 1e-12)
a, b, n = 2.0, 3.0, 50
hb = (b / (4 * a * n))**0.2
assert all(a * hb**4 + b / (hb * n) <= a * t**4 + b / (t * n) for t in (hb * 0.97, hb * 1.03))
comprueba("densidad-suave", F(30, 150) / 8, 10 / 32**0.2, 100 * 0.02 * 5)

# Media recortada
E = [3, 4, 5, 6, 8, 9, 30, 50]
assert prom(E) == F(115, 8) and recorta(E, 2) == 7 == median(E) and sum(t < prom(E) for t in E) == 6
D = [8, 11, 12, 13, 13, 14, 15, 15, 16, 20]
comprueba("media-recortada", recorta(D, 2), 45 - 2 * (45 // 10))


# Dispersión resistente
def mad(x):
    return median(abs(t - median(x)) for t in x)


def ric(x):
    o, n = sorted(x), len(x)

    def q(p):
        k = p * (n - 1)
        i = int(k)
        return o[i] + (k - i) * (o[min(i + 1, n - 1)] - o[i])
    return q(0.75) - q(0.25)


Z = NormalDist().inv_cdf(0.75)
cerca(Z, 0.6745, 0.00005)
cerca(1 / Z, 1.4826, 0.00005)
cerca(2 * Z, 1.349, 0.0005)
assert mad(G) == 7.5
for x, v in ((G, (111, 11.1, 9.8)), (G[:-1], (9.5, 7.4, 7.4))):
    cerca(stdev(x), v[0], 0.05 if v[0] < 100 else 0.5)
    cerca(mad(x) / Z, v[1], 0.05)
    cerca(ric(x) / (2 * Z), v[2], 0.05)
comprueba("dispersion-resistente", mad([20, 22, 25, 29, 90]), (69 - 42) / 1.349)

# Huber
c = 1.345 * mad(G) * 1.4826
cerca(c, 14.96, 0.005)
u = median(G)
for _ in range(500):
    p = [min(1, c / abs(t - u)) for t in G]
    u = sum(a * t for a, t in zip(p, G)) / sum(p)
cerca(u, 56.9, 0.05)
cerca(p[0], 0.89, 0.005)
cerca(p[-1], 0.04, 0.005)
assert all(t == 1 for t in p[1:-1])
cerca(405 - u, 348.1, 0.05)
cerca(sum(max(-c, min(c, t - u)) for t in G), 0, 1e-6)  # los tirones con tope se anulan
comprueba("peso-huber", 1.345 * 20 / 80, 1.345 * 20)


# Percentiles
def entre(n, q, a, b):
    return sum(comb(n, k) * q**k * (1 - q)**(n - k) for k in range(a, b))


cerca(entre(100, 0.9, 84, 96), 0.956, 0.0005)
cerca(0.9**20, 0.12, 0.005)
for q, n in ((0.9, 29), (0.95, 59), (0.99, 299)):
    assert q**n <= 0.05 < q**(n - 1)
comprueba("intervalo-cuantil", round(360 - 1.96 * 6), 100 * 0.95**30)

# Hodges-Lehmann
A, B = [10, 12, 15, 18], [14, 16, 21, 40]
d = sorted(y - x for x in A for y in B)
assert d == [-4, -2, -1, 1, 2, 3, 4, 4, 6, 6, 9, 11, 22, 25, 28, 30]
assert median(d) == 5 and prom(B) - prom(A) == 9 and sum(t > 0 for t in d) == 13
comprueba("diferencia-tipica", median(y - x for x in (5, 8, 9) for y in (10, 14)), 25 * 32)


# Theil-Sen
def sen(x, y):
    p = [F(y[j] - y[i], x[j] - x[i]) for i, j in combinations(range(len(x)), 2)]
    b = median(p)
    return b, median(t - b * s for s, t in zip(x, y)), p


def minimos(x, y):
    mx, my = prom(x), prom(y)
    b = sum((s - mx) * (t - my) for s, t in zip(x, y)) / sum((s - mx)**2 for s in x)
    return b, my - b * mx


X, Y = list(range(1, 8)), [12, 14, 15, 18, 19, 22, 60]
b, a, p = sen(X, Y)
assert (b, a, len(p)) == (2, 10, 21) and sum(t >= 8 for t in p) == 6 and max(p) == 38 and all(1 <= t <= 3 for t in p if t < 8)
for v, w in zip(minimos(X, Y) + minimos(X[:6], Y[:6]), (5.86, -0.57, 1.94, 9.87)):
    cerca(v, w, 0.005)
cerca(1 - sqrt(0.5), 0.293, 0.0005)
assert comb(6, 2) == 15 and comb(10, 2) == 45
comprueba("recta-medianas", sen([1, 2, 4], [4, 6, 19])[0], comb(12, 2))


# Yuen
def winsoriza(x, k):
    o = sorted(x)
    return [min(max(t, o[k]), o[len(x) - k - 1]) for t in x]


B2 = [52, 58, 61, 66, 68, 72, 75, 79, 88, 96]
assert sorted(winsoriza(G, 2)) == [50, 50, 50, 52, 55, 58, 60, 65, 65, 65]
sw = stdev(winsoriza(G, 2))
cerca(sw, 6.48, 0.005)
cerca(sw / (0.6 * sqrt(10)), 3.42, 0.005)
cerca(sqrt(9 * sw**2 / (6 * 5)), 3.55, 0.005)  # con la corrección de Yuen
dif = float(recorta(B2, 2) - recorta(G, 2))
cerca(dif, 13.5, 1e-9)
assert prom(B2) - prom(G) == F(-37, 2)
dd = [9 * stdev(winsoriza(x, 2))**2 / 30 for x in (G, B2)]
ee, gl = sqrt(sum(dd)), sum(dd)**2 / sum(t * t / 5 for t in dd)
cerca(ee, 5.516, 0.0005)


def cola_t(t, g, pasos=200000, tope=400):  # área de la cola por trapecios, con cambio de variable
    from math import gamma
    k = gamma((g + 1) / 2) / (sqrt(g * pi) * gamma(g / 2))
    w = 1 / t
    return sum(k * (1 + 1 / (g * z * z))**(-(g + 1) / 2) / (z * z) for z in (w * (i + 0.5) / pasos for i in range(pasos))) * w / pasos


cerca(2 * cola_t(dif / ee, gl, 20000), 0.035, 0.0005)
q = (25.8405 - 13.5) / ee
cerca(cola_t(q, gl, 20000), 0.025, 0.0001)
cerca(dif - q * ee, 1.2, 0.05)
comprueba("comparar-recortadas", 12 / (0.6 * 5), sum(winsoriza([2, 5, 6, 7, 30], 1)))

# Ancho de la ventana
cerca(200**-0.2, 0.347, 0.0005)
cerca(1.06 * 15 * 200**-0.2, 5.5, 0.05)
cerca(80**-0.2, 0.42, 0.005)
cerca(2000**-0.2, 0.22, 0.005)
comprueba("ancho-ventana", 1.06 * 10 / 32**0.2, 2**5)


# Jackknife
def sin_uno(f, n):
    t = [f([i for i in range(n) if i != k]) for k in range(n)]
    m = sum(t) / n
    return t, m, sqrt((n - 1) / n * sum((v - m)**2 for v in t))


g, r = [30, 45, 25, 60, 40], [3, 5, 2, 8, 2]
t, m, e = sin_uno(lambda i: sum(g[k] for k in i) / sum(r[k] for k in i), 5)
for v, w in zip(t, (10, 10.33, 9.72, 11.67, 8.89)):
    cerca(v, w, 0.005)
cerca(e, 1.82, 0.005)
cerca(sum((v - m)**2 for v in t), 4.13, 0.005)
cerca(4 * (m - 10), 0.49, 0.005)
z = [4, 7, 9, 12]
cerca(sin_uno(lambda i: sum(z[k] for k in i) / 3, 4)[2], stdev(z) / 2, 1e-12)  # con la media da s sobre raíz de n
assert set(sin_uno(lambda i: median(G[k] for k in i), 10)[0]) == {55, 58}
comprueba("quitar-uno", sqrt(3 / 4 * 2), 19 * 0.01)
