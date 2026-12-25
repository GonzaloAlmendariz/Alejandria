"""Capítulo 113: edades redondas, embarazo, parto y primera infancia."""
from fractions import Fraction as F
from math import comb, sqrt
from comun import *  # noqa: F403

# --- Whipple: se arma la población edad por edad ---
def W(pob):
    e = {a: k for a, k in pob.items() if 23 <= a <= 62}
    return F(500 * sum(k for a, k in e.items() if a % 5 == 0), sum(e.values()))

for d in range(5):                                       # (a) recta entera y quebrada en cada grupo
    assert W({a: 200 - d * (a - 23) for a in range(23, 63)}) == 100
quebrada = {a: (300 - 20 * g) + (-1) ** g * 7 * (a - 25 - 5 * g) for g in range(8) for a in range(23 + 5 * g, 28 + 5 * g)}
assert W(quebrada) == 100
for h in (F(0), F(1, 8), F(1, 5), F(1, 2), F(1)):        # (b) una parte va a la edad redonda de su grupo
    p = {a: F(100 - a) for a in range(23, 63)}
    q = {a: (1 - h) * k + (h * sum(p[a + j] for j in range(-2, 3)) if a % 5 == 0 else 0) for a, k in p.items()}
    assert W(q) == 100 + 400 * h
assert W({a: 100 - a for a in range(20, 60)} | {60: 0, 61: 0, 62: 0}) != 100
assert F(1200, 4000) * 500 == 150 == 100 + 400 * F(1, 8) and 104 + 102 + 100 + 98 + 96 == 500
des = 500 * sqrt(.2 * .8 / 200); assert (round(100 - 2 * des), round(100 + 2 * des)) == (72, 128)
sin20 = sum(100 - a for a in range(20, 60, 5)) / sum(100 - a for a in range(20, 60)); assert 500 * sin20 > 100
comprueba("edad-redonda", F(750, 3000) * 500, F(100 * 80, 400), F(6000, 5))

# --- nacimientos corridos ---
assert round(100 * 110 / 410, 1) == 26.8 and 205 - 150 == 55 == 260 - 205
assert 2 * sum(comb(410, k) for k in range(151)) / 2 ** 410 < .001
comprueba("nacimientos-corridos", F(100 * 60, 300), 250 - 215)

# --- planificación ---
assert 480 + 200 + 70 + 250 == 1000 and F(480, 750) == F(64, 100) and round(100 * 200 / 750) == 27
comprueba("demanda-planificacion", F(100 * 300, 500), 5000 * F(7, 100))

# --- embarazo adolescente ---
p = [3.0, 5.9, 11.7, 20.7, 28.7]
assert round(sum(p) / 5, 1) == 14.0 and round((sum(p[:3]) * 100 + sum(p[3:]) * 50) / 400, 1) == 11.3
comprueba("embarazo-adolescente", F(100 * 44, 400), F(100 * 60, 500))

# --- muerte materna: sobrevivir a f nacimientos devuelve el riesgo de toda la vida ---
R = lambda q, f: 1e5 * (1 - (1 - q) ** (1 / f))
assert abs(1 - (1 - R(.004, 2.5) / 1e5) ** 2.5 - .004) < 1e-12
assert (round(R(6 / 1500, 2.5)), round(R(429 / 2177, 6.9)), round(100 * 429 / 2177, 1)) == (160, 3131, 19.7)
assert [round(R((6 + s * 2 * sqrt(6)) / 1500, 2.5)) for s in (-1, 1)] == [29, 291]
assert 10000 / 10 * 100 / 1e5 == 1 and [round(8 + s * 2 * sqrt(8)) for s in (-1, 1)] == [2, 14] and round(100 * 40 / 180) == 22
comprueba("muerte-materna", F(100 * 10, 2000), R(.01, 4))

# --- recuerdo del parto ---
assert 54 + 30 == 84 and F(84, 60) == F(7, 5) and (90 + 25) / 2 == 57.5
comprueba("recuerdo-parto", F(70, 40), 70)

# --- bajo peso ---
assert F(100 * (35 + 6), 500) == F(82, 10) and round(8.2 - 7, 1) == 1.2 and round(100 * 60 / 560) == 11 and round(14 - 11.2, 1) == 2.8
comprueba("bajo-peso-nacer", F(100 * 40, 400), (480 * 9 + 120 * 15) / 600)

# --- desarrollo ---
assert 72 + 70 + 68 + 66 + 150 == 426 and F(426, 600) == F(71, 100)
comprueba("desarrollo-infantil", F(100 * 175, 250), 13 - 12)

# --- crianza: se cuentan niños uno por uno ---
ninos = ["fg"] * 240 + ["f"] * 80 + ["g"] * 240 + [""] * 440
assert sum("f" in x for x in ninos) == 320 and sum("g" in x for x in ninos) == 480 and sum(x != "" for x in ninos) == 560
comprueba("crianza-violenta", 25 + 45 - 20, F(100 * (24 + 28 * 3), 60 + 40 * 3))

# --- diarrea: casos que empiezan en cada décimo de semana y duran d ---
def ventana(c, s, d, paso=10):
    return sum(F(c, paso) for i in range(-10 * paso, s * paso) if i + d * paso >= 0)
assert ventana(10, 1, F(1, 2)) == 15 and ventana(10, 2, F(1, 2)) == 25 and 1 - F(16, 25) == F(36, 100) and round(600 * .15) == 90
comprueba("diarrea-semanas", ventana(6, 2, 1), F(100 * 5, 20))
