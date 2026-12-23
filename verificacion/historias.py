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
dice("tazas", "17 de 70", "1 en 924")

# Sin cambio de agua, la segunda zona habría crecido como la primera.
espera = 3905 * 2458 / 2261
assert round(espera) == 4245
dice("snow", "2 261", "2 458", "3 905", "2 547", "4 245")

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
