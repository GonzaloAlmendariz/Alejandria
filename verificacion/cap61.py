"""Capítulo 61: textos y respuestas abiertas."""
import re
from math import log

from comun import *  # noqa: F403

# Pregunta abierta
assert round(1200 * .82) == 984 and round(984 * 20 / 3600, 1) == 5.5 and round((984 + 200) * 20 / 3600 * 5) == 33
comprueba("abierta-cerrada", F(2000 * 18, 3600))

# Varias menciones: persona por persona
agua = [1] * 90 + [0] * 110
limpieza = [1] * 15 + [0] * 75 + [1] * 25 + [0] * 85
assert sum(limpieza) == 40 and sum(a or b for a, b in zip(agua, limpieza)) == 115 and F(115, 200) == F(575, 1000)
for v, p, m in ((90, 45, 34.6), (70, 35, 26.9), (60, 30, 23.1), (40, 20, 15.4)):
    assert 100 * v / 200 == p and round(100 * v / 260, 1) == m
comprueba("varias-menciones", F(100 * 60, 150), F(100 * (80 + 50 - 30), 200))

# Alfa: todas las parejas de marcas
casos = [[1, 1, 1], [1, 1, 0], [0, 0, 0], [0, 0], [1, 1, 1]]
bolsa = [v for r in casos for v in r]
n = len(bolsa)
Do = sum(F(sum(a != b for i, a in enumerate(r) for j, b in enumerate(r) if i != j), len(r) - 1) for r in casos) / n
De = F(sum(a != b for i, a in enumerate(bolsa) for j, b in enumerate(bolsa) if i != j), n * (n - 1))
assert (n, sum(bolsa)) == (14, 8) and Do == F(3 * 2, 3 * 14)
cerca(Do, .143, .0005), cerca(De, .527, .0006), cerca(1 - Do / De, .729, .0005)
comprueba("acuerdo-varios", 1 - F(1, 4), F(2 * 12 * 8, 20 * 19))

# Palabras frecuentes
frases = ["No hay agua en la mañana.", "El agua llega sucia, agua marrón.", "Roban y nadie hace nada."]
p = [re.findall(r"\w+", f.lower()) for f in frases]
assert sum(f.count("agua") for f in p) == 3 and sum("agua" in f for f in p) == 2
comprueba("contar-palabras", F(100 * 140, 400))

# tf-idf
cerca(log(2), .693, .0005), cerca(log(4), 1.386, .0005), cerca(F(6, 300) * log(4), .028, .0003), cerca(F(12, 300) * log(2), .028, .0003)
cerca(log(8), 2.079, .0005)
comprueba("tf-idf", F(5, 250) * log(8), F(5, 100) * log(1))

# Palabras que distinguen
E1, E2 = F(75 * 8000, 14000), F(75 * 6000, 14000)
cerca(E1, 42.9, .05), cerca(E2, 32.1, .05), cerca(2 * (60 * log(60 / E1) + 15 * log(15 / E2)), 17.5, .05)
assert F(60, 8000) / F(15, 6000) == 3 and (F(48, 400), F(12, 300)) == (F(12, 100), F(4, 100)) and 1000 * .05 == 50
comprueba("palabras-grupos", F(30, 5000) / F(12, 6000), F(40 * 3000, 10000))

# Tono
assert F(26, 40) == F(65, 100) and round(100 * 26 / 35) == 74
comprueba("diccionario-tono", F(6 - 2, 8), F(100 * 30, 50))

# Clasificación automática
f1 = lambda P, S: 2 / (1 / P + 1 / S)
cerca(f1(34 / 40, 34 / 50), .756, .0005)
assert 500 + F(2, 5) * 5500 == 2700
comprueba("clasificar-texto", 500 + F(2, 5) * 3500, f1(.8, .5))

# Porcentaje corregido
y, a = [1, 1, 0, 0], [1, 0, 0, 0]
q, p4 = media([F(v) for v in a]), media([F(v) for v in y])
Se = F(sum(u * v for u, v in zip(y, a)), 2)
Sp = F(sum((1 - u) * (1 - v) for u, v in zip(y, a)), 2)
assert (q, p4, Se, Sp) == (F(1, 4), F(1, 2), F(1, 2), 1) and (q - (1 - Sp)) / (Se + Sp - 1) == p4
for p0 in (F(1, 50), F(1, 3), F(3, 5)):
    for s, t in ((F(8, 10), F(9, 10)), (F(9, 10), F(9, 10)), (F(1, 2), 1)):
        marcado = p0 * s + (1 - p0) * (1 - t)
        assert (marcado - (1 - t)) / (s + t - 1) == p0
        assert marcado - p0 == (1 - p0) * (1 - t) - p0 * (1 - s)
q, Se, Sp = F(1, 5), F(80, 100), F(270, 300)
J = Se + Sp - 1
p1 = (q - (1 - Sp)) / J
partes = [q * (1 - q) / 2000, p1 ** 2 * Se * (1 - Se) / 100, (1 - p1) ** 2 * Sp * (1 - Sp) / 300]
assert max(partes) == partes[2]
cerca(p1, .143, .0005), cerca(sqrt(sum(partes)) / J, .026, .0005), cerca(1.96 * sqrt(sum(partes)) / J, .051, .0005), cerca(1.96 * sqrt(partes[0]) / J, .025, .0005)
assert F(1, 10) / F(3, 10) == F(1, 3)  # El punto donde los errores se compensan
comprueba("corregir-clasificacion", 100 * F(35 - 20, 70), 2 * .9 + 98 * .1, F(42 - 28) / F(7, 10))

# Modelo de temas
cerca(.7 * .06 + .3 * .01, .045)
comprueba("temas-automaticos", .6 * .1 + .4 * .01, F(100, 6))
print("Capítulo 61: menciones, acuerdo, palabras y clasificación, sin diferencias.")
