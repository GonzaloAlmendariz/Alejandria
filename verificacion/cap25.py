"""Capítulo 25: descripción de datos."""
from statistics import NormalDist, mean, median

from comun import *  # noqa: F403

y4 = [2, 4, 6, 8]


def cuantil(v, p):
    o = sorted(v)
    h = (len(o) - 1) * F(p)
    i = int(h)
    return o[i] + (h - i) * ((o[i + 1] if i + 1 < len(o) else o[i]) - o[i])


def corr(a, b):
    return float(Sxy(list(map(F, a)), list(map(F, b)))) / sqrt(S2(list(map(F, a))) * S2(list(map(F, b))))


# Tipos de variable
assert mean([1, 0, 1, 1, 0]) == .6 and F(4 - 1, 2 - 1) == 3
comprueba("tipos-variable", 100 * F(130, 200))

# Media y mediana
s7 = [9, 10, 11, 12, 13, 15, 70]
assert (sum(s7), mean(s7), median(s7)) == (140, 20, 12) and sum(x < 20 for x in s7) == 6
cerca(mean(s7[1:-1]), 12.2), cerca(F(140 - 70 + 17, 7), 12.4, .05), cerca(median([9, 10, 11, 12, 13, 15, 17]), 12)
sg = lambda v: sqrt(sum((x - mean(v)) ** 2 for x in v) / len(v))
cerca(sg(s7), 20.5, .05), cerca(sg(y4), 2.24, .005)
assert abs(mean(s7) - median(s7)) <= sg(s7)
suma2 = lambda c: sum((x - c) ** 2 for x in y4)
suma1 = lambda c: sum(abs(x - c) for x in y4)
assert (suma2(5), suma2(6)) == (20, 24) and min(range(0, 101), key=lambda c: suma2(c / 10)) == 50
assert all(abs(suma1(c / 10) - 8) < 1e-9 for c in range(40, 61)) and suma1(3.9) > 8 and suma1(6.1) > 8
import random  # noqa: E402
r = random.Random(3)
for _ in range(3000):  # la cota de (c), con listas de toda forma
    v = [r.choice([r.randint(0, 9), r.randint(0, 200)]) for _ in range(r.randint(1, 9))]
    assert abs(mean(v) - median(v)) <= sg(v) + 1e-9
assert 5000 * 13 == 65000 and 5000 * 8 == 40000 and 5000 * 10.5 == 52500 and F(2 * 1500 + 900, 3) == 1300
comprueba("centro", F(140 - 70 + 7, 7), suma1(4.5), 1800 - 900)

# Cuantiles
g = [4, 6, 7, 9, 10, 12, 15, 30]
assert [cuantil(g, p) for p in (F(1, 4), F(1, 2), F(3, 4), F(9, 10))] == [F(27, 4), F(19, 2), F(51, 4), F(39, 2)]
q5 = [3, 5, 8, 10, 14]
comprueba("cuantiles", cuantil(q5, F(3, 4)) - cuantil(q5, F(1, 4)), F(4200, 600))

# Forma
a = [2, 4, 6, 28]
assert [(x - 10) ** 3 for x in a] == [-512, -216, -64, 5832] and F(-512 - 216 - 64 + 5832, 4) == 1260 and F(sum((x - 10) ** 2 for x in a), 4) == 110
cerca(sqrt(110), 10.49, .005), cerca(1260 / 110 ** 1.5, 1.09, .005), cerca(sum((x - 5) ** 3 for x in y4), 0)
aj = lambda n: sqrt(n * (n - 1)) / (n - 2)
cerca(aj(4), 1.73, .005), cerca(aj(100), 1.02, .005)
comprueba("forma-datos", F(sum(x ** 3 for x in (-3, -1, 0, 0, 4)), 5))

# Atípicos
d = [18, 20, 21, 22, 23, 24, 25, 26, 27, 95]
dd = sqrt(S2(list(map(F, d))))
cerca(mean(d), 30.1), cerca(dd, 22.97, .005), cerca((95 - 30.1) / dd, 2.83, .005), cerca(9 / sqrt(10), 2.85, .005)
q1, q3 = cuantil(d, F(1, 4)), cuantil(d, F(3, 4))
assert (q3, q3 - q1, q3 + F(3, 2) * (q3 - q1)) == (F(103, 4), F(9, 2), F(65, 2))
mad = median([abs(x - median(d)) for x in d])
assert (median(d), mad) == (23.5, 2.5)
cerca(.6745 * 71.5 / 2.5, 19.3, .05), cerca(NormalDist().inv_cdf(.75), .6745, .00005)
for n in (4, 9, 10, 30):  # la cota se alcanza con un dato lejano y los demás iguales
    v = [F(0)] * (n - 1) + [F(1)]
    cerca((1 - float(mean(v))) / sqrt(S2(v)), (n - 1) / sqrt(n))
comprueba("atipicos", 50 + F(3, 2) * 30, 8 / 3)

# Tabla cruzada
assert (F(180, 300), F(180, 240), F(60, 100), F(60, 240)) == (F(3, 5), F(3, 4), F(3, 5), F(1, 4))
comprueba("tabla-cruzada", 100 * (F(150, 250) - F(90, 200)), F(27, 20))

# Correlación
per = [1, 3, 2, 6]
cerca(corr(per, y4), .8367, 5e-5), cerca(corr(per, y4) ** 2, .7)
assert Sxy(list(map(F, per)), list(map(F, y4))) == F(14, 3) == S2(list(map(F, per)))
res = [y - (5 + (x - 3)) for x, y in zip(per, y4)]
assert res == [-1, -1, 2, 0] and F(sum(e * e for e in res), 20) == F(3, 10)
cerca(sqrt(14 / 3), 2.16, .005), cerca(sqrt(20 / 3), 2.58, .005), cerca(.837 * 2.582 / 2.160, 1, .001)
fis = lambda r, n: [math.tanh(math.atanh(r) + s * 1.96 / sqrt(n - 3)) for s in (-1, 1)]
cerca(math.atanh(.6), .693, .0005), cerca(1.96 / sqrt(47), .286, .0005), cerca(.693 - .286, .407), cerca(.693 + .286, .979)
for r_, n, lo, hi in ((.6, 50, .386, .753), (.5, 400, .42, .57)):
    cerca(fis(r_, n)[0], lo, .003), cerca(fis(r_, n)[1], hi, .003)
cerca(corr([-2, -1, 0, 1, 2], [4, 1, 0, 1, 4]), 0), cerca(.85 ** 2, .72, .005)
comprueba("correlacion", 100 * .3 ** 2, .4 * 1000 / 4)

# Rangos
h, p = [3, 5, 8, 10, 14, 40], [2, 4, 3, 7, 9, 8]
rango = lambda v: [sorted(v).index(x) + 1 for x in v]
assert (rango(h), rango(p)) == ([1, 2, 3, 4, 5, 6], [1, 3, 2, 4, 6, 5])
cerca(corr(h, p), .642, .0005), cerca(corr(rango(h), rango(p)), .886, .0005), cerca(1 - 6 * 4 / (6 * 35), corr(rango(h), rango(p)))
tau = lambda a, b: sum(1 if (a[i] - a[j]) * (b[i] - b[j]) > 0 else -1 for i, j in combinations(range(len(a)), 2)) / comb(len(a), 2)
cerca(tau(h, p), .733, .0005), cerca(tau([1, 2, 3, 4, 5], [2, 1, 4, 3, 5]), .6)
comprueba("rangos", 1 - F(6 * 4, 5 * 24))

# Gráfico
assert F(55 - 45, 50 - 45) == 2 and F(55, 50) == F(11, 10)
comprueba("grafico", F(90 - 70, 80 - 70))
print("capítulo 25: bien")
