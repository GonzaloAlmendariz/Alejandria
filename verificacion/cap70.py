"""Capítulo 70: esperas, capacidad, personal, citas y comparación entre centros."""
import math
import random
from fractions import Fraction as F
from math import comb

from comun import cerca, comprueba

random.seed(70)

# Ley de Little: las dos maneras de sumar, con días al azar que empiezan y terminan vacíos.
def dia(entra, sale, T):
    """Personas adentro en promedio, recorriendo los momentos en que algo cambia."""
    cortes = sorted({F(0), F(T), *entra, *sale})
    area = sum((b - a) * sum(e <= a < s for e, s in zip(entra, sale)) for a, b in zip(cortes, cortes[1:]))
    return area / T


for _ in range(200):
    n, T = random.randint(1, 25), 200
    entra = [F(random.randint(0, 150)) for _ in range(n)]
    sale = [e + random.randint(1, 200 - int(e)) for e in entra]
    assert dia(entra, sale, T) == F(n, T) * sum(s - e for e, s in zip(entra, sale)) / n
e, s = [F(v) for v in (0, 2, 6, 15)], [F(v) for v in (10, 14, 16, 20)]
assert dia(e, s, 20) == F(37, 20) and [b - a for a, b in zip(e, s)] == [10, 12, 10, 5] and F(37, 4) == F(925, 100) and F(4, 20) * F(37, 4) == F(37, 20)
assert 30 / (120 / 6) == 1.5 and 20 * F(9, 60) == 3 and len(range(0, 13)) == 13

# Colas: el estado del sistema se resuelve con las probabilidades de tener n personas, sin usar la fórmula.
def espera(por_hora, s):
    lam, mu, p, suma, media = por_hora / 60, 1 / s, 1., 0., 0.
    for n in range(4000):
        suma, media = suma + p, media + n * p
        p *= lam / mu
    return media / suma / lam - s


for h, dice in ((3, 10), (4.2, 23), (4.8, 40), (5.4, 90), (5.7, 190)):
    r = h * 10 / 60
    cerca(espera(h, 10), dice, .5), cerca(espera(h, 10), r / (1 - r) * 10, 1e-6)
cerca(5.4 / 4.8, 1.12, .006)
# Con llegadas y atenciones de otra forma, la aproximación con la variación: atenciones siempre iguales, la mitad de la espera.
w, total, N = 0., 0., 200000
for _ in range(N):
    w = max(0., w + 10 - random.expovariate(4.8 / 60))
    total += w
cerca(total / N, 20, 1.5)

# Cuello de botella: lo que sale de verdad, pasando pacientes de etapa en etapa.
def salen(etapas, horas=40):
    """Pacientes por hora que terminan si siempre hay gente en la puerta."""
    n = 30 * horas
    llegan = [0.] * n
    for personas, minutos in etapas:
        libre = [0.] * personas
        fin = []
        for a in llegan:
            i = libre.index(min(libre))
            libre[i] = max(libre[i], a) + minutos
            fin.append(libre[i])
        llegan = sorted(fin)
    return sum(f <= horas * 60 for f in llegan) / horas


base = [(1, 2), (1, 5), (3, 12), (1, 3)]
cerca(salen(base), 12, .4), cerca(salen([(1, 2), (1, 5), (4, 12), (1, 3)]), 12, .4), cerca(salen([(1, 2), (2, 5), (3, 12), (1, 3)]), 15, .5)
assert [p * 60 / t for p, t in base] == [30, 12, 15, 20]

# Recorrido, personal, citas.
cerca(1 / 21, .048, .0005), cerca(2.3 / (108.4 + 2.3), .021, .0005)
dias = 260 - 30 - 12 - 8
assert dias == 210 and dias * 8 == 1680 and 8000 * 15 / 60 == 2000 and 1200 * 30 / 60 == 600
cerca(2600 / (1680 * .8), 1.93, .005), cerca(1 / 1.93, .52, .005), cerca(.8 / .6, 1.333, .001), cerca(2600 / (1680 * .9), 1.7, .03)
mas = lambda n, a, c: sum(comb(n, k) * (1 - a) ** k * a ** (n - k) for k in range(c + 1, n + 1))
cerca(mas(22, .2, 20), .05, .005), cerca(mas(25, .2, 20), .42, .005), cerca(mas(40, .25, 30), .45, .05)

# Frontera: se prueban todas las mezclas de Norte y Sur y se busca la que más da con la proporción de Este.
mejor = max(min(((1 - u) * 8 + u * 5) / 4, ((1 - u) * 2 + u * 6) / 3) for u in (i / 20000 for i in range(20001)))
cerca(1 / mejor, .66, .005), cerca(4 * mejor, 6.08, .005), cerca(3 * mejor, 4.56, .005)
assert 1.4 < mejor < 1.6 and (4 * 8 + 3 * 2, 4 * 5 + 3 * 6) == (38, 38)
assert sum((54, 36, 18, 12)) == 120 and [100 * v / 120 for v in (54, 36, 18, 12)] == [45, 30, 15, 10]

comprueba("ley-little", 40 * 45 / 60, 60 / 15, 18 * 10 / 60)
comprueba("colas", espera(7.5, 6), 4 * 12 / 60, F(3, 4))
comprueba("cuello-botella", min(2 * 60 / 6, 60 / 4, 3 * 60 / 15), min(15, 4 * 60 / 15) - min(15, 12))
comprueba("camino-usuario", 20 / 200)
comprueba("carga-trabajo", 9000 * 20 / 60 / 1500, 2400 / (1600 * .75))
comprueba("citas-perdidas", 30 / .75, mas(10, .1, 9))
comprueba("comparar-centros", 540 / 60 / 12)
comprueba("arbol-problemas", (90 + 50) / (90 + 50 + 40 + 20))
comprueba("diagnostico-organizacion")
comprueba("ciclo-mejora")
print("Capítulo 70: esperas, capacidad, personal, citas y frontera, sin diferencias.")
