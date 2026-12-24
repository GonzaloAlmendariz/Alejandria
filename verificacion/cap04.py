"""Capítulo 4: permutaciones, inversión de la prueba, poder, tamaño de muestra y verosimilitud."""
import random
from math import ceil, exp, log, log2, pi, tan, atan, cos

from comun import *  # noqa: F403

random.seed(4)


def cuantil(p):
    a, b = -9.0, 9.0
    for _ in range(80):
        m = (a + b) / 2
        a, b = (m, b) if Phi(m) < p else (a, m)
    return (a + b) / 2


def t_fuera(q, v, n=4000):
    """Área de la t más allá de q, a los dos lados, con el cambio t = raíz(v) tan(a)."""
    f = lambda a: cos(a) ** (v - 1)
    def simpson(b):
        h = b / n
        return h / 3 * (f(0) + f(b) + sum((4 if i % 2 else 2) * f(i * h) for i in range(1, n)))
    return 1 - simpson(atan(q / sqrt(v))) / simpson(pi / 2)


def t_cuantil(v, fuera=0.05):
    a, b = 0.0, 700.0
    for _ in range(50):
        m = (a + b) / 2
        a, b = (m, b) if t_fuera(m, v, 600) > fuera else (a, m)
    return (a + b) / 2


Z, Z80 = cuantil(0.975), cuantil(0.8)
K = Z + Z80
cerca(K, 2.8016, 1e-4)

# Valor p: todos los repartos.
dif = lambda v, m: media([v[i] for i in m]) - media([v[i] for i in range(len(v)) if i not in m])
def p_perm(v, m):
    o = abs(dif(v, m))
    todos = [abs(dif(v, x)) for x in muestras(len(v), len(m))]
    return F(sum(d >= o for d in todos), len(todos))

casas = [F(x) for x in (5, 6, 6, 8)]
assert [dif(casas, m) for m in muestras(4, 2)] == [F(-3, 2), F(-3, 2), F(1, 2), F(-1, 2), F(3, 2), F(3, 2)] and p_perm(casas, (0, 1)) == F(4, 6)
ocho = [F(x) for x in (10, 12, 13, 17, 15, 18, 19, 20)]
assert p_perm(ocho, (4, 5, 6, 7)) == F(4, 70) and dif(ocho, (4, 5, 6, 7)) == 5
assert p_perm([F(x) for x in (10, 12, 13, 17, 18, 18, 19, 20)], (4, 5, 6, 7)) == F(2, 70)
t8 = 5 / sqrt((S2(ocho[:4]) + S2(ocho[4:])) / 4)
assert round(t_fuera(t8, 6), 3) == 0.034
for _ in range(25):  # P(p <= alfa) <= alfa, con y sin empates
    N, v = 6, [F(random.randint(0, 6)) for _ in range(6)]
    ps = [p_perm(v, m) for m in muestras(N, 3)]
    assert all(F(sum(p <= a for p in ps), 20) <= a for a in {*ps, F(1, 20), F(1, 10)}) and min(ps) >= F(2, 20)
assert comb(100, 50) > 1e28
comprueba("valor-p", F(2, comb(10, 5)), F(561, 10001), log2(20))
assert round(log2(100), 1) == 6.6

# El intervalo como lista.
V = (1 - F(1, 2)) * F(20, 3) / 2
cerca(sqrt(V), 1.29, 0.002)
assert (round(4 - 1.96 * sqrt(V), 2), round(4 + 1.96 * sqrt(V), 2)) == (1.47, 6.53) and round(-3 / sqrt(V), 2) == -2.32
ee = sqrt(0.52 * 0.48 / 600)
assert (round(100 * (0.52 - Z * ee), 1), round(100 * (0.52 + Z * ee), 1)) == (48.0, 56.0) and round(2 * Phi(-0.02 / ee), 3) == 0.327
cerca(2 * Phi(-Z * sqrt(2)), 0.0056, 1e-4)
def wilson(x, n):
    p, z = x / n, Z
    c, h = (p + z * z / 2 / n) / (1 + z * z / n), z / (1 + z * z / n) * sqrt(p * (1 - p) / n + z * z / 4 / n / n)
    return c - h, c + h
assert [round(100 * x, 1) for x in wilson(2, 50)] == [1.1, 13.5] and round(100 * (0.04 - Z * sqrt(0.04 * 0.96 / 50)), 1) == -1.4
for x in wilson(2, 50):
    cerca(abs(0.04 - x) / sqrt(x * (1 - x) / 50), Z, 1e-9)
comprueba("lista-valores", F(4) / F(3, 2), 6.8 / 2 / 1.96)
assert round(5 * sqrt(2), 2) == 7.07

# Grandes números: Chebyshev exacto en poblaciones chicas, con reposición.
from itertools import product
for _ in range(20):
    a = [F(random.randint(0, 9)) for _ in range(4)]
    m, v = media(a), media([(x - media(a)) ** 2 for x in a])
    pr = [media(s) for s in product(a, repeat=3)]
    for e in (F(1), F(2), F(7, 2)):
        assert F(sum(abs(x - m) >= e for x in pr), 64) <= v / (3 * e * e)
comprueba("limite-central", F(100 * 144, 400 * 4))
assert 2 * Phi(-3 / 0.9) < 0.001 and 2 * Phi(-2 / 0.6) < 0.001

# Poder.
poder = lambda k: Phi(k - Z) + Phi(-k - Z)
phi = lambda x: exp(-x * x / 2) / sqrt(2 * pi)
exagera = lambda k: (k * Phi(k - Z) + phi(Z - k) - k * Phi(-k - Z) + phi(Z + k)) / poder(k) / k
s40 = 9 * sqrt(2 / 40)
assert round(s40, 2) == 2.01 and round(poder(3 / s40), 2) == 0.32 and round(Z * s40, 2) == 3.94 and round(3 * exagera(3 / s40), 1) == 5.3
sim = [x for x in (random.gauss(3, s40) for _ in range(200000)) if abs(x) > Z * s40]
cerca(sum(map(abs, sim)) / len(sim), 3 * exagera(3 / s40), 0.03)
cerca(len(sim) / 200000, poder(3 / s40), 0.005)
assert 141 <= 2 * K**2 * 81 / 9 < 142 and round(poder(Z), 2) == 0.5
assert (100 * F(45, 125), round(100 * 45 / 65)) == (36, 69)
comprueba("poder", 100 * poder(2.5), 36 * 4, F(100 * 45, 105))

# Tamaño de muestra.
n0 = (1.96 * 10 / 2) ** 2
assert round(n0, 2) == 96.04 and round(n0 / (1 + n0 / 900), 1) == 86.8
cerca(1.96**2 * (1 - (n0 / (1 + n0 / 900)) / 900) * 100 / (n0 / (1 + n0 / 900)), 4)
nn = K**2 * (0.4 * 0.6 + 0.45 * 0.55) / 0.05**2
assert ceil(nn) == 1531 and ceil(1.5 * nn) == 2296 and 4592 / 0.7 == 6560 and ceil(Z**2 * 0.25 / 0.03**2 * 1.5) == 1601 and round(4592 / 1.5) == 3061
cerca(nn, 1530.5, 0.1)
cerca(1.5 * nn, 2295.8, 0.1)
assert round(0.25 / 0.16, 2) == 1.56 and round(0.25 / 0.24, 2) == 1.04 and round(98 / sqrt(1200), 2) == 2.83
comprueba("tamano", 1.96**2 * 0.16 / 0.0016, 98 / sqrt(1200 / 1.45), 98 / sqrt(300), F(250000, 90000))
assert round(98 * 2 / sqrt(1200), 1) == 5.7 and round(98 / sqrt(600), 1) == 4.0

cerca(K * 9.02 * sqrt(1 / (0.25 * 900)), 1.7, 0.03)
comprueba("emd", 2.8 * 20 / 10, 4 / F(1, 2), 16)
assert (round(1 - 1.645 * 1.2, 2), round(1 + 1.645 * 1.2, 2)) == (-0.97, 2.97)
comprueba("no-es-no", 1.5 + 1.645 * 1.8)

# Muchas comparaciones.
def bh(p, a=0.05):
    o = sorted(p)
    return max([i + 1 for i, x in enumerate(o) if x <= a * (i + 1) / len(o)], default=0)
cinco = [0.001, 0.012, 0.021, 0.045, 0.30]
assert sum(x < 0.05 for x in cinco) == 4 and sum(x < 0.01 for x in cinco) == 1 and bh(cinco) == 3 and round(1 - 0.95**20, 2) == 0.64
comprueba("muchas", 100 * (1 - 0.95**10), bh([0.004, 0.02, 0.03, 0.2]))
def mira():  # cinco miradas, cada 100 casos
    s = 0
    for i in range(1, 6):
        s += random.gauss(0, 10)
        if abs(s) / sqrt(100 * i) > Z:
            return True
    return False
cerca(sum(mira() for _ in range(60000)) / 60000, 0.14, 0.006)

# t de Student.
assert [round(100 * (1 - t_fuera(1.96, v)), 1) for v in (4, 9, 29, 99)] == [87.8, 91.8, 94.0, 94.7]
assert [round(t_cuantil(v), 2) for v in (4, 9, 29, 99)] == [2.78, 2.26, 2.05, 1.98] and round(t_cuantil(999), 3) == 1.962
assert round(2.262 * 6 / sqrt(10), 2) == 4.29 and round(1.96 * 6 / sqrt(10), 2) == 3.72
comprueba("t-no-z", t_cuantil(4) * sqrt(5))

# Bootstrap.
a = [F(x) for x in (1, 4, 6, 9)]
bt = [media(s) for s in product(a, repeat=4)]
assert E((x - media(a)) ** 2 for x in bt) == F(3, 4) * S2(a) / 4
assert round(1 / sqrt(300), 3) == 0.058 and round(sqrt(1.9 / 300), 3) == 0.080 and round(1 - sqrt(7 / 8), 2) == 0.06 and round(1 - sqrt(1 / 1.9), 2) == 0.27
cerca(sqrt(1.9 / 300 * 29 / 30), 0.078, 0.0006)
comprueba("boot-no", 100 * sqrt(0.8))
tq, ct, cb, R = t_cuantil(7), 0, 0, 2500
for _ in range(R):  # ocho datos exponenciales: cobertura de la t y del bootstrap de percentiles
    x = [random.expovariate(1) for _ in range(8)]
    m = sum(x) / 8
    s = sqrt(sum((y - m) ** 2 for y in x) / 7)
    ct += abs(m - 1) <= tq * s / sqrt(8)
    b = sorted(sum(random.choices(x, k=8)) / 8 for _ in range(400))
    cb += b[10] <= 1 <= b[389]
cerca(ct / R, 0.90, 0.02)
cerca(cb / R, 0.84, 0.025)

# Chi cuadrado.
def ji(O):
    f, c, n = [sum(x) for x in O], [sum(x) for x in zip(*O)], sum(map(sum, O))
    return sum((F(o) - F(f[i] * c[j], n)) ** 2 / F(f[i] * c[j], n) for i, x in enumerate(O) for j, o in enumerate(x))
x2 = ji([[120, 80], [100, 100]])
assert round(float(x2), 2) == 4.04 and round(2 * Phi(-sqrt(x2)), 3) == 0.044 and F(1, 100) / (F(55, 100) * F(45, 100) * F(2, 200)) == x2
for _ in range(30):
    a, b, c, d = (random.randint(1, 60) for _ in range(4))
    p = F(a + c, a + b + c + d)
    assert ji([[a, b], [c, d]]) == (F(a, a + b) - F(c, c + d)) ** 2 / (p * (1 - p) * (F(1, a + b) + F(1, c + d)))
    assert ji([[2 * a, 2 * b], [2 * c, 2 * d]]) == 2 * ji([[a, b], [c, d]])
comprueba("ji", F(120 * 90, 300), 3 * 2)

# Verosimilitud.
L = lambda p, k, n: p**k * (1 - p) ** (n - k)
for n in range(2, 12):
    for k in range(1, n):
        assert all(L(F(i, 60), k, n) < L(F(k, n), k, n) for i in range(1, 60) if F(i, 60) != F(k, n))
r = L(F(7, 10), 7, 10) / L(F(1, 2), 7, 10)
assert round(float(r), 3) == 2.277 and 3700 < r**10 < 3760 and L(F(1, 2), 2, 4) == F(1, 16) and round(float(L(F(1, 4), 2, 4)), 3) == 0.035
cerca(log(L(0.25, 2, 4) / 0.0625), -0.58, 0.006)
mercado = {N: F(comb(10, 4) * comb(N - 10, 16), comb(N, 20)) for N in range(26, 301)}
tope = max(mercado.values())
assert [N for N, v in mercado.items() if v == tope] == [49, 50]
dentro = [N for N, v in mercado.items() if 2 * log(float(tope / v)) < Z**2]
assert (min(dentro), max(dentro)) == (31, 127)
comprueba("verosimilitud", L(0.8, 4, 5) / 0.5**5, F(1, 8), r**4)
# Los números de las notas a mano.
assert F(5 + 6, 2) - F(6 + 8, 2) == F(-3, 2) and round(561 / 10001, 4) == 0.0561 and round(2 / comb(10, 5), 4) == 0.0079
assert round(3 / sqrt(5 / 3), 2) == 2.32 and round((0.52 - 0.50) / 0.0204, 2) == 0.98 and round(3.4 / 1.96, 3) == 1.735 and round(sqrt(50), 2) == 7.07
assert F(81, 100 * 9) == F(144, 400 * 4) == F(9, 100) and round(9 * sqrt(2 / 40), 2) == 2.01 and F(45, 80 + 45) == F(36, 100) and round(2.801585**2, 2) == 7.85
assert round(1.96**2 * 0.2 * 0.8 / 0.04**2, 2) == 384.16 and round(98 / sqrt(828), 2) == 3.41 and round(98 / sqrt(300), 2) == 5.66
assert round(98 / sqrt(1200), 1) == 2.8 and round(2 * 98 / sqrt(1200), 1) == 5.7 and round(2.8 * 9.02 * sqrt(1 / (0.25 * 900)), 1) == 1.7
assert round(1.5 + 1.645 * 1.8, 3) == 4.461 and round(0.95**20, 2) == 0.36 and round(1 - 0.95**20, 2) == 0.64 and round(1 - 0.95**10, 3) == 0.401
assert round(sqrt(7 / 8), 2) == 0.94 and round(sqrt(1.9 / 300), 3) == 0.080 and round(2.776 * 5 / sqrt(5), 2) == 6.21 and round(2.26 * 1.90, 2) == 4.29
assert round(0.8**4 * 0.2 / 0.5**5, 2) == 2.62 and round(2.277**4, 1) == 26.9 and F(55, 100) * 200 == 110 and F(3, 10) * 120 == 36
# errores comunes, en "Se confunde con"
assert abs(Phi(1.96 - 1.96) + Phi(-1.96 - 1.96) - 0.5) < 0.001 and round(1 - 0.95**20, 2) == 0.64
dice("emd", "uno de 1.96 errores estándar lo detecta la mitad de las veces"), dice("muchas", "casi dos de cada tres veces")
print("Capítulo 4: permutaciones, poder, muestras y verosimilitud, sin diferencias.")
