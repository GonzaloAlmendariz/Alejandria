"""Capítulo 8: falta de respuesta, calibración, multiplicidad, recorte y segunda visita."""
import random

from comun import *  # noqa: F403

random.seed(8)
cov = lambda a, b: media([x * y for x, y in zip(a, b)]) - media(a) * media(b)
peso = lambda y, w: sum(a * b for a, b in zip(y, w)) / sum(w)

# No respuesta.
fi, y = [F(9, 10), F(7, 10), F(5, 10), F(3, 10)], [F(v) for v in (2, 4, 6, 8)]
assert cov(fi, y) == F(-1, 2) and media(fi) == F(3, 5)
cerca(peso(y, fi), 4.17, .005), cerca(cov(fi, y) / media(fi), -.83, .005)
for _ in range(60):
    H = random.randint(2, 4)
    P = [[(F(random.randint(1, 9), 10), F(random.randint(0, 20))) for _ in range(random.randint(2, 6))] for _ in range(H)]
    f, v = [a for c in P for a, _ in c], [b for c in P for _, b in c]
    assert peso(v, f) - media(v) == cov(f, v) / media(f)
    N = len(v)
    aj = sum(F(len(c), N) * peso([b for _, b in c], [a for a, _ in c]) for c in P)
    assert aj - media(v) == sum(F(len(c), N) * cov([a for a, _ in c], [b for _, b in c]) / media([a for a, _ in c]) for c in P)
    k = random.randint(1, N - 1)
    assert media(v[:k]) - media(v) == (1 - F(k, N)) * (media(v[:k]) - media(v[k:]))
assert F(6, 10) * 50 + F(4, 10) * 30 == 42 and peso([F(50), F(30)], [F(48), F(16)]) == 45 and F(48, 64) == F(3, 4)
cerca(.24 + .048 - .64 * .42, .0192), cerca(.0192 / .64, .03)
assert F(1, 2) * 15 / F(3, 2) == 5 and F(15 + 0, 2) == F(15, 2)

# Calibración lineal: el más cercano y único.
celdas = [(1, 0, 0, 30), (1, 0, 1, 10), (1, 1, 0, 40), (1, 1, 1, 20)]
w = [9, 15, 6, 12]
tot = lambda w: [sum(n * v * x[k] for v, (*x, n) in zip(w, celdas)) for k in range(3)]
assert tot(w) == [900, 480, 390] and tot([9] * 4) == [900, 540, 270]
D = lambda v: sum(n * F((a - 9) ** 2) / 9 for a, (*_, n) in zip(v, celdas))
for t in range(-20, 21):
    v = [F(9) + F(t, 30), 15 - F(t, 10), 6 - F(t, 40), 12 + F(t, 20)]
    assert tot(v) == tot(w) and D(v) >= D(w) and (D(v) > D(w) or t == 0)
assert F(900 ** 2, sum(n * a * a for a, (*_, n) in zip(w, celdas))) == 90
y1 = [50, 30, 60, 40]
cerca(sum(n * a * b for a, b, (*_, n) in zip(w, y1, celdas)) / 900, (480 * 10 + 900 * 50 - 390 * 20) / 900)


def rake(w, f, g, p, vueltas=300):
    w = list(w)
    for _ in range(vueltas):
        m, h = f / (w[0] + w[1]), (p - f) / (w[2] + w[3])
        w = [w[0] * m, w[1] * m, w[2] * h, w[3] * h]
        x, z = g / (w[0] + w[2]), (p - g) / (w[1] + w[3])
        w = [w[0] * x, w[1] * z, w[2] * x, w[3] * z]
    return w


# Mujeres y hombres por edad: mayores a la izquierda.
r = rake([360, 180, 270, 90], 480, 510, 900)
for a, n, b in zip(r, (40, 20, 30, 10), (6.25, 11.51, 8.67, 15.98)):
    cerca(a / n, b, .005)
for a, b in zip(rake([400, 200, 300, 100], 500, 600, 1000), (275.8, 224.2, 324.2, 175.8)):
    cerca(a, b, .05)

# Un alumno en varias aulas.
for _ in range(40):
    A, N = random.randint(2, 5), random.randint(3, 7)
    L = [random.sample(range(A), random.randint(1, A)) for _ in range(N)]
    v = [F(random.randint(0, 9)) for _ in range(N)]
    z = [sum(v[i] / len(L[i]) for i in range(N) if g in L[i]) for g in range(A)]
    c = random.randint(1, A)
    assert media([F(A, c) * sum(z[g] for g in s) for s in muestras(A, c)]) == sum(v) == sum(z)
    l = [F(len(x)) for x in L]
    assert peso(v, l) == media(v) + cov(l, v) / media(l)
assert peso([F(70), F(40)], [F(600 * 6), F(400 * 3)]) == F(125, 2) and peso([F(70), F(40)], [F(600), F(400)]) == 58
assert F(6, 2) + 2 == 5 and F(6, 2) + 4 == 7

# Recorte.
ecm = lambda p, d: 100 * (F(1 - p) ** 2 / 90 + F(p) ** 2 / 10) + ((p - F(1, 2)) * d) ** 2
for p, e, t in ((F(1, 2), 1.67, 1.67), (F(2, 5), 1.41, 1.5), (F(1, 5), 1.05, 1.83)):
    cerca(sqrt(ecm(p, 0)), e, .006), cerca(sqrt(ecm(p, 5)), t, .006)
assert ecm(F(2, 5), 20) == 6
cerca(ecm(F(1, 2), 5), 2.78, .005), cerca(500 / 90, 5.56, .005)

# Segunda visita: insesgado y con esa varianza, enumerando n=4 de N=5.
Y5, resp = [F(v) for v in (3, 8, 1, 6, 10)], [1, 1, 0, 0, 0]
est = []
for s in muestras(5, 4):
    a, b = [i for i in s if resp[i]], [i for i in s if not resp[i]]
    est.append((F(1), [(sum(Y5[i] for i in a) + len(b) * Y5[j]) / 4 for j in b]))
assert media([media(e) for _, e in est]) == media(Y5)
cerca(196 * sqrt(.24 / 600), 3.9, .03)

comprueba("no-responde", 6, 40)
comprueba("calibracion", 25, 400 * 5 / 6 + 300 * 5 / 4)
comprueba("varias-aulas", 4, 15)
comprueba("recorte", ecm(F(2, 5), 5), 4 + 2 ** 2)
comprueba("segunda-visita", 27)

# Lo que dicen las notas a mano y los bocetos
fi, gasto = [F(9, 10), F(7, 10), F(1, 2), F(3, 10)], [F(v) for v in (2, 4, 6, 8)]
assert sum((a - F(3, 5)) * (b - 5) for a, b in zip(fi, gasto)) / 4 == F(-1, 2)
assert F(48, 64) * 50 + F(16, 64) * 30 == 45 and F(6, 10) * F(8, 10) * F(1, 2) + F(4, 10) * F(4, 10) * F(3, 10) - F(64, 100) * F(42, 100) == F(192, 10000)
assert F(8, 10) * 50 + F(2, 10) * 100 == 60
assert 9 * (1 - F(1, 3)) == 6 and 9 * (1 - F(1, 3) + F(2, 3)) == 12 and 1 - F(6, 10) - F(7, 10) == F(-3, 10)
g, m, j = 0, -3, 6
assert (100 * g + 60 * m + 30 * j, 60 * g + 60 * m + 20 * j, 30 * g + 20 * m + 30 * j) == (0, 480 - 540, 390 - 270)
assert F(6, 2) + 2 == 5 and (3600 // 6, 1200 // 3) == (600, 400)
v40 = 100 * (F(36, 100) / 90 + F(16, 100) / 10)
v50 = 100 * (F(25, 100) / 90 + F(25, 100) / 10)
assert (v40, round(float(v50), 2), round(float(v50 - v40), 2)) == (2, 2.78, 0.78)
assert v40 + F(1, 4) == F(9, 4) and v40 + 4 == 6 and F(4) / F(1, 4) == 16
print("Capítulo 8: respuesta, calibración, multiplicidad y recorte, sin diferencias.")
