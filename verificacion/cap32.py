"""Capítulo 32: valor presente, costos, metaanálisis, diferencias entre estudios, escala y presentación."""
import random
from fractions import Fraction as F
from math import sqrt

from comun import Phi, cerca, comprueba

random.seed(32)
vp = lambda r, f, desde=1: sum(x / (1 + r) ** (i + desde) for i, x in enumerate(f))

# Valor presente.
cerca(100 * 1.08 ** 10, 216, .2), cerca(100 / 1.08 ** 10, 46.3, .05)
assert [round(250000 / 1.08 ** i) for i in range(1, 6)] == [231481, 214335, 198458, 183757, 170146]
assert [round(1.08 ** i, 3) for i in range(1, 6)] == [1.08, 1.166, 1.26, 1.36, 1.469]
assert round(vp(.08, [250000] * 5)) == 998178 and round(vp(.05, [250000] * 5)) == 1082369
for n in range(1, 30):
    r = F(random.randint(1, 20), 100)
    assert vp(r, [F(1)] * n) == (1 - (1 + r) ** -n) / r

# Costo-efectividad.
cerca(120 / 8, 15), cerca(300 / 10, 30), cerca((300 - 120) / 2, 90), cerca(8000 / 120, 67, .4), cerca(10000 / 300, 33, .4), cerca(110 / 6, 18.3, .04)
cerca(8 - 1.96 * 2, 4.1, .03), cerca(8 + 1.96 * 2, 11.9, .03), cerca(120 / 11.9, 10, .1), cerca(120 / 4.1, 29, .3), cerca(50 / 6, 8.3, .04)

# Costo-beneficio.
for r, b, v, q in ((.08, 1198, 198, 1.2), (.12, 1081, 81, 1.08), (.2, 897, -103, .9)):
    cerca(vp(r, [300] * 5), b, .5), cerca(vp(r, [300] * 5) - 1000, v, .5), cerca(vp(r, [300] * 5) / 1000, q, .005)
assert vp(.152, [300] * 5) > 1000 > vp(.153, [300] * 5)
cerca(vp(.08, [300] * 4), 994, .5), cerca(150 / (100 - 40), 2.5)


# Metaanálisis: ningún otro reparto de pesos tiene menos varianza, y la diferencia es la suma de cuadrados.
def junta(Y):
    w = [1 / F(e) ** 2 for _, e in Y]; W = sum(w); t = sum(a * y for a, (y, _) in zip(w, Y)) / W
    return t, W, sum(a * (y - t) ** 2 for a, (y, _) in zip(w, Y)), w
for _ in range(60):
    k = random.randint(2, 6); v = [F(random.randint(1, 30), 4) for _ in range(k)]; p = [F(random.randint(1, 9)) for _ in range(k)]; p = [x / sum(p) for x in p]
    W = sum(1 / x for x in v); m = [1 / (x * W) for x in v]
    assert sum(a * a * x for a, x in zip(p, v)) == 1 / W + sum(x * (a - b) ** 2 for a, b, x in zip(p, m, v))
    y, th = [F(random.randint(-9, 9)) for _ in range(k)], F(random.randint(-9, 9)); t = sum(a / x for a, x in zip(y, v)) / W
    assert sum((a - t) ** 2 / x for a, x in zip(y, v)) == sum((a - th) ** 2 / x for a, x in zip(y, v)) - W * (t - th) ** 2
t, W, Q, w = junta([(8, 2), (4, 1)])
assert (t, W, Q) == (F(24, 5), F(5, 4), F(16, 5)) and F(1, 4) * 4 + F(1, 4) == F(5, 4)
cerca(sqrt(1.25), 1.12, .003), cerca(4 * .09 + .09, .45), cerca(2 * (1 - Phi(sqrt(3.2))), .07, .005)
t, W, Q, w = junta([(12, 4), (5, 2), (3, 1), (9, 3)])
cerca(t, 4.2, .05), cerca(W, 1.424, .001), cerca(1 / sqrt(W), .84, .003), cerca(float(t) - 1.96 / sqrt(W), 2.6, .05), cerca(float(t) + 1.96 / sqrt(W), 5.9, .05), cerca(29 / 4, 7.25)
for a, parte in zip(w, (4, 18, 70, 8)):
    cerca(100 * a / W, parte, .5)
cerca(1 - Phi(1.96 - 5 / 3), .4, .02)

# Diferencias entre estudios.
t, W, Q, w = junta([(y, 1) for y in (0, 2, 4, 6, 8)])
tau2 = (Q - 4) / (W - sum(a * a for a in w) / W)
assert (t, Q, tau2) == (4, 40, 9) and (Q - 4) / Q == F(9, 10) and F(16 + 4 + 0 + 4 + 16, 4) == 10
cerca(sqrt((9 + 1) / 5), 1.41, .005)
for lado, a, b in ((-1, .1, -5.2), (1, 7.9, 13.2)):
    cerca(4 + lado * 2.776 * sqrt(2), a, .05), cerca(4 + lado * 2.776 * sqrt(11), b, .05)
t, W, Q, _ = junta([(F(40, 10), F(1, 10)), (F(44, 10), F(1, 10)), (F(48, 10), F(1, 10))])
cerca((Q - 2) / Q, .94, .004), cerca(sqrt(.16 - .01), .4, .02)

# Publicación.
sale, todos = [(2, F(1, 2)), (3, 1), (9, 4), (8, 4)], [(2, F(1, 2)), (3, 1), (9, 4), (8, 4), (1, 4), (-2, 4)]
cerca(sum(y for y, _ in sale) / 4, 5.5), cerca(sum(y for y, _ in todos) / 6, 3.5), cerca(junta(sale)[0], 2.35, .005), cerca(junta(todos)[0], 2.29, .005)

# Escala.
esp = lambda piloto, ee, mu, tau: mu + tau ** 2 / (tau ** 2 + ee ** 2) * (piloto - mu)
real = lambda previa: previa * .8 / (previa * .8 + (1 - previa) * .05)
cerca(esp(10, 2, 2, 2), 6), cerca(real(real(.1)), .97, .005)

# Presentación.
cerca(1 / (.45 - .36), 11.1, .02), cerca(.09 / .36, .25), cerca(6 / 40, .15)
for d, puesto in ((.1, 54), (.15, 56), (.5, 69)):
    cerca(100 * Phi(d), puesto, .5)
cerca(10 / .05, 200)

comprueba("valor-presente", vp(.1, [1000], 3), vp(.08, [100] * 4))
comprueba("costo-efectividad", 40 / 2, 100 / 25 * .1)
comprueba("costo-beneficio", vp(.1, [330, 363]) - 500)
comprueba("metaanalisis", junta([(10, 1), (4, 2)])[0], 1 / sqrt(4 / 9), 100 / 1.5)
comprueba("heterogeneidad", 100 * 18 / 24, 5 - 2 * sqrt(4 + 2.25))
comprueba("sesgo-publicacion", 1.96 * 3, 24 / 6)
comprueba("escala", esp(9, 3, 1, 1), 100 * real(.1))
comprueba("presentar-efecto", 1 / (.8 - .75), 100 * 6 / 40)
comprueba("revisar-evaluacion", 100 * (450 - 350) / 500)
print("Capítulo 32: valor presente, costos, metaanálisis, escala y presentación, sin diferencias.")
