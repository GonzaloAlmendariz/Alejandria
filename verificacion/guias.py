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

# Justificación de una inversión: el caso completo, con los factores del Anexo 11 del MEF.
inversion = 600000 * 0.42 + 2400000 / 1.18
factor = (1 - 1.08 ** -10) / 0.08
anual = 20000 * (18 + 3 * 0.3 * 4.56) - 60000
cerca(factor, sum(1.08 ** -t for t in range(1, 11)), 1e-9)
cerca(5000 * 1.03 ** 10 - 4800, 1920, 1), cerca(inversion, 2285898, 1), cerca(anual, 382080, 0.01)
cerca(anual * factor, 2563788, 1), cerca(anual * factor - inversion, 277890, 1)
minimo = (inversion / factor + 60000) / (18 + 3 * 0.3 * 4.56)
cerca(minimo, 18126, 1), cerca(1 - minimo / 20000, 0.09, 0.005)
assert anual * factor / inversion - 1 < 0.13
dice("justificar-inversion", "=1920$$", "2 285 898", "382\\,080", "2 563 788", "277 890", "18 126", "13 % más")

# Números de una empresa.
cerca(12.6 / 10 - 1, 0.26), cerca(10.2 / 10 - 1, 0.02), cerca(1.02 / 1.03 - 1, -0.01, 0.0005)
assert 5000 * 4 * 50 == 1000000
cerca(4500 * 4.2 * 56, 1058400), cerca(4500 * 4.2 * 56 / 1e6 - 1, 0.058, 0.0005)
cerca(10 / (30 - 10), 0.5), cerca(1 - 1.25 * 20 / 30, 1 / 6)
dice("numeros-empresa", "26 % más", "1 % menos", "1 058 400", "+5.8 %", "50 % más de ventas", "una sexta parte", "17 puntos")

# Revisión de compras: los tramos suman todo y los expedientes suman 40.
assert 12 + 88 + 800 == 900 and 61 + 28 + 11 == 100 and 12 + 18 + 10 == 40 and 8 * 5500 == 44000
dice("revisar-compras", "Son 900", "unos 40 expedientes", "| De más de 500 mil | 12 | 61 % |", "Las 12 mayores", "18 con más señales", "10 al azar")

# Más inscritos: el recorrido, la prueba y el costo por inscrito.
assert 6000 / 10000 == .6 and 1500 / 6000 == .25 and 300 / 1500 == .2 and 1500 - 300 == 1200 and 6000 - 1500 == 4500
cerca(220 / 300, .73, .004)
cerca(1.96 * (.2 * .8 / 600 + .34 * .66 / 600) ** .5, .05, .001)
assert .08 > 2.8 * (.2 * .8 / 600 + .28 * .72 / 600) ** .5
cerca(12 / .14, 86, .5), cerca(12 / .14 / .73, 117, .6)
dice("subir-inscripcion", "se llenan 220", "a 1200 personas", "14 puntos más, con un margen de 5", "\\approx86", "unos 117 soles")

# Diagnóstico de una región: con 200 mil trabajadores, los pesos en el país que dan esos cocientes.
cerca(24 / 200 / 2.4, .05, 1e-9), cerca(44 / 200 / 1.0, .22, 1e-9), cerca(6 / 200 / 1.5, .02, 1e-9)
dice("diagnostico-region", "| Fruta | 24 | 2.4 | +3.1 |", "| Comercio | 44 | 1.0 |", "| Textil | 6 | 1.5 |")
