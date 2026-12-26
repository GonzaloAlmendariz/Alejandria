"""Capítulo 311: conducta de la gente ante un programa. Los ejemplos son inventados, salvo las cifras de las fuentes citadas."""
from comun import cerca, comprueba

# Opción inicial.
cerca(.6 * .3, .18, 1e-9), cerca(1 - .4 * .3, .88, 1e-9), cerca(.4 * .7, .28, 1e-9)
comprueba("opcion-inicial", 100 * (1 - .2 * .5), 40 * .75)

# Pérdida.
assert 300 / 2 - 2 * 200 / 2 == -50 and (300 - 200) / 2 == 50 and 150 - 100 == 50
comprueba("perdida-pesa", 2 * 80, 150 / 100)

# Preferir hoy.
cerca(.9 * 54, 48.6, 1e-9)
assert .9 * 54 < 50 < 54 and .9 * 54 > 45
comprueba("preferir-hoy", 170 - .8 * 200, .9 * 300)

# Compromiso.
assert .25 * 400 == 100 and 100 / 20 == 5
comprueba("compromiso-ahorro", .30 * 200, 45 / .15)

# Multa: promedios semanales de la tabla 2 del artículo.
cerca((18.7 - 8.0) - (8.3 - 10.0), 12.4, 1e-9), cerca(16.4 / 8.0, 2, .1)
comprueba("multa-precio", (42 - 30) - (31 - 28), 240 / 16)

# Opciones.
cerca(1000 * .6 * .05, 30, 1e-9), cerca(1000 * .4 * .12, 48, 1e-9)
comprueba("muchas-opciones", 800 * .5 * .1, 100 * .6 * .06 / .4)

# Ayuda.
cerca(88 / .081, 1086, .5), cerca(34.2 + 8.1, 42, .5)
assert 34 + 8 + 58 == 100
comprueba("ayuda-llenar", 30 / .15, 40 / .08)

# Mensajes. La muestra: ochenta por ciento de poder, 5 % de significancia.
cerca(100000 * (.111 - .084), 2700, 1e-6)
cerca((1.96 + .8416) ** 2 * (.111 * .889 + .084 * .916) / .027 ** 2, 1900, 30)
comprueba("frase-mensaje", 20000 * .03, 100 * 2 / 10)

# Dinero con nombre.
cerca(600 / .07, 8571, .5), cerca(700 / .07, 10000, 1e-6), cerca(700 / (600 / .07), .082, .0005), cerca(10 - 7.6, 2.4, 1e-9)
comprueba("etiqueta-dinero", 450 / .09, 2500 * .076)

# Sorteo.
cerca(200000 / (100000 * .02), 100, 1e-9), cerca(20000 / (100000 * .015), 13, .5)
comprueba("premio-sorteo", 60000 / (50000 * .03), 100000 / 40000)
