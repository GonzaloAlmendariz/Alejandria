"""Capítulo 84: brechas, informalidad, sobornos, vivienda, salud, emigración, viajes, ventas y currículos."""
from math import sqrt
from comun import *  # noqa: F403

# Brechas: con momios m en un grupo y θm en el otro.
def grupos(t, m):
    return F(t * m) / (1 + t * m), F(m) / (1 + m)
def medidas(p1, p2):
    return p1 - p2, p1 / p2, (1 - p2) / (1 - p1), p1 / (1 - p1) / (p2 / (1 - p2))
assert grupos(9, F(1, 3)) == (F(3, 4), F(1, 4))
for t in (2, 4, 9, 16, 25):
    antes = None
    for j in range(1, 400):
        m = F(j, 40)
        p1, p2 = grupos(t, m)
        d, si, no, razon = medidas(p1, p2)
        assert razon == t and d == (1 - p2) - (1 - p1)
        assert si == 1 + F(t - 1) / (1 + t * m) and no == t - F(t - 1) / (1 + m)
        assert d == F(t - 1) / (1 / m + t * m + 1 + t)
        assert float(d) <= (sqrt(t) - 1) / (sqrt(t) + 1) + 1e-12
        if antes:
            assert si < antes[0] and no > antes[1]
        antes = si, no
for r in (2, 3, 4, 5):
    p1, p2 = grupos(r * r, F(1, r))
    assert p1 + p2 == 1 and p1 - p2 == F(r - 1, r + 1)
assert medidas(F(1, 2), F(1, 10)) == (F(2, 5), 5, F(9, 5), 9) and medidas(F(9, 10), F(1, 2)) == (F(2, 5), F(9, 5), 5, 9)
assert medidas(F(3, 4), F(1, 4)) == (F(1, 2), 3, 3, 9)
for (a, b), esp in (((.792, .205), (.587, 3.9, 3.8, 14.8)), ((.805, .236), (.569, 3.4, 3.9, 13.4))):
    for v, e in zip(medidas(a, b), esp):
        cerca(v, e, .051 if e > 1 else .0005)
cerca(medidas(.4, .05)[3], 12.7, .05), cerca(medidas(.6, .15)[3], 8.5, .05)
assert F(40, 5) == 8 and F(60, 15) == 4

# Las demás cuentas de los textos.
assert F(480 + 160, 1000) == F(64, 100) and F(160, 640) == F(1, 4)
cerca(160 / 520, .31, .005), cerca(56.5 + 14.7, 71, .5)
assert F(80, 800) == F(1, 10) and F(72, 400) == F(18, 100) and F(72, 1000) == F(72, 1000)
cerca(2.3 + 8.9, 11.2, 1e-9), cerca(2.8 + 7.2, 10, 1e-9), cerca(.3 + 15.3, 15.6, 1e-9)
assert F(50 + 150 - 10, 1000) == F(19, 100) and F(50 + 200, 1000) == F(1, 4)
cerca(330 / 1400, .24, .005), cerca(100 / 1800, .06, .005)
assert F(330, 3000) == F(11, 100) and F(100, 200) == F(1, 2)
fueron = lambda x, h, r: F(x) / ((1 - F(h, 100)) * (1 - F(r, 100)))
assert fueron(1200, 20, 25) == 2000
cerca(fueron(1200, 30, 25), 2290, 5), cerca(1 - .145 - .362, .5, .01)
assert F(1100 * 180, 150 * 500) == F(264, 100) and 200000 * F(264, 100) == 528000 and F(1100, 400) == F(275, 100)
cerca(108 / 377, .29, .005)
assert F(32, 80) == F(4, 10) and F(5, 2) * 5 == F(25, 2) and F(5, 2) * F(14, 10) == F(35, 10)
assert (F(25, 2) + F(35, 10)) / 2 == 8 == (12 + 4) / 2 and (5 + F(14, 10)) / 2 == F(32, 10)
cerca(12.5 / 3.5, 3.6, .05)
assert F(3, 8) == F(375, 1000) and F(36, 80) == F(45, 100)
# Pares: el error estándar con los 400 avisos, uno por uno.
d = [1] * 42 + [-1] * 18 + [0] * 340
m = F(sum(d), 400)
ee = sqrt(sum((x - m) ** 2 for x in d)) / 400
cerca(ee, sqrt(60 - 24 ** 2 / 400) / 400, 1e-12), cerca(ee, .019, .0005)
cerca(float(m) - 1.96 * ee, .023, .0006), cerca(float(m) + 1.96 * ee, .097, .0006)
assert 30 + 42 + 18 + 310 == 400 and 4820 == 4 * 1205
cerca(15.9 / 8.8, 1.8, .01)

comprueba("brecha-grupos", 62 - 27, F(20, 5), F(4), 100 * F(3, 5))
comprueba("empleo-informal", 100 * F(500, 800), 100 * F(220, 1100))
comprueba("soborno", 100 * F(72, 900), 100 * F(90, 600))
comprueba("deficit-vivienda", 80 + 60 - 25, 100 * F(150, 1500))
comprueba("gasto-salud", 100 * F(300, 2600 - 1400), 100 * F(12, 36))
comprueba("emigracion-hogar", fueron(900, 10, 0), fueron(540, 10, 40))
comprueba("viajes-dia", 3, F(960, 400))
comprueba("consumo-ventas", 100 * F(27, 60), 5 / F(4, 10))
comprueba("postulaciones-ficticias", 100 * F(25, 500), F(60, 30))
print("Capítulo 84: brechas, informalidad, sobornos, vivienda, salud, emigración, viajes, ventas y currículos, sin diferencias.")
