"""Capítulo 58: rotación, muestra maestra, trimestre móvil, cambios de situación, costura, costumbre, época y peso compartido."""
from itertools import combinations, product
from comun import *  # noqa: F403

# Rotación: el teorema con fracciones, para muchas mezclas y correlaciones.
f = lambda u, r: (1 - u * r**2) / (1 - u**2 * r**2)
for i, j in product(range(1, 20), range(0, 20)):
    u, r = F(i, 20), F(j, 20)
    nuevos, repet = 1 / u, (1 - r**2) / (1 - u) + r**2
    assert repet == (1 - u * r**2) / (1 - u) and 1 / (1 / nuevos + 1 / repet) == f(u, r)
for a, b, c in ((3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25)):  # raíces exactas
    r, k = F(b, c), F(a, c)
    mejor = 1 / (1 + k)
    assert k * k == 1 - r * r and mejor == (1 - k) / r**2 and r**2 * mejor**2 - 2 * mejor + 1 == 0 and f(mejor, r) == (1 + k) / 2
    assert all(f(F(i, 200), r) >= f(mejor, r) for i in range(201))
assert f(F(0), F(4, 5)) == f(F(1), F(4, 5)) == 1
u, r = F(1, 2), F(4, 5)
assert F(100, 500) == F(1, 5) and F(100) * F(36, 100) / 500 == F(72, 1000) and F(64, 100) * 100 / 1000 == F(64, 1000) and 1 / (1 + F(3, 5)) == F(5, 8) and f(F(5, 8), r) == F(4, 5)
w = (1 / F(1, 5), 1 / F(136, 1000))
cerca(sum(w), 12.35, .005), cerca(1 / sum(w), .081, .0005), cerca(f(u, r), .81, .001), cerca(w[0] / sum(w), .405, .0005), cerca(w[1], 7.35, .005)
rep = 40 + F(4, 5) * F(1, 2)
assert rep == F(404, 10)
cerca((w[0] * 41 + w[1] * rep) / sum(w), 40.6, .05), cerca(sqrt(1 / sum(w)), .28, .005), cerca(sqrt(.1), .32, .005), cerca(sqrt(.81), .9, .0001)
cerca(1 - f(F(5, 9), F(3, 5)), .1, .0001)
# La estimación con los repetidos, sumando sobre pares de respuestas de una población grande.
S2, n, m, rr = 1.0, 40, 20, .8
cov = lambda i, j, a, b: (S2 if a == b else rr * S2) if i == j else 0
pesos = [(i, 1, 1 / m) for i in range(m)] + [(i, 0, rr / n) for i in range(n)] + [(i, 0, -rr / m) for i in range(m)]
cerca(sum(x * y * cov(i, j, a, b) for i, a, x in pesos for j, b, y in pesos), S2 / n * (1 - .5 * rr**2) / .5, 1e-9)

# Muestra maestra y trimestre móvil.
assert F(300, 6000) * F(60, 300) * F(10, 100) == F(60, 6000) * F(10, 100) == F(1, 1000)
assert (6 * 60 * 400, 300 * 400, 10 * 60 * 400) == (144000, 120000, 240000) and 120 - 90 == 30
T = lambda *x: sum(F(str(v)) for v in x) / 3
assert T(7.5, 6, 6) == F(65, 10) and T(6, 6, 6.6) == F(62, 10) and T(6, 6, 6.6) - T(7.5, 6, 6) == F(-3, 10) == (F(66, 10) - F(75, 10)) / 3
cerca(sqrt(2) * .6 / 3, .28, .005), cerca(sqrt(2) * .6 / sqrt(3), .49, .005)
assert 4800 / 3 == 1600

# Cambios de situación: los cuatro resultados posibles de dos errores.
for i, j in product(range(0, 10), range(0, 11)):
    e, c = F(i, 20), F(j, 10)
    q = 2 * e * (1 - e)
    visto = sum((e if a else 1 - e) * (e if b else 1 - e) * (c if t else 1 - c) for a, b, t in product((0, 1), repeat=3) if (a + b + t) % 2)
    assert visto == c * (1 - q) + (1 - c) * q and (q == F(1, 2) or (visto - q) / (1 - 2 * q) == c)
q, v = F(95, 1000), F(8, 100) * F(905, 1000) + F(92, 100) * F(95, 1000)
assert 2 * F(1, 20) * F(19, 20) == q and v == F(1598, 10000) and (v - q) / (1 - 2 * q) == F(8, 100)
cerca(F(92, 100) * q / v, .55, .005), cerca(.08 * .905, .072, .0005), cerca(.92 * .095, .087, .0005)

# Costura, costumbre y época.
ca = (10, 8, 12, 9, 11, 150, 9, 11, 10, 8, 12)
assert sum(ca) == 250 and 150 / F(sum(ca) - 150, 10) == 15
d = lambda x: F(str(x))
assert d(5.5) - d(7.0) == (d(5.5) - d(6.4)) + (d(6.4) - d(7.0)) == d(-0.9) + d(-0.6) == d(-1.5)
cerca(.05 * 310, 16, .51)
an = lambda a, x, b, y: F(a * x + b * y, 12)
assert an(4, 480, 8, 330) == 380
cerca(480 / 380 - 1, .26, .005), cerca(1 - 330 / 380, .13, .005)

# Peso compartido: el promedio sobre todos los sorteos cuenta cada hogar de hoy una vez.
antes = {"A": (0, 1), "B": (2,), "C": (3, 4, 5), "D": (6,)}          # hogares del inicio
hoy = {"H1": (0, 2), "H2": (1,), "H3": (3, 4, 6), "H4": (5,)}       # las mismas personas, reagrupadas
for k in (1, 2, 3):
    tot = {h: F(0) for h in hoy}
    ms = list(combinations(antes, k))
    for ma in ms:
        dentro = {p for h in ma for p in antes[h]}
        for h, gente in hoy.items():
            tot[h] += F(sum(F(4, k) for p in gente if p in dentro), 1) / len(gente) / len(ms)
    assert all(t == 1 for t in tot.values())
comparte = lambda w, m: F(sum(w), m)
assert comparte((300, 300, 0), 3) == 200 and comparte((500, 0), 2) == 250

comprueba("rotacion-muestra", f(F(1, 2), F(9, 10)), 100 / (1 + F(4, 5)), 210 + F(7, 10) * 10)
comprueba("muestra-maestra", 1 / (F(200, 4000) * F(50, 200) * F(8, 80)), 15 * F(1, 2) * 12)
comprueba("trimestre-movil", (8 - 5) / F(3), d(5.5) + 3 * (d(6.4) - 6))
comprueba("cambios-situacion", 100 * (F(4, 100) * F(9, 10) + F(96, 100) * F(1, 10)), 100 * (F(26, 100) - F(1, 5)) / (1 - F(2, 5)))
comprueba("efecto-costura", 56 / F(96 - 56, 10))
comprueba("costumbre-panel", 50 - 43)
comprueba("campo-anual", an(5, 300, 7, 420))
comprueba("peso-compartido", comparte((240, 240, 0, 0), 4), comparte((150, 150), 2))
print("Capítulo 58: rotación, muestra maestra, trimestre móvil, cambios, costura, costumbre, época y peso compartido, sin diferencias.")
