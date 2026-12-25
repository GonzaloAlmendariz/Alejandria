"""Capítulo 85: listado libre, tarjetas, calendario, informantes, grupos en línea, fotos, documentos y mapas."""
from itertools import permutations
from math import comb, sqrt
from comun import *  # noqa: F403

# Listado libre: el índice, por cosa y por persona, con todas las listas posibles de un grupo chico.
def indices(listas):
    S, f, n = {}, {}, len(listas)
    for l in listas:
        for r, x in enumerate(l, 1):
            S[x] = S.get(x, 0) + F(len(l) - r + 1, len(l)) / n
            f[x] = f.get(x, 0) + F(1, n)
    return S, f
todas = [p for k in (1, 2, 3) for p in permutations("abc", k)]
for x in todas:
    for y in todas:
        for z in todas:
            S, f = indices((x, y, z))
            assert sum(S.values()) == (F(len(x) + len(y) + len(z), 3) + 1) / 2
            for c in S:
                pesos = [F(len(l) - l.index(c), len(l)) for l in (x, y, z) if c in l]
                assert S[c] == f[c] * sum(pesos) / len(pesos) and 0 < S[c] <= f[c]
                assert (S[c] == f[c]) == all(l[0] == c for l in (x, y, z) if c in l)
S, f = indices((("agua", "luz", "basura"), ("luz", "agua"), ("agua", "seguridad", "luz", "pistas")))
assert S["agua"] == F(5, 6) and S["luz"] == F(13, 18) and S["seguridad"] == F(1, 4) and S["basura"] == F(1, 9) and S["pistas"] == F(1, 12) and sum(S.values()) == 2
assert f["basura"] == F(1, 3) and F(4 + 1, 2) == F(5, 2)
cerca(.8 * .6, .48, 1e-9), cerca(.45 * .9, .405, 1e-9), cerca(.6 * .35, .21, 1e-9)

# Las demás cuentas de los textos.
assert F(17, 20) == F(85, 100) and F(9, 20) == F(45, 100) and F(16, 20) == F(8, 10) and F(1, 20) == F(5, 100)
assert F(3, 4) * F(9, 10) + F(1, 4) * F(4, 10) == F(775, 1000)
cerca(100 - 60.3, 39.7, 1e-9)
error = lambda b, d, k: sqrt(b * b + d * d / k)
cerca(error(10, 12, 4), 11.7, .05), cerca(error(10, 12, 36), 10.2, .05), cerca(100 * sqrt(.7 * .3 / 60), 6, .1)
cerca(70 / 8, 8.8, .051)
assert F(75 - 20, 5) == 11 and 5 * 8 == 40 == 8 * 5
assert F(12 * 3 * 8, 90) == F(32, 10) and 12 * 2 * 8 == 192 and 2 < 192 / 90 < 3
assert 11 + 16 + 10 == 37
assert 1200 * F(15, 60) + 300 * F(30, 60) == 450 and F(450, 1500) == F(3, 10) and F(45, 120) == F(375, 1000)
assert 240 * F(3, 4) * F(9, 2) == 810 and 240 * F(9, 2) == 1080
cerca(3894 / 197, 19.8, .05)
assert 17 - 9 == 8

comprueba("listado-libre", F(5 - 2 + 1, 5), F(3, 10), F(45, 60), F(7 + 1, 2))
comprueba("tarjetas-grupos", 100 * F(14, 25), comb(8, 2))
comprueba("calendario-vida", 100 * F(68 + 18, 120), 6 + 3)
comprueba("informantes-clave", error(6, 16, 4), 41 - 8)
comprueba("grupos-en-linea", F(60, 6), 40 * F(7, 10) * F(3, 4))
comprueba("fotovoz", F(10 * 2 * 9, 60), 100 * F(25, 37))
comprueba("revision-documentos", 800 * F(10, 40) + 200 * F(20, 40), F(120 * 40, 60))
comprueba("mapa-comunidad", 400 * F(6, 10) * 5, 17 + 14 - 9)
print("Capítulo 85: listado libre, tarjetas, calendario, informantes, grupos en línea, fotos, documentos y mapas, sin diferencias.")
