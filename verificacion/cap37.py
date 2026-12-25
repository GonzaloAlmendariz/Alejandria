"""Capítulo 37: cobertura, retorno social, pruebas rápidas, ensayo emulado, acumulación y doble resta sintética."""
import random
from fractions import Fraction as F
from math import sqrt

from comun import cerca, comprueba

random.seed(37)

# Cobertura.
for at, po, sub, fil in ((200, 180, .55, .10), (300, 240, .40, .20), (520, 338, .155, .35)):
    cerca((400 - po) / 400, sub), cerca((at - po) / at, fil)

# Retorno social.
retorno = lambda V, p, o, I: V * (1 - p) * (1 - o) / I
cerca(retorno(200000, 0, 0, 60000), 3.33, .004), cerca(retorno(200000, .4, .25, 60000), 1.5), cerca(retorno(200000, .7, .25, 60000), .75), cerca(retorno(200000, .2, .25, 60000), 2)

# Pruebas rápidas.
n = lambda p, d: 16 * p * (1 - p) / d ** 2
ee = sqrt(.24 * .76 / 2000 + .3 * .7 / 2000)
cerca(n(.27, .06), 876, .1), cerca(ee, .014, .0001), cerca(6 - 196 * ee, 3.3, .05), cerca(6 + 196 * ee, 8.7, .05), cerca(2 * (1.96 + .8416) ** 2, 16, .4)

# Ensayo emulado: mil alumnos, uno por uno, sin ningún efecto de la tutoría.
A = [(g, "antes" if i < 100 else "despues" if i < 140 else "no") for g in (1, 0) for i in range(500)]
tasa = lambda L: F(sum(d != "no" for _, d in L), len(L))
llego = [a for a in A if a[0] and a[1] != "antes"]
assert (len(llego), tasa(llego)) == (400, F(1, 10)) and tasa([a for a in A if a not in llego]) == F(2, 5)
assert tasa([a for a in A if a[0]]) == tasa([a for a in A if not a[0]]) == F(28, 100)

# Acumulación.
hay, sin = (130, 120, 110, 160, 45, 65, 70), (130, 120, 110, 100, 90, 80, 70)
assert [a - b for a, b in zip(hay, sin)] == [0, 0, 0, 60, -45, -15, 0]


# Doble resta sintética: el sesgo es el producto, con cualquier modelo y cualquier peso.
def pesos(k):
    p = [F(random.randint(1, 9)) for _ in range(k)]
    return [x / sum(p) for x in p]
def sdid(Y, w, v):
    D = [y[-1] - sum(a * b for a, b in zip(v, y)) for y in Y]
    return D[0] - sum(a * b for a, b in zip(w, D[1:]))
def modelo(alfa, delta, lam, mu, tau):
    Y = [[a + d + l * m for d, l in zip(delta, lam)] for a, m in zip(alfa, mu)]
    Y[0][-1] += tau
    return Y
for _ in range(80):
    J, T, z = random.randint(1, 5), random.randint(1, 6), lambda k: [F(random.randint(-9, 9)) for _ in range(k)]
    lam, mu, tau, w, v = z(T + 1), z(J + 1), F(random.randint(-9, 9)), pesos(J), pesos(T)
    assert sdid(modelo(z(J + 1), z(T + 1), lam, mu, tau), w, v) - tau == (lam[-1] - sum(a * b for a, b in zip(v, lam))) * (mu[0] - sum(a * b for a, b in zip(w, mu[1:])))
Y, m, c = modelo((10, 20, 6), (0, 1, 2), (0, 4, 3), (4, 1, 5), 5), [F(1, 2)] * 2, [F(1, 4), F(3, 4)]
assert Y == [[10, 27, 29], [20, 25, 25], [6, 27, 23]] and (sdid(Y, m, m), sdid(Y, c, m), sdid(Y, m, c)) == (6, 5, 5)
assert F(1, 4) * 5 + F(3, 4) * 21 == 17

comprueba("cobertura", (500 - 350) / 500, (800 - 600) / 800)
comprueba("evaluacion-publica")
comprueba("sroi", retorno(100000, .5, .2, 20000), 10000 * (1 + .5 + .25))
comprueba("cosecha-alcances", 40 * 9 / 12)
comprueba("prueba-rapida", n(.2, .04))
comprueba("ensayo-emulado", (40 + 20) / 200)
comprueba("acumulacion", 84 - 60)
comprueba("did-sintetico", float(sdid([[36, 44, 55], [28, 32, 38]], [F(1)], [F(1, 4), F(3, 4)])), 2 * .5, (5 - 2) / (6 - 2))
print("Capítulo 37: cobertura, retorno social, ensayo emulado y doble resta sintética, sin diferencias.")
