"""Capítulo 14: efecto más sesgo, discontinuidad, instrumentos, emparejar y una frontera."""
import json
import random
from pathlib import Path

from comun import *  # noqa: F403

random.seed(14)
raiz = Path(__file__).resolve().parent.parent
gasto = json.loads((raiz / "src/figuras/ciudad.json").read_text())["parecidos"]
o = sorted(range(900), key=lambda k: gasto[k])
pobres, resto = o[:450], o[450:]
sesgo = media([gasto[k] for k in pobres]) - media([gasto[k] for k in resto])
cerca(sesgo, -15, .05), cerca(sesgo + 3, -12, .05)

# Lo que ves = ATT + sesgo, con resultados potenciales al azar.
for _ in range(40):
    n = 8
    y0, y1 = [F(random.randint(0, 9)) for _ in range(n)], [F(random.randint(0, 9)) for _ in range(n)]
    d = random.sample(range(n), random.randint(1, 7))
    f = [i for i in range(n) if i not in d]
    ve = media([y1[i] for i in d]) - media([y0[i] for i in f])
    assert ve == media([y1[i] - y0[i] for i in d]) + media([y0[i] for i in d]) - media([y0[i] for i in f])

# Discontinuidad: sesgo de los promedios y varianza en el borde, con puntajes parejos.
m, h, be = 4000, 4, 50
x = [h * (i + .5) / m for i in range(m)]
cerca(be * media(x) * 2, be * h, 1e-6)
mx = media(x)
v = 1 / m + mx ** 2 / sum((a - mx) ** 2 for a in x)
cerca(v * m, 4, .001)
for h, lado, pro, e1, e2 in ((4, 200, 400, 30, 60), (2, 100, 300, 42, 85), (1, 50, 250, 60, 120)):
    assert 50 * h == lado and 200 + 50 * h == pro
    cerca(300 * sqrt(2 / lado), e1, .5), cerca(300 * sqrt(8 / lado), e2, .5)
cerca(200 - 1.96 * 60, 82, .5), cerca(200 + 1.96 * 60, 318, .5)
cerca(.116 / .479, .24, .003), cerca(.04 / .479, .084, .0005)

# Instrumentos.
cerca((1060 - 1000) / (.6 - .2), 150), cerca(10 / .4, 25), cerca(10 / .02, 500)
cov = lambda a, b: media([p * q for p, q in zip(a, b)]) - media(a) * media(b)
for _ in range(40):
    z = [F(random.randint(0, 1)) for _ in range(9)]
    if len(set(z)) == 1:
        continue
    d, y = [F(random.randint(0, 5)) for _ in z], [F(random.randint(0, 9)) for _ in z]
    p = lambda a, k: media([q for q, w in zip(a, z) if w == k])
    q = media(z)
    assert cov(z, y) == q * (1 - q) * (p(y, 1) - p(y, 0))
    if cov(z, d) != 0:
        ga, b = F(3), F(2)
        yy = [b * a + ga * w for a, w in zip(d, z)]
        assert cov(z, yy) / cov(z, d) == b + ga / (cov(z, d) / cov(z, z))
cerca((.08 / .025) ** 2, 10.2, .05), cerca(12 / .08, 150), cerca(1.96 * 62.5, 122, .6), cerca(1.96 * 62.5 * 1.75, 214, .5)

# Ponderar por la probabilidad de participar.
cel = [(80, 10, 20, 8), (20, 20, 80, 16)]                    # participan, su y, no participan, su y
e = [F(a, a + c) for a, _, c, _ in cel]
assert e == [F(4, 5), F(1, 5)]
t = [sum(a * y for a, y, _, _ in cel) / 100, sum(c * y for _, _, c, y in cel) / 100]
cerca(t[0], 12), cerca(t[1], 14.4)
p1 = sum(a * y / k for (a, y, _, _), k in zip(cel, e)) / 200
p0 = sum(c * y / (1 - k) for (_, _, c, y), k in zip(cel, e)) / 200
assert (p1, p0) == (15, 12) and F(1, 2) * 2 + F(1, 2) * 4 == 3
cerca(.8 * 2 + .2 * 4, 2.4)
assert sum(a / k for (a, *_), k in zip(cel, e)) == 200        # equilibrio con g = 1

s = sqrt(2 / 100)
cerca(s, .141, .0005), cerca(.3 / s, 2.1, .03), cerca(2 * (1 - Phi(.3 / s)), .03, .005), cerca(s * sqrt(3.7), .272, .0005), cerca(.3 / (s * sqrt(3.7)), 1.1, .01), cerca(200 / 3.7, 54, .1), cerca(.3 / (s * sqrt(1.9)), 1.5, .05)

comprueba("metodos", -200 - 90, .7 * 4 + .3 * 1)
comprueba("rd", 19.0 - 16.5, .7 * 6, sqrt(2))
comprueba("filtraciones", 40 / .5)
comprueba("iv", 45 / .3, 5 / .25, 20 / .4)
comprueba("debil", (.12 / .03) ** 2, 1000 * (6 / 3) ** 2)
comprueba("emparejar", 1 / (1 - .4), .3 * 5 + .7 * 1)
comprueba("mita", s * sqrt(1.9), .6 * sqrt(1 + 4 * .2))
# Los números que aparecen en las notas a mano.
cerca(200 - 1.96 * 60, 82, .5), cerca(200 + 1.96 * 60, 318, .5)
cerca(150 - 1.75 * 1.96 * 62.5, -64, .5), cerca(150 + 1.75 * 1.96 * 62.5, 364, .5)
cerca(sqrt(2 / 100) * sqrt(1 + 9 * .3), .272, .0005), cerca(sqrt(2 / 100) * sqrt(1 + 9 * .1), .195, .0005), cerca(200 / 3.7, 54, .1)
assert 80 * 1.25 == 100 and 20 * 5 == 100
print("Capítulo 14: sesgo, cortes, instrumentos y parecidos, sin diferencias.")
