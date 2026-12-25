"""Rehace las cuentas que aparecen en las historias."""
from itertools import combinations
from math import comb, erf, exp, sqrt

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

# Aciertos y errores famosos de la estadística.
cerca(100 * 22182 / 97864, 22.7, 0.05), cerca(100 * 606 / 27384, 2.2, 0.05), cerca(100 * 21191 / 106634, 19.9, 0.05)
assert 2755 + 19427 == 22182 and 21191 / 106634 > 10934 / 89885
dice("nightingale", "97 864", "22 182", "2755", "606 de 27 384", "21 191 de 106 634")
assert 750 * 4 == 3000
dice("student", "3000", "750 muestras")
# Wald: q es la probabilidad de aguantar un impacto. Los que volvieron con i impactos, divididos entre q^i, suman los que recibieron alguno.
vuelven = {1: 32, 2: 20, 3: 4, 4: 2, 5: 2}
assert 320 + sum(vuelven.values()) == 380 and sum(v for k, v in vuelven.items() if k > 2) == 8
q0, q1 = 0.5, 1.0
for _ in range(60):
    q = (q0 + q1) / 2
    q0, q1 = (q, q1) if sum(v / q**i for i, v in vuelven.items()) > 400 - 320 else (q0, q)
cerca(q0, 0.85, 0.005)
dice("bombarderos", "320 sin impactos, 32 con uno, 20 con dos y 8 con tres o más", "0.85")
dice("tabaco", "709", "nueve veces")
assert [round((f - 32) / 1.8) for f in (31, 53, 63, 66)] == [-1, 12, 17, 19] and 20 + 4 == 24
cerca(1 / (1 + exp(-(5.085 - 0.1156 * 31))), 0.82, 0.005)
dice("transbordador", "3 de 20", "12 °C", "0.96", "0.82", "24 vuelos")
# Tres puertas: la que se elige y la del auto, todas las combinaciones.
juegos = [(e, a) for e in range(3) for a in range(3)]
assert F(sum(e == a for e, a in juegos), 9) == F(1, 3) and F(sum(e != a for e, a in juegos), 9) == F(2, 3)
# Si abre al azar entre las otras dos y sale cabra, cambiar da lo mismo.
azar = [(e, a, x) for e, a in juegos for x in range(3) if x != e and x != a]
assert F(sum(e == a for e, a, _ in azar), len(azar)) == F(1, 2)
cerca(4.448, 4.45, 0.005)
dice("orbitador", "4.45", "226", "57", "80")
assert 72.5e6 < 8543**2 < 73.5e6
dice("sally-clark", "8543", "73 millones", "4.5 y 9")
assert 49 - 44 == 5 and round(19 * 2.4) == 46
dice("deuda-excel", "30 a 44", "-0.1 a 2.2 %", "-7.6 %")
assert 100 / 108 > 0.92 and 0.232 < 0.311 < 0.486
dice("gripe-buscador", "100 de 108", "1152", "0.311", "0.486", "0.232")
assert round(100 * 35 / 97) == 36
cerca(0.197 / 0.403, 0.5, 0.02)
dice("cien-estudios", "0.403 a 0.197", "35 de esos 97", "41 %", "18 %")
assert 2**16 == 65536
cerca(100 * 704 / 3597, 19.6, 0.05)
dice("filas-covid", "65 536", "15 841", "704", "3597")
from datetime import date

assert (date(1985, 7, 11) - date(1985, 4, 23)).days == 79
dice("gaseosa", "79 días", "200 000", "1500")
dice("hawthorne", "3 o 4 %", "lunes")
dice("un-millon", "8.43 %", "107", "0.88")
assert 14 < 102 / 7 < 15 and 35 / 7 == 5
dice("opera-sidney", "7 millones", "35 millones", "102 millones", "más de catorce veces")
dice("carrusel", "14 000", "63 %", "27 horas", "16.4 millones")
dice("casas", "9680", "3032", "328 millones")
cerca(7.2 - 6, 1.2, 1e-9)
dice("bono-rikers", "7.2 millones", "perdió 1.2", "44 %")
assert 1534280 > 1.5e6
dice("cuentas-falsas", "5300", "1.5 millones")
