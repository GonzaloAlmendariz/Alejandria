"""Capítulo 56: prevalencia con tamizaje, dieta, trabajo infantil, empoderamiento, victimización, confianza y educación financiera."""
from comun import *  # noqa: F403

# Cuestionario corto: positivos, corrección y equilibrio, con fracciones y en muchos casos.
q = lambda P, se, sp: se * P + (1 - sp) * (1 - P)
corr = lambda a, se, sp: (a - (1 - sp)) / (se + sp - 1)
for a in range(0, 21):
    for b in range(11, 20):
        for c in range(10, 20):
            P, se, sp = F(a, 20), F(b, 20), F(c, 20)
            assert corr(q(P, se, sp), se, sp) == P
            assert q(P, se, sp) - P == (1 - sp) - P * ((1 - se) + (1 - sp))
            assert (q(P, se, sp) > P) == (P < (1 - sp) / ((1 - se) + (1 - sp)))
Se, Sp = F(88, 100), F(85, 100)
assert q(F(1, 10), Se, Sp) == F(223, 1000) and 100 * Se == 88 and 900 * (1 - Sp) == 135 and F(765, 900) == Sp and Se + Sp - 1 == F(73, 100)
cerca(corr(F(246, 1000), Se, Sp), .13, .005), cerca(.15 / .27, .56, .005)
cerca(24.6 / 12.1, 2, .05), cerca(135 / 223, 3 / 5, .01), cerca(18 / 27, 2 / 3, .001)
assert corr(F(12, 100), Se, Sp) < 0

# Dieta, trabajo infantil y empoderamiento.
g = (3, 4, 4, 4, 5, 5, 6, 7)
assert sum(k >= 5 for k in g) * 2 == len(g) and media(g) == F(19, 4) and g.count(4) == 3
assert F(33 + 12 + 3, 200) == F(24, 100) and F(33, 110) == F(3, 10) and 110 + 50 + 40 == 200
assert F(12, 50) < F(3, 10) and F(3, 40) < F(3, 10)
lim = lambda e: 1 if e <= 11 else 14 if e <= 14 else 43
pasan = sum(h >= lim(e) for e, h in ((7, 3), (13, 10), (13, 15), (16, 20), (16, 45)))
logros = lambda H, A: H + (1 - H) * A
I = lambda H, A, G: F(9, 10) * logros(H, A) + F(1, 10) * G
assert logros(F(2, 5), F(1, 2)) == F(7, 10) and I(F(2, 5), F(1, 2), F(4, 5)) == F(71, 100) and F(9, 12) == F(3, 4)
cerca(.9 * .57 + .1 * .77, .59, .005)

# Victimización: la cuenta del ejemplo y la del Perú urbano de 2025.
assert 100000 * F(25, 100) * F(16, 100) == 4000 and 100000 * F(22, 100) * F(25, 100) == 5500
cerca(100 * (5500 / 4000 - 1), 38, .51), cerca(253 * .195, 49, .5)

# Confianza: la corrección y las cifras citadas.
cerca(.11 / sqrt(.42), .17, .005), cerca(sqrt(.42), .65, .005), cerca(.11 / sqrt(.46), .16, .005)

# Educación financiera.
p = lambda c, b, a: 5 * (c + b + a)
assert p(6, 4, 2) == p(3, 7, 2) == 60 and 7 + 9 + 4 == 20

comprueba("prevalencia-tamizaje", 100 * q(F(1, 10), F(9, 10), F(8, 10)))
comprueba("diversidad-dieta", 5)
comprueba("trabajo-infantil", 100 * F(pasan, 5))
comprueba("empoderamiento", logros(F(1, 4), F(3, 5)))
comprueba("victimizacion", 300 / F(24, 100))
comprueba("confianza-encuesta", .30 / sqrt(.36))
comprueba("educacion-financiera", p(4, 5, F(22, 10)))
print("Capítulo 56: prevalencia, dieta, trabajo infantil, empoderamiento, victimización, confianza y educación financiera, sin diferencias.")
