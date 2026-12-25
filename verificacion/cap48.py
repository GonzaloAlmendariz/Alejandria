"""Capítulo 48: gráfico de control, focalización, metas y verificación de registros."""
import math
import random
from fractions import Fraction as F

from comun import cerca, comprueba

random.seed(48)
Phi = lambda x: .5 * math.erfc(-x / math.sqrt(2))

# El cambio medio entre dos meses, integrando la probabilidad de que el cambio pase de cada tamaño.
h = .001
cambio = sum(2 * (1 - Phi((i + .5) * h / math.sqrt(2))) * h for i in range(int(12 / h)))
cerca(cambio, 2 / math.sqrt(math.pi), 1e-6), cerca(cambio, 1.128, .0005), cerca(3 / cambio, 2.66, .002)
fuera = 2 * (1 - Phi(3))
cerca(fuera, .0027, .00001), cerca(1 / fuera, 370, .5), cerca(1 - .9973 ** 24, .06, .005), cerca(1 - .9545 ** 24, .67, .005)
assert F(sum(bin(i).count("1") in (0, 8) for i in range(256)), 256) == F(1, 128)
x = [62, 66, 61, 65, 63, 67, 64, 60, 65, 63, 66, 62]
R = [abs(a - b) for a, b in zip(x, x[1:])]
assert R == [4, 5, 4, 2, 4, 3, 4, 5, 2, 3, 4] and sum(v >= 65 for v in x) == 5 and (min(x), max(x)) == (60, 67)
m, r = sum(x) / 12, sum(R) / 11
cerca(m, 63.7, .05), cerca(r, 3.64, .005), cerca(m - 2.66 * r, 54, .05), cerca(m + 2.66 * r, 73.3, .05), cerca(r / 1.128, 3.2, .05), cerca(2.66 * r, 9.7, .05)


# Focalizar: se cuentan hogares y soles uno por uno.
def padron(pobres, cupos, atendidos_pobres, N, B, a):
    """Devuelve filtración, subcobertura, parte del gasto que llega a pobres y soles por hogar pobre."""
    monto = (1 - a) * B / cupos
    return F(cupos - atendidos_pobres, cupos), F(pobres - atendidos_pobres, pobres), monto * atendidos_pobres / B, monto * atendidos_pobres / pobres, monto
for _ in range(300):
    N = 1000
    pobres = random.randint(50, 900)
    cupos = random.randint(50, N)
    ap = random.randint(max(0, cupos - (N - pobres)), min(cupos, pobres))
    a, B = F(random.randint(0, 30), 100), F(random.randint(1, 99) * 1000)
    L, S, llega, pobre, monto = padron(pobres, cupos, ap, N, B, a)
    p, k, Se = F(pobres, N), F(cupos, N), F(ap, pobres)
    assert L == 1 - Se * p / k and S == 1 - Se and llega == (1 - a) * (1 - L) and pobre == Se * (1 - a) * B / (k * N)
    todos = padron(pobres, N, pobres, N, B, a)
    assert todos[2] == (1 - a) * p and (llega / todos[2] == (1 - L) / p)
    if cupos == pobres:
        assert L == S
for n in range(1, 100):
    for ap in range(n + 1):
        L, S, *_ = padron(n, n, ap, 1000, F(1), F(0))
        assert L == S
L, S, llega, pobre, monto = padron(30000, 30000, 21000, 100000, F(36000000), F(5, 100))
assert (L, S, llega, pobre, monto) == (F(3, 10), F(3, 10), F(665, 1000), 798, 1140) and 30000 - 21000 == 9000
cerca(float(padron(30000, 100000, 30000, 100000, F(36000000), F(1, 100))[4]), 356, .5), cerca(.99 * .3, .297), cerca(.7 / .3, 2.3, .05)
cerca(1 - .9 * .3 / .5, .46), cerca(1 / .85, 1.18, .005)

# Metas, tablero, registros, formularios.
assert 52 + 3 * 3 == 61 and 52 + 3 == 55 and 61 - 55 == 6
cerca(100 * math.sqrt(.61 * .39 / 400), 2.4, .05)
assert F(60, 100 - 20) == F(3, 4)
inf, con = (120, 200, 80), (108, 150, 84)
assert (sum(inf), sum(con)) == (400, 342) and [float(F(c, i)) for c, i in zip(con, inf)] == [.9, .75, 1.05]
cerca(sum(F(c, i) for c, i in zip(con, inf)) / 3, .9), cerca(5000 * 342 / 400, 4275)
assert (900 + 2000) / 5000 == .58 and (90 + 50) / 2 == 70
assert 3000 * 30 / 60 == 1500 and 3000 * 7.5 / 60 == 375 and 1500 - 375 == 1125
assert 600 / 800 == .75
cerca(75 / 76, .99, .005), cerca(17 / 68, .25)

comprueba("grafico-control", 50 + 2.66 * 4, 40 * 12 * .0027, .2 + 3 * math.sqrt(.2 * .8 / 100))
comprueba("focalizar-o-todos", 1 - .8 * .25 / .4, .6 / .4, .8 * .7)
comprueba("fijar-meta", 40 + (2 + 3) * 4, Phi(0))
comprueba("trampas-meta", 72 / (100 - 10))
comprueba("verificar-registros", 180 / 240, 3000 * 1200 / 1500)
comprueba("tablero", (200 * .8 + 800 * .6) / 1000)
comprueba("que-seguir", 15 * .5 * 6000 / 60)
comprueba("reunion-decidir", 240 / (1200 * 3 / 12))
print("Capítulo 48: gráfico de control, focalización, metas y registros, sin diferencias.")
