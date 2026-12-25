"""Capítulo 80: pesos por participación, emparejamiento, imputación masiva, casillas, padrones, omisión, permiso, celulares y satélite."""
from itertools import product
from comun import *  # noqa: F403

# Pesos por participación: todos los resultados posibles, para muchas probabilidades.
y = (2, 4, 6, 8)
for pa, pb, pc, pd in product((F(1, 4), F(1, 2), F(3, 4), F(1)), repeat=4):
    p = (pa, pb, pc, pd)
    m = 0
    for R in product((0, 1), repeat=4):
        pr = F(1)
        for r, q in zip(R, p):
            pr *= q if r else 1 - q
        m += pr * sum(r * v / q for r, v, q in zip(R, y, p))
    assert m == 20
assert [6 + 8 + sum(2 * v for r, v in zip(R, (2, 4)) if r) for R in ((0, 0), (1, 0), (0, 1), (1, 1))] == [14, 18, 22, 26]
# Lo que queda dentro del grupo es una covarianza entre la participación media.
for p in product((F(1, 5), F(2, 5), F(3, 5), F(1)), repeat=3):
    v, pm = (1, 5, 6), sum(p) / 3
    cov = sum(a * b for a, b in zip(p, v)) / 3 - pm * 4
    assert sum(a * b for a, b in zip(p, v)) / sum(p) == 4 + cov / pm
j = (F(1, 4) * 2 + F(3, 4) * 4) / 1
assert j == F(7, 2) and (j - 3) / 2 == F(1, 4)
assert (840 + 120) / F(2000) == F(48, 100) and F(4, 10) * 60 + F(6, 10) * 20 == 36 and F(4, 10) * 60 + F(6, 10) * 10 == 30
assert 1400 * F(60, 100) == 840 and 600 * F(20, 100) == 120
con = lambda W, v: sum(F(str(a)) * b for a, b in zip(W, v))

# Emparejamiento por edad.
obj, vol, app = (20, 35, 50, 65), (19, 22, 24, 33, 48, 70), (1, 1, 1, 1, 0, 0)
k = [min(range(6), key=lambda i: abs(vol[i] - a)) for a in obj]
assert [vol[i] for i in k] == [19, 33, 48, 70] and F(sum(app[i] for i in k), 4) == F(1, 2) and 8000 - 1500 == 6500
cerca(F(4, 6), .67, .005)
dist = lambda a, s, b, t: F(abs(a - b), 10) + (s != t)
assert (dist(40, "M", 46, "M"), dist(40, "M", 41, "H"), dist(40, "M", 29, "M")) == (F(6, 10), F(11, 10), F(11, 10))

# Imputación masiva.
imp = lambda a, b, xs, ws: F(sum(w * (a + b * x) for x, w in zip(xs, ws))) / sum(ws)
assert imp(2, F(1, 2), (6, 11, 16), (100, 200, 100)) == F(15, 2) == 2 + F(1, 2) * 11 and 2 + F(1, 2) * 14 == 9

# Casillas.
g = lambda n, si, k=20, c=45: F(n * si + k * c, n + k)
th = (g(200, 40), g(40, 60), g(2, 100))
cerca(th[0], 40.5, .05), cerca(con((.5, .3, .2), th), 46.7, .05)
assert th[1] == 55 and th[2] == 50 and con((.5, .3, .2), (40, 60, 100)) == 58

# Padrón, omisión, permiso, celulares y satélite.
hab = lambda L, s, c: L * (1 - F(s)) / F(c)
cerca(hab(52000, F(40, 500), F(540, 600)), 53156, .5), cerca(hab(52000, F(8, 100), F(9, 10)) / 10, 5316, .5), cerca(F(53156, 52000), 1.02, .005)
assert 52000 * F(8, 100) == 4160 and hab(50000, F(1, 5), F(4, 5)) == 50000
assert F(90, 300) == F(3, 10) and 210 + 14 == 224 and 210 + 90 + 14 + 686 == 1000
sesgo = lambda c, a, b: (1 - F(c)) * (a - b)
assert sesgo(F(3, 4), 1500, 1900) == -100 == 1500 - (F(3, 4) * 1500 + F(1, 4) * 1900) and F(8, 10) * 30 + F(2, 10) * 20 == 28
gente = lambda V, m, c: V / (F(str(m)) * F(str(c)))
assert gente(3000, .3, .8) == 12500 and gente(3000, .4, .8) == 9375
cerca(gente(3000, .3, .95), 10526, .5)
cerca(20 * sqrt(.3), 11, .05), cerca(sqrt(.7), .84, .005)

comprueba("pesos-participacion", F(3000, 150), con((.3, .7), (50, 10)), F(4, 10) * (35 - 20))
comprueba("muestra-emparejada", dist(40, "M", 52, "H"))
comprueba("imputacion-masiva", imp(10, 2, (3, 8), (50, 150)))
comprueba("mrp", g(5, 80, 20, 50), con((.6, .4), (30, 55)))
comprueba("cobertura-registro", hab(20000, F(1, 10), F(8, 10)))
comprueba("respuesta-registro", F(100 * 100, 400), 18 / F(3, 4))
comprueba("permiso-enlace", sesgo(F(8, 10), 30, 20))
comprueba("huella-digital", gente(1800, .25, .9), 100 * (F(36, 30) - 1))
comprueba("satelite", 10 * sqrt(.36), 10 * sqrt(.64))
print("Capítulo 80: participación, emparejamiento, imputación, casillas, padrones, omisión, permiso, celulares y satélite, sin diferencias.")
