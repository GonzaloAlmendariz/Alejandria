"""Capítulo 71: pocos tratados, dos niveles de sorteo, testigos, quiebres, exposición, composición y duración."""
import math
import random
from fractions import Fraction as F

from comun import cerca, comprueba

random.seed(71)

# Pocos tratados. El ejemplo, y las falsas alarmas de la fórmula usual con un tratado y cien de comparación.
sin = [-4, -3, -2, -2, -1, -1, 0, 0, 1, 1, 1, 1, 2, 2, 3, 3, 4, 4, 10]
m = sum(sin) / 19
sd = math.sqrt(sum((v - m) ** 2 for v in sin) / 18)
assert len(sin) == 19 and m == 1
cerca(sd, 3.14, .006), cerca(sd / math.sqrt(19), .72, .005), cerca(sd * math.sqrt(1 + 1 / 19), 3.23, .005)
cerca(8 / (sd / math.sqrt(19)), 11.1, .05), cerca(8 / (sd * math.sqrt(20 / 19)), 2.5, .05)
assert F(1 + sum(v >= 9 for v in sin), 20) == F(1, 10)
for n in (15, 19, 100):
    cerca(math.sqrt((1 + 1 / n) / (1 / n)), math.sqrt(n + 1), 1e-9)
cerca(math.sqrt(20), 4.47, .005)
alarmas, R, bajo = 0, 6000, 0
for _ in range(R):
    t, c = random.gauss(0, 1), [random.gauss(0, 1) for _ in range(100)]
    mc = sum(c) / 100
    ee = math.sqrt(sum((v - mc) ** 2 for v in c)) / 100
    alarmas += abs(t - mc) > 1.96 * ee
    bajo += (1 + sum(v >= t for v in c[:19])) / 20 <= .05
cerca(alarmas / R, .84, .02), cerca(bajo / R, .05, .012)

# Dos niveles: persona por persona en mil jóvenes.
con, vec, pura = [1] * 230 + [0] * 270, [1] * 185 + [0] * 315, 400
assert sum(con) / 500 == .46 and sum(vec) / 500 == .37 and sum(con) + sum(vec) - pura == 15 and round((.46 - .37) * 500) == 45

# Testigo, quiebre y exposición.
assert 12 - 8 == 4 and F(8, 12) == F(2, 3)
semanas = lambda w: 10 + (.6 * (w - 1000) / 100 if w < 1000 else .1 * (w - 1000) / 100)
bono = lambda w: min(500, w / 2)
pend = lambda f, a, b: (f(b) - f(a)) / (b - a)
cerca((pend(semanas, 1000, 1200) - pend(semanas, 800, 1000)) / (pend(bono, 1000, 1200) - pend(bono, 800, 1000)), .01, 1e-9)
assert (bono(800), bono(1000), bono(1500)) == (400, 500, 500)
cerca(.5 * 10 + .3 * -20, -1), cerca(1 / (.25 + .09 + .04), 2.6, .05)

# Composición, alumno por alumno.
antes, despues = [10] * 50 + [14] * 50, [10] * 25 + [14] * 75
assert sum(antes) / 100 == 12 and sum(despues) / 100 == 13 and .5 * 10 + .5 * 14 == 12

# Lo que sobra: el ejemplo, y la pendiente de la regresión sobre los sobrantes.
D, Y = [.6, -.6, .2, -.2], [3, -1, 1, 1]
cerca(sum(d * y for d, y in zip(D, Y)), 2.4), cerca(sum(d * d for d in D), .8)

# Duración.
E = [1000]
for _ in range(3):
    E.append(E[-1] * .6)
assert [round(v) for v in E] == [1000, 600, 360, 216] and sum(E[:3]) < 2000 < sum(E)
cerca(sum(1000 * .6 ** t for t in range(200)), 2500, 1e-6)

# Cobertura: la recta que pasa por los dos grupos.
cerca((6 - 4) / (.9 - .5), 5), cerca(6 - .9 * 5, 1.5), cerca(4 - .5 * 5, 1.5)

comprueba("pocos-tratados", F(1 + 2, 1 + 24), next(n for n in range(1, 99) if F(1, n + 1) <= F(1, 20)), math.sqrt((1 + 1 / 15) * 15))
z = 100  # una zona de cien personas
comprueba("sorteo-dos-niveles", 64 - 60, (25 * 10 + 75 * 4) / z, (20 * 80 - 80 * 10) / 20)
comprueba("control-negativo", 15 - 9, .45 / .6)
comprueba("regresion-quiebre", (.9 - .3) / (40 - 0) * 100)
comprueba("exposicion-choque", .4 * 30 - .1 * 10, 1 / (.25 + .0625 + .0625))
comprueba("cambio-composicion", (60 * 11 + 40 * 14) / 100 - (60 * 10 + 40 * 14) / 100)
cerca((35 * 11 + 65 * 14) / 100, 12.95)
comprueba("aprendizaje-controles", (.5 * 4 + 0 + .5 * 2 + .5) / 1, 2 * 5)
comprueba("duracion-efecto", 20 * .7 * .7, sum(300 * .5 ** t for t in range(200)))
comprueba("programa-universal", (9 - 5) / (.8 - .3))
print("Capítulo 71: pocos tratados, derrames, testigos, quiebres, exposición, composición y duración, sin diferencias.")
