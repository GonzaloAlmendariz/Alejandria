"""Rehace las cuentas que aparecen en las historias."""
from itertools import combinations
from math import comb, erf, sqrt

from comun import RAIZ, S2, F, cerca, media

H = {a.stem: a.read_text(encoding="utf8") for a in (RAIZ / "contenido" / "historias").glob("*.md")}


def dice(historia, *trozos):
    for t in trozos:
        assert t in H[historia], f"historia {historia}: no encuentro {t!r}"


cerca(2037615 / (215599 / 3), 28.35, 0.005)
dice("laplace", "28.35", "2 037 615", "215 599")

assert comb(8, 4) == 70 and comb(12, 6) == 924
assert sum(comb(4, k) * comb(4, 4 - k) for k in (3, 4)) == 17
assert [comb(4, k) * comb(4, 4 - k) for k in (4, 3, 2, 1, 0)] == [1, 16, 36, 16, 1]
assert "FORMAS = [1, 16, 36, 16, 1]" in (RAIZ / "src" / "figuras" / "historias.ts").read_text(encoding="utf8")
dice("tazas", "17 de 70", "1 en 924")

# Sin cambio de agua, la segunda zona habría crecido como la primera.
espera = 3905 * 2458 / 2261
assert round(espera) == 4245
assert round(100 * (1 - 2547 / espera)) == 40
dice("snow", "40 %", "2 261", "2 458", "3 905", "2 547", "4 245")

exacta = F(sum(comb(3600, k) for k in range(1770, 1831)), 2**3600)
cerca(exacta, 0.6907, 5e-5)
cerca(erf(1 / sqrt(2)), 0.6827, 5e-5)
dice("de-moivre", "0.6827", "61 t")

# Parcelas: la diferencia estimada no se inclina, en las seis asignaciones posibles.
a, b = [F(x) for x in (10, 12, 14, 20)], [F(x) for x in (8, 12, 11, 15)]
d = [media([a[i] for i in s]) - media([b[i] for i in range(4) if i not in s]) for s in combinations(range(4), 2)]
assert media(d) == media(a) - media(b)
assert S2(d) * 5 / 6 == S2(a) / 2 + S2(b) / 2 - S2([x - y for x, y in zip(a, b)]) / 4

# 1.96 errores con 2.4 millones de respuestas, en puntos.
assert 196 * sqrt(0.25 / 2.4e6) < 0.1

# Berkeley, 1973: los porcentajes salen de los admitidos que publica el artículo.
cerca(100 * 3738 / 8442, 44, 0.5)
cerca(100 * 1494 / 4321, 35, 0.5)
# Dos carreras inventadas que aceptan al 60 % y al 20 %, sin mirar el sexo.
entra = lambda a, b: (F(60, 100) * a + F(20, 100) * b) / (a + b)
assert (entra(80, 20), entra(20, 80)) == (F(52, 100), F(28, 100))
dice("berkeley", "8 442", "4 321", "44 %", "35 %", "52 %", "28 %")

# Treinta por siete: 96 niños para 10 puntos, el doble por el diseño, y la correlación que eso supone.
simple = round(1.96**2 * 0.25 / 0.1**2)
assert simple == 96 and 2 * simple == 192 and 192 / 30 == 6.4 and 30 * 7 == 210
cerca(F(2 - 1, 7 - 1), 0.17, 0.005)
dice("treinta-por-siete", "96.04", "192", "6.4", "210", "0.17")

# Dos mitades: el error estándar de su promedio es la mitad de la diferencia.
assert media([F(42), F(46)]) == 44 and S2([F(42), F(46)]) / 2 == F(46 - 42, 2) ** 2 == 4
dice("dos-equipos", "42 y 46", "es 44", "estándar es 2")

# Estilos de enseñanza: varianzas de docente y de alumno en matemática, según la réplica.
icc = 20.122 / (20.122 + 57.364)
cerca(icc, 0.26, 0.005)
por_clase = 950 / 37
assert round(por_clase) == 26 and round(950 / (1 + (por_clase - 1) * icc)) == 128
dice("estilos", "0.26", "unos 26", "unos 128")

# 2016: el error nacional frente al usual, y la suma de votos de los tres estados.
assert 2.2 / 4.4 == 0.5 and 77744 < 78000
dice("encuestas-2016", "2.2 puntos", "la mitad de lo usual", "78 000", "59 a 30")
dice("dewey", "6 puntos de ventaja, Crossley, 5, y Roper, 15", "4.4")
assert (50 - 44, 50 - 45, 53 - 38) == (6, 5, 15)

# Sorteo de 1969: promedio esperado de un mes de 31 días y su error estándar, sin reemplazo.
e = sqrt(366 * 367 / 12 / 31 * (1 - 31 / 366))
assert (1 + 366) / 2 == 183.5 and 183.5 - 121.5 == 62 and 3 < 62 / e < 3.5
cerca(e, 18.2, 0.05)
dice("sorteo-militar", "183.5", "121.5", "18.2", "62 por debajo")

# Reading: pobreza en 622 hogares y su error estándar.
p = 128 / 622
cerca(100 * p, 20.6, 0.05)
cerca(100 * sqrt(p * (1 - p) / 622), 1.6, 0.05)
dice("reading", "En 128 de ellos", "20.6 %", "1.6 puntos")

# Números de serie: el mayor más el espacio promedio, y lo que faltó en camiones.
assert 60 + 60 // 4 - 1 == 74 and 62300 < 83439
dice("tanques", "14, 29, 41 y 60", "la estimación es 74", "unos 14 números")

assert 8500 / 110000 < 0.1 and round(60000 * 2.58999, -3) == 155000
dice("yute", "menos de una décima parte", "8500 libras", "155 000")

# Evaluaciones famosas: porcentajes y diferencias que se cuentan en el texto.
v, a, s = 57 / 200745, 142 / 201229, 157 / 338778
assert [round(1e5 * x) for x in (v, a, s)] == [28, 71, 46]
assert round(100 * (1 - v / a)) == 60 and round(100 * (1 - v / s)) == 39
dice("polio", "| 57 | 28 |", "| 142 | 71 |", "| 157 | 46 |", "evita 60 %", "solo 39 %")

assert [round(100 * x) for x in (4 / 55, 15 / 52, 12 / 55, 24 / 52)] == [7, 29, 22, 46]
dice("estreptomicina", "7 % frente a 29 %", "22 % frente a 46 %", "murieron 8 más", "9 más")

assert 506 == 2 * 253
assert -1228 < 851 < 886 < 1466

muertes1, partos1 = 237 + 518 + 274 + 260 + 241 + 459, 3036 + 3287 + 3060 + 3157 + 3492 + 4010
muertes2, partos2 = 86 + 202 + 164 + 68 + 66 + 105, 2442 + 2659 + 2739 + 2956 + 3241 + 3754
assert (muertes1, partos1, muertes2, partos2) == (1989, 20042, 691, 17791)
cerca(100 * muertes1 / partos1, 9.9, 0.05), cerca(100 * muertes2 / partos2, 3.9, 0.05)
cerca(100 * 57 / 312, 18.3, 0.05), cerca(100 * 6 / 312, 1.9, 0.05), cerca(100 * 45 / 3556, 1.3, 0.05)
dice("semmelweis", "1989 de 20 042", "691 de 17 791", "45 de 3556", "18.3 %", "1.9 %")

assert round(100 * 16 / 17) == 94 and round(100 * 40 / 648) == 6 and round(0.05 * 648) == 32 and 648 - 40 == 608
dice("susto", "94 %"), dice("patrullas", "608", "unas 32")
assert 320 + 186 == 506
dice("progresa", "506 comunidades, 320", "186")
assert 8506 + 8102 == 16608 and 164 > 122
# Encuestas y censos que fallaron.
assert 17 / 4.2 > 4
dice("vacunas-2021", "250 000", "17 puntos de más", "14", "4.2", "menos de 10")
cerca(37.8 - 31.2, 6.6, 1e-9)
dice("reino-unido-2015", "37.8 a 31.2", "casi 7 puntos")
cerca(22 - 1.1, 21, 0.2)
dice("doble-negacion", "22 %", "1.1 %", "fue de 21", "91 %", "65 %")
si, no = 6382901, 6438552
assert no - si == 55651
cerca(100 * si / (si + no), 49.78, 0.005), cerca(100 * 13062917 / 34899945, 37.4, 0.05), cerca(62 - 49.8, 12, 0.3)
dice("plebiscito-colombia", "55 651 votos", "49.78 %", "37.4 %", "de 12")
cerca(100 * (1 - 15758929 / 17382005), 9.3, 0.05)
dice("censo-chile", "15 758 929", "17 382 005", "9.3 %")
assert 4567 - 3439 == 1128 and 0.24 < 1128 / 4567 < 0.26 and 100 - 6.5 == 93.5
dice("censo-voluntario", "4567", "3439", "1128", "68.6 %", "97.8 %")
cerca(601027 / 151000, 4, 0.05), cerca(100 * 501 / 545, 92, 0.1)
assert 223000 < 426369 and 47 * 40 == 1880
dice("muertes-irak", "601 027", "426 369 a 793 663", "104 000 a 223 000", "92 %")
assert 31237385 - 29381884 == 1855501
cerca(100 * 1855501 / 31237385, 5.9, 0.05)
dice("censo-peru-2017", "29 381 884", "31 237 385", "5.9 %", "más de 1.8 millones")
