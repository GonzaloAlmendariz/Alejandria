"""Capítulo 78: diez estudios del Perú."""
from comun import cerca, comprueba

# Jornada escolar completa.
cerca(100 * .185 / 571, .032, .0005), cerca(100 * .08 / 60, .133, .0005), cerca((.08 / 60) / (.185 / 571), 4, .2)
comprueba("peru-jornada", 100 * .10 / 250, 12000 * 400 / 1e6)

# Laptops.
cerca(2000 * .80 * .25, 400), cerca(400 / 2000, .2)
assert 296 + 235 == 531
comprueba("peru-laptops", 500 * .90 * .40, 600 * 3)

# Seguro de salud.
cerca(5 * 120 * .30, 180), cerca(180 - 120, 60), cerca(5 * 120, 600)
comprueba("peru-seguro", 6 * 80 * .25, 2 / .20)

# Electricidad.
cerca(1.3 / .40, 3.25)
comprueba("peru-electricidad", 6 / .30, 90 * .60)

# Celulares.
cerca(.40 * 20 + .60 * 5, 11), cerca(20 - 5, 15), cerca(.5 * 14, 7)
comprueba("peru-celulares", .30 * 12 + .70 * 2, (9 - .5 * 14) / .5)

# Mina.
cerca(.17 * 20, 3.4), cerca(900 * 1.034, 931, .5), cerca(100 * (2 ** .17 - 1), 12.5, .05)
comprueba("peru-mina", .17 * 30, round(100 * (1 - 1.04 / 1.10), 1))

# Centros de Emergencia Mujer.
cerca(376 * .15, 56.4), cerca(400 * .10, 40), cerca(56.4 / 40, 1.41), cerca(1 - 376 / 400, .06)
comprueba("peru-centros-mujer", 500 * .30, 100 * 96 / 800)

# Videos.
cerca(39334 * .0059, 232, .5), cerca(60000 / 232, 260, 2)
cerca(100 * (.0059 - 1.96 * .0021), .2, .03), cerca(100 * (.0059 + 1.96 * .0021), 1.0, .01)
assert 60000 / (39334 * (.0059 - 1.96 * .0021)) > 800
comprueba("peru-videos", 5000 * (.12 - .10), 4 / .005)

# Migración.
cerca(2 * 2.2, 4.4), cerca(1 * 2 ** 2, 4)
assert .5 * 2 ** 3 == 4 and 2 * 2 ** 2 == 8
comprueba("peru-migracion", 3, 2 * 1.4)

# Riego.
cerca(.16 * 2500, 400), cerca(8000 / 400, 20), cerca(314 / 906, 1 / 3, .02)
comprueba("peru-riego", .5 * 1800, 6000 / (750 - 150))
