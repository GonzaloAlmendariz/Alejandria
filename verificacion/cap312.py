"""Capítulo 312: ambiente y riesgo de desastres. Los ejemplos son inventados, salvo las cifras de las fuentes citadas."""
from comun import cerca, comprueba

# Huella de carbono.
cerca((5000 * 2.5 + 20000 * .2 + 60000 * .15) / 1000, 25.5, 1e-9), cerca(21.5 / 25.5, .84, .005), cerca(25.5 / 30, .85, 1e-9)
comprueba("huella-carbono", 8000 * 2.5 / 1000, 330 / 75)

# Agua.
assert 300 / 200 == 1.5
cerca(.8 * 1.25, 1, 1e-9), cerca(22 / 60, .37, .005)
comprueba("huella-agua", 90 / 60, 150 * 7)

# Costo por tonelada.
assert (20000 - 14000) / 60 == 100 and (3000 - 8000) / 10 == -500 and (50000 - 20000) / 100 == 300
assert -1000 / 10 == -100 and -1000 / 2 == -500
assert 10 + 60 == 70 and (3000 - 8000) + (20000 - 14000) == 1000
comprueba("costo-reducir", (9000 - 5000) / 20, 200 + (30000 - 200 * 100) / 250)

# Créditos.
assert 1000 - 100 == 900 and (250 - 100) * 6 == 900
cerca(1 - 812 / 972, .16, .006)
comprueba("bono-carbono", 400 - 120 - 80, 5000 / .25)

# Ahorro de energía.
assert 120 / 300 == .4 and 600 / 120 == 5 and 600 / 300 == 2
comprueba("ahorro-energia", 350 / 500, 1200 / (400 / 2))

# Aire.
cerca(10000 * (1 - 1 / 1.08 ** 2), 1427, .5), cerca(10000 * (1 - 1 / 1.06 ** 2), 1100, .5), cerca(10000 * (1 - 1 / 1.09 ** 2), 1583, .5)
cerca(1.08 ** 2, 1.166, .0005)
comprueba("muertes-aire", round(1.08 ** 3, 2), 4000 - 4000 / 1.25)

# Riesgo de un lugar.
cerca(.02 * 50 * .3, .3, 1e-9), cerca(.01 * 200 * .4, .8, 1e-9)
assert 2.5 < .8 / .3 < 3
comprueba("riesgo-lugar", .05 * 40 * .2, 600 * .10 / .30)

# Pérdida anual, con los tramos de la tabla.
P, D = [.10, .05, .01], [0, 4, 20]
cerca(sum((P[i] - P[i + 1]) * (D[i] + D[i + 1]) / 2 for i in range(2)) + P[-1] * D[-1], .78, 1e-9)
cerca(.05 * 0 + .04 * 20 / 2 + .01 * 20, .60, 1e-9), cerca(.78 - .60, .18, 1e-9)
assert .18 / .78 < .25
cerca(.95 ** 5, .77, .005)
comprueba("perdida-anual", (1 / 25 - 1 / 50) * (6 + 10) / 2, 900 - 350 - 400)

# Alerta.
assert 20 / 400 == .05 and 10 * 20 == 200 and 1 * 400 == 400
comprueba("alerta-cuando", 600 / 4000, 4 * 60 - 20 * 5)

# Seguro por índice.
assert (20 - 12) / 20 == .4 and 20 - 12 == 8
comprueba("seguro-indice", (15 - 9) / 15, 1000 * .06 + 40 - 30)
