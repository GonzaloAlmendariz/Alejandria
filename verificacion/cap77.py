"""Capítulo 77: anemia, baños, cocinas, títulos, pensiones, bosques, guarderías, empleo temporal, becas, salud mental y emergencias."""
from comun import cerca, comprueba

# Anemia.
cerca(10000 * .437 * .18, 787, .5), cerca(4370 - 787, 3580, 5), cerca(43.7 * .82, 35.8, .05), cerca(43.7 - 35.3, 8.4)
comprueba("funciona-anemia", 5000 * .40 * .18, 45 - 36 - 8)

# Baños.
cerca(5.9 * .40, 2.4, .05), cerca(3000 * .059 * .40, 71, .5)
comprueba("funciona-banos", 8 * .25, 2000 * (.06 - .04))

# Cocinas.
cerca(1 - 3 / 14 * .9, .81, .005), cerca(1 - 10 / 14 * .9, .36, .005), cerca(1 - 23.9 / 70.7, .66, .005), cerca(2921 - 2898, 20, 4)
comprueba("funciona-cocinas", 100 * (1 - .5 * .8), 100 * (80 - 28) / 80)

# Títulos.
cerca(80 * .17, 13.6), cerca(13.6 * 6, 82, .5)
comprueba("funciona-titulos", 60 * .15, 10 * (1 - .30))

# Pensiones.
assert 250 / 2 == 125 and 90 / 125 == .72 and 125 - 90 == 35
cerca(63.11 / 45.16 - 1, .40, .005), cerca(.0868, .09, .005)
comprueba("funciona-pension", 100 * 200 / 250, 100 * (40 - 36) / 40)

# Bosques.
cerca(100 / (.09 - .04), 2000), cerca(100 / .01, 10000)
assert .57 > 2 * .25
comprueba("funciona-bosques", 60 / (.07 - .03), 250 * .40 * .5)

# Guarderías.
cerca(500 * .40 * .20, 40), cerca(500 * 3600 / 40, 45000), cerca(500 * .60, 300)
comprueba("funciona-guarderias", 800 * .25 * .30, 200 * 3000 / 20)

# Empleo temporal.
assert 1000 - (700 - 200) == 500 and 1500 / 500 == 3
cerca(27083 / 55000, .5, .02), cerca(4361 / 42841, .10, .005)
comprueba("funciona-obras", 1000 - 450, 1800 / 600)

# Becas.
cerca(10000 / (.95 - .70), 40000), cerca(10000 / (.95 - .45), 20000), cerca(1 - 2.2 / 4, .45, .001)
comprueba("funciona-becas", 9000 / (.95 - .65), 300 * (.70 - .50))

# Salud mental.
cerca(.16 * 10, 1.6), cerca(1.6 * 50, 80), cerca(320 / 80, 4)
comprueba("funciona-salud-mental", .20 * 12, 240 / (2 * 6))

# Emergencias.
cerca(400 / .60, 667, .5)
comprueba("funciona-emergencias", 300 / .75, 30 * (1 - .40))
