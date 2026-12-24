"""Capítulo 10: muestras sin sorteo, mezcla de fuentes, cuotas y referidos."""
import random

from comun import *  # noqa: F403

random.seed(10)
cov = lambda a, b: media([x * y for x, y in zip(a, b)]) - media(a) * media(b)
for _ in range(60):
    N = random.randint(4, 9)
    y = [F(random.randint(0, 12)) for _ in range(N)]
    if cov(y, y) == 0:
        continue
    n = random.randint(1, N - 1)
    S = random.sample(range(N), n)
    R = [F(i in S) for i in range(N)]
    f = F(n, N)
    rho = float(cov(R, y)) / sqrt(cov(R, R) * cov(y, y))
    cerca(float(media([y[i] for i in S]) - media(y)), rho * sqrt((1 - f) / f) * sqrt(cov(y, y)))
    # Esperanza de ρ y de ρ² sobre todas las muestras simples.
    err = [media([y[i] for i in s]) - media(y) for s in muestras(N, n)]
    assert sum(err) == 0 and media([e * e for e in err]) / ((1 - f) / f * cov(y, y)) == F(1, N - 1)
cerca(2 / 1 / sqrt(5), .894, .0005), cerca(sqrt(5), 2.24, .005), cerca(1 / sqrt(25e6 - 1), .0002, 1e-8)
err = lambda r, n, N=25e6, s=50: r * sqrt((N - n) / n) * s
nef = lambda r, n, N=25e6: n / (N - n) / r ** 2
for n, r, e, k in ((1e4, .001, 2.5, 400), (1e4, .005, 12.5, 16), (1e5, .005, 3.9, 161), (1e6, .005, 1.2, 1667)):
    cerca(err(r, n), e, .06), cerca(nef(r, n), k, .5)
cerca(98 / sqrt(1e5), .3, .02), cerca(err(.1, 95, 100), 1.1, .06)

# Mezcla y predecir más corregir.
for _ in range(30):
    v, u, b = (F(random.randint(1, 30), 4) for _ in range(3))
    q = u + b * b
    ecm = lambda l: (1 - l) ** 2 * v + l * l * q
    l = v / (v + q)
    assert ecm(l) == v * q / (v + q) < v and all(ecm(l + F(d, 9)) > ecm(l) for d in (-2, -1, 1, 2))
    N = 6
    y, m = [F(random.randint(0, 9)) for _ in range(N)], [F(random.randint(0, 9)) for _ in range(N)]
    e = [a - c for a, c in zip(y, m)]
    est = [media(m) + media([e[i] for i in s]) for s in muestras(N, 3)]
    assert media(est) == media(y) and media([(x - media(y)) ** 2 for x in est]) == F(1, 2) * S2(e) / 3
cerca(6.25 / 22.5, .28, .003), cerca(sqrt(6.25 * 16.25 / 22.5), 2.12, .005)
cerca(400 * (80 / 48) ** 2, 1111, .2), cerca(48 / 20, 2.4), cerca(6 / sqrt(9.25), 1.97, .005), cerca(sqrt(9.25), 3.04, .005)
cerca(10000 / 10400, .96, .002)

assert .6 * 30 + .4 * 80 == 50 and .9 * 30 + .1 * 80 == 35
d, y = [2, 5, 10, 20, 3], [1, 1, 0, 0, 1]
a, b = sum(q / k for q, k in zip(y, d)), sum(1 / k for k in d)
cerca(a, 1.033, .0005), cerca(b, 1.183, .0005), cerca(a / b, .87, .005), cerca(98 / sqrt(50), 14, .2)
cerca((160 * 50 + 720 * 20) / 880, 25.5, .1)

# Los números de las notas a mano.
assert 25_000_000 / 10_000 - 1 == 2499 and 182 - 9 == 173 and F(9, 9 + 1 + 16) == F(9, 26)
for v, r, d in ((.005 * sqrt(2499) * 50, 12.5, .01), (.05 * sqrt(3) * 50, 4.33, .005), (80 / sqrt(400), 4, 1e-9), (48 / sqrt(400), 2.4, 1e-9), (9 / 26, .346, .0005),
                (1 / 2 + 1 / 5 + 1 / 3, 1.033, .0005), (1 / 2 + 1 / 5 + 1 / 10 + 1 / 20 + 1 / 3, 1.183, .0005), (103.33 / 1.1833, 87, .5)):
    cerca(v, r, d)
assert [a * 30 + (10 - a) * 80 for a in (6, 9, 7)] == [500, 350, 450]

comprueba("mal-elegidos", err(.05, 5000, 20000), nef(.05, 5000, 20000), sqrt(.5))
comprueba("combinar", 9 / 26, 25 / 9)
comprueba("cuotas", .7 * 30 + .3 * 80, 100 * (.5 * .2) / (.5 * .2 + .5 * .6))
comprueba("referidos", (10 * 50 + 5 * 20) / 15, 50)
print("Capítulo 10: muestras sin sorteo, mezclas, cuotas y referidos, sin diferencias.")
