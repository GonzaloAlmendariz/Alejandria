"""Capítulo 203: seguimiento con gráficos de control."""
from fractions import Fraction as F
from math import comb, exp, gamma, log, log2, sqrt
from statistics import median, stdev

from comun import *  # noqa: F403


def cambios(x):
    d = [abs(b - a) for a, b in zip(x, x[1:])]
    return sum(d) / len(d)


def poisson(k, m):
    p, s = exp(-m), 0
    for i in range(k + 1):
        s += p
        p *= m / (i + 1)
    return s


# Gráfico de corrida
x = [14, 16, 15, 17, 13, 16, 11, 12, 10, 13, 11, 12]
assert median(x) == 13
lado = [1 if v > 13 else -1 for v in x if v != 13]
racha = mejor = 1
for a, b in zip(lado, lado[1:]):
    racha = racha + 1 if a == b else 1
    mejor = max(mejor, racha)
assert len(lado) == 10 and mejor == 5 and sum(a != b for a, b in zip(lado, lado[1:])) == 1


def minimo(n):
    """El menor número de cruces cuya probabilidad acumulada llega a 5 %."""
    s = 0
    for k in range(n):
        s += comb(n - 1, k)
        if s >= 0.05 * 2 ** (n - 1):
            return k


for n, r, m in ((10, 6, 2), (12, 7, 3), (20, 7, 6), (24, 8, 8)):
    assert round(log2(n) + 3) == r and minimo(n) == m, (n, minimo(n))
cerca(10 / 2**9, 0.02, 0.0005)
comprueba("grafico-corrida", log2(32) + 3, F(21 - 1, 2))

# Porcentaje
for n, e, a, b in ((25, 8, -4, 44), (100, 4, 8, 32), (400, 2, 14, 26)):
    cerca(100 * sqrt(0.16 / n), e, 1e-9)
    cerca(20 - 3 * e, a, 1e-9)
    cerca(20 + 3 * e, b, 1e-9)
cerca(0.92**15, 0.29, 0.005)
comprueba("grafico-porcentaje", 10 + 3 * 100 * sqrt(0.09 / 100), 100 * F(5 + 30 + 10, 20 + 300 + 80))

# Conteos
cerca(1 - poisson(14, 9), 0.04, 0.005)
cerca(6 + 3 * sqrt(6 / 4), 9.7, 0.05)
cerca(6 - 3 * sqrt(6 / 4), 2.3, 0.05)
cerca(6 + 3 * sqrt(6), 13.3, 0.06)
comprueba("grafico-conteos", 25 + 3 * sqrt(25), 8 + 3 * sqrt(F(8, 2)))

# Días entre casos
for d, p in ((100, 0.19), (180, 0.05), (276, 0.01)):
    cerca(exp(-d / 60), p, 0.005)
cerca(1 - exp(-5 / 60), 0.08, 0.0005)
cerca(1 - exp(-1), 0.63, 0.005)
cerca(exp(-0.95), 0.39, 0.005)
comprueba("dias-entre-casos", exp(-100 / 50), -40 * log(0.05))

# Promedio y variación
c4 = lambda n: sqrt(2 / (n - 1)) * gamma(n / 2) / gamma((n - 1) / 2)  # noqa: E731
for n, c, b in ((3, 0.886, 2.57), (4, 0.921, 2.27), (5, 0.940, 2.09), (10, 0.973, 1.72)):
    cerca(c4(n), c, 0.0005)
    cerca(1 + 3 * sqrt(1 - c4(n) ** 2) / c4(n), b, 0.005)
cerca(3 * 4 / (c4(5) * sqrt(5)), 5.7, 0.05)
cerca(4 * 2.089, 8.4, 0.05)
y = [12, 48, 15, 50, 25]
assert sum(y) == 150
cerca(stdev(y), 18, 0.05)
comprueba("promedio-variacion", 3 * 6 / (c4(4) * 2), 7 / 2.326)

# Muchos casos
x = [19.0, 21.2, 20.4, 18.8, 20.6, 20.0]
ee = 100 * sqrt(0.2 * 0.8 / 10000)
z = [(v - 20) / ee for v in x]
cerca(sum(x) / 6, 20, 1e-9)
for a, b in zip(z, (-2.5, 3, 1, -3, 1.5, 0)):
    cerca(a, b, 1e-9)
cerca(cambios(z), 3.5, 1e-9)
f = cambios(z) / 1.128
cerca(f, 3.1, 0.05)
cerca(20 - 3 * ee * f, 16.3, 0.05)
cerca(20 + 3 * ee * f, 23.7, 0.05)
comprueba("limites-muchos-casos", 100 * sqrt(0.25 / 10000), 3 * 0.3 * 2.256 / 1.128)

# Espera de una alarma
p = lambda d: Phi(d - 3) + Phi(-d - 3)  # noqa: E731
for d, e in ((0, 370.4), (1, 43.9), (2, 6.3), (3, 2.0)):
    cerca(1 / p(d), e, 0.05)
cerca(sum(k * p(1) * (1 - p(1)) ** (k - 1) for k in range(1, 4000)), 1 / p(1), 0.001)
cerca(1 - (1 - p(0)) ** 240, 0.48, 0.005)
cerca(log(0.5) / log(1 - p(0)), 256.4, 0.1)
cerca(1 - (1 - p(1)) ** 6, 0.13, 0.005)
cerca(240 / 92, 2.6, 0.05)
comprueba("espera-alarma", F(3 * 52, 50), 1 - F(1, 2) ** 3, 10 * 12 * F(1, 100))

# Suma acumulada, con fracciones
x = [31, 28, 33, 29, 34, 33, 35, 30, 36, 34, 35, 36]
a = [F(v - 30, 4) - F(1, 2) for v in x]
C = []
for v in a:
    C.append(max(F(0), (C[-1] if C else 0) + v))
assert C == [0, 0, F(1, 4), 0, F(1, 2), F(3, 4), F(3, 2), 1, 2, F(5, 2), F(13, 4), F(17, 4)]
for t in range(12):
    assert C[t] == max([F(0)] + [sum(a[j:t + 1]) for j in range(t + 1)])


def espera(d, h, k=0.5, m=400):
    """Espera promedio de una suma hacia un solo lado, por cadena de Markov."""
    w = 2 * h / (2 * m - 1)
    P = lambda q: Phi(q - d)  # noqa: E731
    paso = [P((j + 0.5) * w + k) - P((j - 0.5) * w + k) for j in range(-m, m)]
    e = [1.0] * m
    # Eliminación por iteración: e = 1 + P(volver a cero) e0 + suma
    for _ in range(60 if d else 0):
        e = [1 + P((-i + 0.5) * w + k) * e[0] + sum(paso[j - i + m] * e[j] for j in range(1, m)) for i in range(m)]
    return e[0]


cerca(espera(1, 4, m=60), 8.38, 0.05)
comprueba("suma-acumulada", 2 + 1.3 - 0.5, max(0, 0.3 - 1 - 0.5), F(3, 2))

# Promedio con olvido
E, e = [], 30
for v in x:
    e = 0.2 * v + 0.8 * e
    E.append(round(e, 1))
assert [round(v, 1) for v in E] == [30.2, 29.8, 30.4, 30.1, 30.9, 31.3, 32.1, 31.6, 32.5, 32.8, 33.3, 33.8], E
cerca(0.2 * 36 + 0.8 * e, 34.2, 0.05)
cerca(sum((0.2 * 0.8**i) ** 2 for i in range(200)), 1 / 9, 1e-9)
comprueba("ewma", 0.3 * 60 + 0.7 * 50, 3 * 10 * sqrt(0.4 / 1.6))

# Cambio de límites
x = [71, 74, 70, 73, 75, 72, 71, 74]
cerca(sum(x) / 8, 72.5, 1e-9)
cerca(cambios(x), 2.71, 0.005)
cerca(72.5 - 2.66 * cambios(x), 65.3, 0.05)
cerca(72.5 + 2.66 * cambios(x), 79.7, 0.05)
comprueba("recalcular-limites", 80 - 3 / 1.128 * 3, F(18 * 2 + 12, 19))

# Meta y límites
cerca(Phi(-0.5), 0.31, 0.005)
comprueba("meta-limites", 100 * Phi(1), 90 + 3 * 2)

# Ajustar de más: la varianza, sumando los pesos de cada azar
for q, d, m in ((0, 10, 4.6), (0.2, 10.5, 5.8), (1, 14.1, 15.7)):
    v = 1 + sum((q * (1 - q) ** i) ** 2 for i in range(500))
    cerca(v, 2 / (2 - q), 1e-9)
    cerca(10 * sqrt(v), d, 0.05)
    cerca(200 * Phi(-20 / (10 * sqrt(v))), m, 0.05)
cerca(2 / 2**9, 0.004, 0.0005)
comprueba("ajustar-de-mas", 6 * sqrt(2), 3 * sqrt(2 / 1.5))

# Capacidad
for q, m in ((2, 4.6), (3, 0.27), (4, 0.006)):
    cerca(200 * Phi(-q), m, 0.05 if q == 2 else 0.0005)
cerca(6 / 4.8, 1.25, 1e-9)
cerca(2 / 2.4, 0.83, 0.005)
cerca(8760 * (Phi(-2.5) + Phi(-5)), 54, 0.5)
cerca(8760 * 2 * Phi(-3.75), 1.5, 0.06)
cerca(100 * Phi(-2), 2.3, 0.05)
comprueba("capacidad-proceso", F(12, 9), F(22 - 19) / F(9, 2))
