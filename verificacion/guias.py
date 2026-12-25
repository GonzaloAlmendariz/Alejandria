"""Rehace los números que usan las guías de trabajo."""
from statistics import NormalDist
from math import ceil, sqrt

from comun import RAIZ, cerca

G = {a.stem: a.read_text(encoding="utf8") for a in (RAIZ / "contenido" / "guias").glob("*.md")}


def dice(guia, *trozos):
    for t in trozos:
        assert t in G[guia], f"guía {guia}: no encuentro {t!r}"


z = 1.959964
n0 = z * z * 2500 / 25
assert ceil(n0) == 385
deff = 1 + 9 * 0.05
assert ceil(385 * deff) == 559
assert ceil(559 / 0.65) == 860
dice("cuanta-gente", "385", "1.45", "559", "860")

ef = lambda n, b, r: n / (1 + (b - 1) * r)
assert round(ef(600, 10, 0.15)) == 255 and round(ef(600, 20, 0.15)) == 156
dice("alumnos-aula", "600 alumnos en 60 aulas valen como 255", "en 30 aulas valen como 156")
optimo = sqrt(60 / 5 * 0.85 / 0.15)
assert round(optimo) == 8
# Varianza por sol gastado, comparada con la del óptimo.
v = lambda b: (60 + 5 * b) * (1 + (b - 1) * 0.15) / b
for b in (6, 12):
    assert v(b) / v(optimo) < 1.05, b

m = lambda n, d: 100 * z * sqrt(d * 0.25 / n)
cerca(m(1000, 1), 3.1, 0.05)
cerca(m(1000, 1.8), 4.2, 0.05)
cerca(1 + 16 * 0.05, 1.8)
dice("escribir-ficha", "±3.1", "±4.2")

e = sqrt(2 * 2**2)
cerca(e, 2.8, 0.05)
cerca(7 - z * e, 1.5, 0.05)
cerca(7 + z * e, 12.5, 0.05)
dice("dos-grupos", "de 1.5 a 12.5")

dice("revisar-encuesta", "Con 1200 entrevistas es de 2.8 puntos, y para un grupo de 200, de 6.9")
cerca(m(1200, 1), 2.8, 0.05)
cerca(m(200, 1), 6.9, 0.05)
dice("propuesta-encuesta", "Con 400 entrevistas por región, un efecto de diseño de 1.5", "el margen es de 6 puntos")
cerca(m(400, 1.5), 6, 0.05)

# Pregunta delicada: lista con 500 por versión y desviación 1, frente a la pregunta directa.
cerca(100 * z * sqrt(1 / 500 + 1 / 500), 12.4, 0.05)
cerca(m(1000, 1), 3.1, 0.05)
dice("pregunta-delicada", "±12.4", "±3.1", "1000 entrevistas")

# Revisión de gastos: la regla de 3 entre n, frente al límite exacto.
for n, lim in ((60, 5), (150, 2)):
    assert 300 / n == lim and abs(100 * (1 - 0.05 ** (1 / n)) - lim) < 0.2
dice("revisar-gastos", "Con 60 expedientes sin errores, el límite es 5 %", "Para llegar a 2 % hacen falta 150")

# Programa en marcha: lo que sigue en cada paso, y lo que queda al final.
pasos = (1000, 800, 600, 240, 180)
assert [100 * b // a for a, b in zip(pasos, pasos[1:])] == [80, 75, 40, 75] and pasos[-1] / pasos[0] == 0.18
dice("evaluar-en-marcha", "| Van a la primera sesión | 240 | 40 % |", "Terminan 18 de cada 100")

# Un encargo completo: 40 escuelas por grupo, 25 alumnos y correlación 0.20.
multiplo = NormalDist().inv_cdf(0.975) + NormalDist().inv_cdf(0.80)
simple = multiplo * sqrt(2 * (0.20 + 0.80 / 25) / 40)
cerca(multiplo, 2.8, 0.005), cerca(simple, 0.30, 0.005), cerca(simple * sqrt(0.5), 0.21, 0.005)
error = (0.32 - 0.04) / 2 / z
cerca(0.18 - z * error, 0.04, 0.001), cerca(error, simple * sqrt(0.5) / multiplo, 0.006)
cerca(100 * 0.18 / 240, 0.075), cerca(100 * 0.04 / 240, 0.017, 0.0005)
assert 80 * 25 == 2000
dice("encargo-completo", "=0.30$$", "**0.21**", "de 0.04 a 0.32", "0.075 desviaciones por cada 100 soles", "rinde 0.017")
