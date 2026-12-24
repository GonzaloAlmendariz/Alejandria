"""Capítulo 18: integrales, densidades, percentiles, Gini, cambio de variable y densidad conjunta."""
from comun import *  # noqa: F403


def integra(f, a, b, n=2000):
    """Regla de Simpson."""
    h = (b - a) / n
    return h / 3 * (f(a) + f(b) + sum((4 if i % 2 else 2) * f(a + i * h) for i in range(1, n)))


# Pedacitos
f = lambda x: 12 * x - 3 * x * x
suma_n = lambda f, a, b, n: sum(f(a + F(i * (b - a), n)) for i in range(n)) * F(b - a, n)
assert suma_n(f, 0, 4, 4) == 30 and suma_n(f, 0, 4, 8) == F(63, 2)
assert [f(F(i, 2)) for i in range(8)] == [0, F(21, 4), 9, F(45, 4), 12, F(45, 4), 9, F(21, 4)]
Fj = lambda x: 6 * x**2 - x**3
assert Fj(4) - Fj(0) == 32
cerca(integra(f, 0, 4), 32)
for n in (1, 3, 8, 40):  # cota del teorema: M es lo mayor de |12 - 6x| en [0, 4]
    assert abs(suma_n(f, 0, 4, n) - 32) <= F(12 * 16, 2 * n)
assert sum(f(F(2 * i + 1, 2)) for i in range(4)) == 33
c = lambda x: x * x
assert sum(c(i) for i in (1, 2, 3)) == 14
comprueba("pedacitos", integra(c, 0, 3), suma_n(c, 0, 3, 3), Fj(2))

# Altura
u = F(1, 20)
assert 5 * u == F(1, 4) and u * 60 == 3 and F(1, 12) * 3 == F(1, 4)
lin2 = lambda x: 2 * x
comprueba("altura-prob", 4 * u, F(1, 5), integra(lin2, .5, 1))
cerca(integra(lin2, 0, .5), .25)

# Densidad y acumulada
cerca(.8**2 - .5**2, .39), cerca(sqrt(.5), .707, .0005), cerca(sqrt(.36), .6)
G = lambda x: 1 - math.exp(-x / 10)
cerca(G(5), .39, .005), cerca(10 * math.log(2), 6.9, .05), cerca(G(10 * math.log(2)), .5)
phi = lambda z: math.exp(-z * z / 2) / sqrt(2 * math.pi)
cerca(phi(0) / 8, .0499, 5e-5), cerca(.025 / (phi(0) / 8), .50, .005), cerca(8 / 20, .4)
cerca(integra(phi, -1.96, 1.96), .95, .0005)
ee_q = lambda p, z: sqrt(p * (1 - p)) / phi(z)
assert ee_q(.95, 1.645) > ee_q(.5, 0)
comprueba("densidad", .36 - .04, sqrt(.81), 1 - G(20))
# Error de la mediana, exacto: densidad del estadístico de orden central con 401 casos normales
n, k = 401, 200
lg = math.lgamma(n + 1) - 2 * math.lgamma(k + 1)
dens = lambda z: math.exp(lg + k * math.log(max(1e-300, Phi(z) * (1 - Phi(z))))) * phi(z)
cerca(8 * sqrt(integra(lambda z: z * z * dens(z), -1, 1)), .50, .005)

# Gini
dif = lambda x: sum(abs(a - b) for a in x for b in x)
gini = lambda x: F(dif(x), 2 * len(x) * sum(x))


def lorenz(x):
    x, L = sorted(x), [F(0)]
    for v in x:
        L.append(L[-1] + F(v, sum(x)))
    return L


trap = lambda x: 1 - 2 * sum((a + b) / 2 for a, b in zip(lorenz(x), lorenz(x)[1:])) / len(x)
for x in ([2, 4, 6, 8], [1, 2, 3], [0, 0, 7, 9, 30], [5, 5, 5]):
    assert gini(x) == trap(x) == F(sum(v * (2 * i - len(x) - 1) for i, v in enumerate(sorted(x), 1)), len(x) * sum(x))
    assert gini([3 * v for v in x]) == gini(x) and gini([v + 5 for v in x]) == gini(x) * media([F(v) for v in x]) / (media([F(v) for v in x]) + 5)
casas = [2, 4, 6, 8]
assert gini(casas) == F(1, 4) and lorenz(casas) == [0, F(1, 10), F(3, 10), F(3, 5), 1] and gini([v + 5 for v in casas]) == F(1, 8)
cerca(1 - 2 * integra(lambda p: p * p, 0, 1), 1 / 3), cerca(1 - .9**2, .19)
pareto = lambda p, a=1.5: 1 - (1 - p)**(1 - 1 / a)
cerca(1 - 2 * integra(pareto, 0, 1, 200000), 1 / (2 * 1.5 - 1), 1e-4), cerca(1 - pareto(.9), .46, .005)
comprueba("gini", gini([1, 2, 3]), 100 * (1 - .25), 1 - 2 * integra(lambda p: p**3, 0, 1))

# Esperanza y varianza
E1, E2 = integra(lambda x: 2 * x * x, 0, 1), integra(lambda x: 2 * x**3, 0, 1)
cerca(E1, 2 / 3), cerca(E2, .5), cerca(E2 - E1**2, 1 / 18), cerca(1 / 18, .056, .0005)
cerca(integra(lambda x: (x - 30)**2 / 20, 20, 40), 400 / 12), cerca(sqrt(400 / 12), 5.8, .05), cerca(1 / 12, .083, .0005)
comprueba("esperanza-cont", integra(lambda x: 3 * x**3, 0, 1), sqrt(integra(lambda x: (x - 7.5)**2 / 15, 0, 15)))
for k in (.5, 1, 2, 3.5, 6):  # las fórmulas de la figura
    g = lambda x: k * x**(k + 1)
    m = integra(lambda t: k * t**(2 * k + 1) * 2, 0, 1)  # x = t², para suavizar el comienzo
    cerca(m, k / (k + 1), 1e-6)

# Cambio de variable
cerca(math.exp(7 - .64), 578, .5), cerca(math.exp(7), 1097, .5), cerca(math.exp(7.32), 1510, .5), cerca(math.exp(6.2), 493, .5)
ln = lambda x: phi((math.log(x) - 7) / .8) / .8 / x
cerca(integra(lambda y: math.exp(y) * phi((y - 7) / .8) / .8, 0, 15), math.exp(7.32), .01)
assert ln(578.2) > ln(560) and ln(578.2) > ln(600)
comprueba("cambio", 1 / (2 * sqrt(.25)), .5 / 3)

# Conjunta
h = lambda x, y: x + y
doble = lambda g, a, b: integra(lambda x: integra(lambda y: g(x, y), a, b, 20), a, b, 20)
cerca(doble(h, 0, 1), 1)
cerca(integra(lambda y: y * y, 0, 1) / .5, 2 / 3), cerca(integra(lambda y: y * (1 + y), 0, 1) / 1.5, 5 / 9)
cerca(sqrt(1 - .36), .8)
comprueba("conjunta", doble(h, 0, .5), sqrt(1 - .64))
# errores comunes, en "Se confunde con"
cerca(.05 * 60, 3), dice("altura-prob", "0.05 por minuto y 3 por hora")
print("Capítulo 18: integrales, densidades y Gini, sin diferencias.")
