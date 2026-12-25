"""Capítulo 49: lo que se sabe por tema y el efecto que se puede esperar."""
import math
import random
from fractions import Fraction as F

from comun import cerca, comprueba

random.seed(49)
Phi = lambda x: .5 * math.erfc(-x / math.sqrt(2))

# Aprendizaje: años de escuela por alumno y por monto.
assert F(2, 10) / F(8, 10) == F(1, 4) and F(1, 4) / 10 * 100 == F(5, 2)
cerca(.4 / .8 / 150 * 100, .33, .005), cerca(2.5 / (.5 / 1.5), 7.5), cerca(.02 / .8 / .5 * 100, 5), cerca(.11 / .8, .1375)
assert .02 / .8 * 36 < 2

# Transferencias, infancia, empleo.
assert 150 / 200 == .75 and 40 / 80 == .5
cerca(.11 * 16 * .07, .12, .005), cerca(1 / .9, 1.11, .005)
cerca(3000 / .02, 150000), cerca(500 / .029, 17000, 300), cerca(1700 / .028, 60000, 800)


def cursos(n, sin, con, costo):
    """Empleo logrado y costo de cada uno, contando personas."""
    gana = round(n * con) - round(n * sin)
    return gana, n * costo / gana


assert cursos(100, .57, .60, 1800) == (3, 60000)

# Crédito: la oferta mueve a unos pocos. Se rehace contando hogares.
for _ in range(200):
    n, siempre, mueve, g = 1000, random.randint(0, 200), random.randint(50, 600), random.randint(1, 100)
    dif = F(mueve * g, n)
    assert dif / (F(siempre + mueve, n) - F(siempre, n)) == g
cerca(8 / (.25 - .15), 80), cerca(1 / .1 ** 2, 100), cerca(500 / .25 ** 2, 8000)
# El error estándar de una diferencia crece así: con poca gente que acepta, la muestra crece con el cuadrado.
for d in (.1, .2, .25, .5):
    ee = lambda n, ef: math.sqrt(4 / n) / ef
    cerca(ee(500 / d ** 2, d), ee(500, 1), 1e-12)

# Prevención y violencia.
costo = lambda fijo, n, c, a: (fijo + c * n - a * n) / n
cerca(costo(3000, 750, 1, 0), 5), cerca(costo(3000, 180, 1, 1), 16.67, .005), cerca(4.26 / 1.48, 2.9, .03)
assert 300 * 2 == 600 and 180 * 1 == 180
cerca(1 - 12 / 16, .25), cerca(1 - .48, .52), cerca(1 - .16, .84), cerca(1.39 - 1, .39)

# Campo: ganancia antes y después, sin usar la fórmula.
gana = lambda V, K, r, d: ((V * (1 + r) - K - d) - (V - K)) / (V - K)
cerca(gana(10000, 6000, .13, 500), .2, 1e-9), cerca(1.2 * .9 - 1, .08, 1e-9)

# Dos estudios: la diferencia y el promedio ponderado.
cerca(7 / math.sqrt(13), 1.94, .005), cerca(math.sqrt(13), 3.61, .005)
cerca((8 / 9 + 1 / 4) / (1 / 9 + 1 / 4), 3.2, .05)
# Dos regiones con p de 0.03 y 0.12: los errores que implican y su diferencia.
z = lambda p: next(i / 1000 for i in range(5000) if 2 * (1 - Phi(i / 1000)) < p)
e1, e2 = 5 / z(.03), 4 / z(.12)
assert abs(5 - 4) / math.hypot(e1, e2) < .4 and 4 + 1.96 * e2 > 5

# Efecto esperable: se promedia el poder sobre los efectos posibles y se compara con la fórmula.
def exito(mu, tau, ee, corte=1.96):
    return Phi((mu - corte * ee) / math.hypot(tau, ee))


def promedio(mu, tau, ee, corte=1.96, k=4000):
    """El poder con cada efecto verdadero, pesado por su probabilidad."""
    paso, total = 16 / k, 0
    for i in range(k):
        u = -8 + (i + .5) * paso
        total += math.exp(-u * u / 2) / math.sqrt(2 * math.pi) * paso * Phi((mu + tau * u) / ee - corte)
    return total


for _ in range(60):
    mu, tau, ee = random.uniform(-2, 6), random.uniform(.1, 4), random.uniform(.2, 4)
    cerca(exito(mu, tau, ee), promedio(mu, tau, ee), 1e-5)
    cerca(exito(mu, tau, 1e-9), Phi(mu / tau), 1e-6)
cerca(exito(2, 2, 1.25), .42, .005), cerca(Phi(2.8 - 1.96), .80, .005), cerca(Phi(1), .84, .005), cerca(Phi(-.5), .31, .005)
cerca(math.hypot(2, 1.25), 2.36, .005), cerca(1.96 * 1.25, 2.45), cerca((2 - 2.45) / math.hypot(2, 1.25), -.19, .005)
assert exito(2, 2, 1.25) < .5
cerca(Phi(-.6), .27, .005), cerca(Phi(-.75), .23, .005), cerca(Phi(-1), .16, .005), cerca(Phi(.5), .69, .005), cerca(Phi(2), .98, .005)

comprueba("funciona-aprendizaje", .16 / .8 / 40 * 100)
comprueba("funciona-transferencias", 90 / (240 / 2))
comprueba("funciona-infancia", .6 * 20 * .01)
comprueba("funciona-empleo", 1800 / (.60 - .57), 100 * 2000 / (5 - 3))
comprueba("funciona-credito", 12 / (.30 - .10), 500 / .25 ** 2)
comprueba("funciona-prevencion", costo(6000, 800, 4, 0), costo(6000, 300, 4, 2))
comprueba("funciona-violencia", 100 * (1 - 12 / 16))
comprueba("funciona-campo", 100 * gana(8000, 5000, .10, 200), 100 * (1.2 * .9 - 1))
comprueba("funciona-informar", (10 - 2) / math.hypot(4, 3))
comprueba("efecto-esperable", round(exito(5, 3, 4, 2), 2), math.hypot(6, 8), round(Phi(1 / 2), 2))
print("Capítulo 49: lo que se sabe por tema y el efecto que se puede esperar, sin diferencias.")
