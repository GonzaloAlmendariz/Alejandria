"""Capítulo 38: medidas de población."""
from math import exp, log

from comun import *  # noqa: F403

# Incidencia y prevalencia: el equilibrio se busca mes a mes.


def nivel(i, d):
    p = 0
    for _ in range(4000):
        p += i * (1 - p) - p / d
    return p


cerca(nivel(.02, 5), .0909, .0001), cerca(nivel(.02, 4), .0741, .0001)
comprueba("incidencia", 100 * F(24, 160), 100 * nivel(.03, 4))

# Estandarización por edad
n, d = {"c": (80000, 20000), "s": (50000, 50000)}, {"c": (160, 400), "s": (100, 800)}
w = [F(n["c"][k] + n["s"][k], 200000) for k in (0, 1)]
assert w == [F(65, 100), F(35, 100)]
aj = {r: sum(1000 * w[k] * F(d[r][k], n[r][k]) for k in (0, 1)) for r in n}
br = {r: F(1000 * sum(d[r]), sum(n[r])) for r in n}
assert aj == {"c": F(83, 10), "s": F(69, 10)} and br == {"c": F(56, 10), "s": 9}
cerca(br["s"] / br["c"], 1.6, .05), cerca(aj["s"] / aj["c"], .83, .005)
ee = {r: 1000 * sqrt(sum(w[k] ** 2 * F(d[r][k], n[r][k] ** 2) for k in (0, 1))) for r in n}
cerca(ee["c"], .36, .005), cerca(ee["s"], .24, .005), cerca((ee["c"] / 1000) ** 2, 1.33e-7, 5e-10)
e = sqrt(ee["c"] ** 2 + ee["s"] ** 2)
cerca(e, .43, .006), cerca(1.4 - 1.96 * e, .5, .05), cerca(1.4 + 1.96 * e, 2.3, .05)
assert F(2 * 80 + 20 * 20, 100) == F(56, 10) and F(2 + 20, 2) == 11 and F(40 * 8 + 20 * 2, 10) == 36
v = F(49, 100) * F(40, 10**8) + F(9, 100) * F(100, 25 * 10**6)
cerca(v, 5.56e-7, 1e-12)
comprueba("ajuste-edad", F(40 + 20, 2), 1000 * sqrt(v))

# Razón estandarizada
ref = (F(2, 1000), F(20, 1000))


def E_(a, b):
    return a * ref[0] + b * ref[1]


assert E_(30000, 5000) == 160 and F(136, 160) == F(85, 100)
cerca(.85 * exp(-1.96 / sqrt(136)), .72, .005), cerca(.85 * exp(1.96 / sqrt(136)), 1.01, .005)
for a, b, espera, ve in ((40000, 1000, 100, 180), (5000, 10000, 210, 220)):
    assert E_(a, b) == espera and a * F(4, 1000) + b * F(20, 1000) == ve
cerca(F(220, 210), 1.05, .005), cerca(1.2 * exp(1.96 / sqrt(48)), 1.59, .005)
assert F(51, 34) == F(3, 2)
comprueba("razon-estandarizada", 200 * F(5, 100) + 300 * F(8, 100), 1.2 * exp(-1.96 / sqrt(48)))

# Tasas de poblaciones pequeñas
t0 = 5e-4
for hab, m, de, a in ((2000, 9.8, 0, 14.8), (20000, 3.1, 1.9, 8.1), (200000, 1, 4, 6)):
    k = 1e4 * 1.96 * sqrt(t0 / hab)
    cerca(k, m, .05), cerca(max(0, 5 - k), de, .05), cerca(5 + k, a, .05)
cerca(exp(-1), .37, .005), cerca(1e4 * F(9, 12000), 7.5, 1e-9), cerca(1e4 * 5 / 12000, 4.2, .05), cerca(1900 * .05, 95, 1e-9)
cerca(100 - 1.96 * 10, 80, .5), cerca(100 + 1.96 * 10, 120, .5)
comprueba("distritos-chicos", 1000 * 1.96 * sqrt(.004 / 10000), 1000 * F(20 + 10, 10000))

# Tabla de vida, con fracciones
m = [F(12, 1000), F(5, 10000), F(3, 1000), F(25, 1000), F(12, 100)]
an, ax = [1, 14, 45, 20], [F(1, 10), 7, F(45, 2), 10]


def tabla(m):
    l, q, L = [F(100000)], [], []
    for i in range(4):
        q.append(an[i] * m[i] / (1 + (an[i] - ax[i]) * m[i]))
        muere = l[i] * q[i]
        L.append(an[i] * (l[i] - muere) + ax[i] * muere)
        l.append(l[i] - muere)
    L.append(l[4] / m[4])
    return l, q, L, [sum(L[i:]) / l[i] for i in range(5)]


l, q, L, ev = tabla(m)
for x, y in zip(q, (.0119, .0070, .1265, .4)):
    cerca(x, y, .00005)
for x, y in zip(l, (100000, 98813, 98124, 85714, 51429)):
    cerca(x, y, .5)
for x, y in zip(L, (98932, 1378555, 4136355, 1371432, 428572)):
    cerca(x, y, .6)
for x, y in zip(ev, (74.1, 74.0, 60.5, 21.0, 8.3)):
    cerca(x, y, .05)
cerca(sum(L), 7413846, .6), cerca(sum(L[3:]), 1800004, .6)
cerca(tabla([F(6, 100)] + m[1:])[3][0], 70.8, .05), cerca(tabla(m[:3] + [F(125, 10000), m[4]])[3][0], 76.9, .05)
casas = [1, 3, 4, 8]
tramos = [sum(min(max(v - x, 0), 2) for v in casas) for x in (0, 2, 4, 6)]
assert tramos == [7, 5, 2, 2] and sum(casas) == sum(tramos) == 16
assert (F(2, 7) / (1 + F(1, 7))) == F(1, 4)
cerca((98932 + 98813 * 74.0) / 1e5, 74.1, .05)
comprueba("tabla-vida", F(1, 10) / (1 + F(5, 2) * F(2, 100)), 65 + F(1440000, 80000), F(1000, 80))

# Fecundidad
f = [40, 90, 100, 80, 50, 18, 2]
assert sum(f) == 380 and 5 * F(sum(f), 1000) == F(19, 10)
cerca(sum(v * (17.5 + 5 * i) for i, v in enumerate(f)) / 380, 28.4, .06)
comprueba("fecundidad", 1000 * F(108, 1200), 5 * F(460, 1000))

# Crecimiento
r = log(1.3) / 8
cerca(r, .0328, .00005), cerca(20000 * exp(5 * r), 23564, .5), cerca(20000 + 6000 * 5 / 8, 23750, 1e-9), cerca(log(2) / r, 21, .2)
cerca(log(2) / .028, 25, .3), cerca(log(2) / .012, 58, .3), cerca(log(2) / .035, 19.8, .05), cerca(exp(2.7), 14.9, .05), cerca(1 + .09 * 30, 3.7, 1e-9)
assert 1.0375 ** 8 > 1.3
cerca(-log(.98) / 10 * 100, .2, .005)
cerca(20000 * exp(4 * r), 23000, 250)
comprueba("crecimiento", 100 * log(1.2) / 10, 70 / 3.5)

# Razón de dependencia
assert 240 + 640 + 120 == 1000 and F(100 * 360, 640) == F(5625, 100) and F(24000, 640) == F(375, 10) and F(12000, 640) == F(1875, 100)
comprueba("dependencia", 100 * F(3000 + 900, 6000), 100 * F(240 + 180, 580))
assert F(100 * 900, 6000) == 15 and 180 - 120 == 60 == 640 - 580


# Descomposición de Kitagawa
def parte(ca, ta, cb, tb):
    por_tasas = sum((a + b) / 2 * (x - y) for a, b, x, y in zip(ca, cb, ta, tb))
    por_mezcla = sum(F(x + y, 2) * (a - b) for a, b, x, y in zip(ca, cb, ta, tb))
    assert por_tasas + por_mezcla == sum(a * x for a, x in zip(ca, ta)) - sum(b * y for b, y in zip(cb, tb))
    return por_tasas, por_mezcla


A, B = ([F(4, 10), F(6, 10)], [20, 55]), ([F(8, 10), F(2, 10)], [15, 45])
assert parte(*A, *B) == (7, 13) and F(13, 20) == F(65, 100)
assert sum(b * (x - y) for b, x, y in zip(B[0], A[1], B[1])) == 6 and sum(y * (a - b) for a, b, y in zip(A[0], B[0], B[1])) == 12
assert sum((a - b) * (x - y) for a, b, x, y in zip(A[0], B[0], A[1], B[1])) == 2
assert F(6, 10) * 55 - F(2, 10) * 45 == 24
assert parte([F(1, 2)] * 2, [13, 42], *B) == (F(-235, 100), F(885, 100))
col = parte([F(7, 10), F(3, 10)], [20, 5], [F(3, 10), F(7, 10)], [20, 5])
assert col[0] == 0 and F(7, 10) * 20 + F(3, 10) * 5 == F(155, 10)
comprueba("kitagawa", col[1], F(1, 2) * -4 + F(1, 2) * 10, 12 + F(2, 2))

# Oaxaca-Blinder
h, mu = (600, 100, 11), (500, 90, 12)
yh, ym = h[0] + h[1] * h[2], mu[0] + mu[1] * mu[2]
assert (yh, ym) == (1700, 1580)
for ref_ in (h, mu):
    ex = (h[2] - mu[2]) * ref_[1]
    no = (yh - ref_[0] - ref_[1] * h[2]) + (ref_[0] + ref_[1] * mu[2] - ym)
    assert (ex, no) == ((-100, 220) if ref_ is h else (-90, 210))
assert (13 - 9) * 60 == 240
comprueba("oaxaca", (13 - 9) * 150, 100 * F(180, 500))

# Edad, periodo y generación
for anio in (2005, 2025):
    for edad in (20, 40, 60):
        for a in (F(1, 2), F(0), F(1)):
            assert 20 + a * edad + (F(1, 2) - a) * (anio - (anio - edad)) == {20: 30, 40: 40, 60: 50}[edad]
comprueba("edad-cohorte", 2025 - 35, 44 - 21)
print("Capítulo 38: tasas, tabla de vida y descomposiciones, sin diferencias.")
