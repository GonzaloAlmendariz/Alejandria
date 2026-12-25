"""Capítulo 306: más políticas medidas. Los ejemplos son inventados, salvo las cifras de los estudios citados."""
from statistics import NormalDist

from comun import cerca, comprueba

# Tutorías.
cerca(NormalDist().cdf(.37), .64, .005), cerca(NormalDist().cdf(.15), .56, .005)
comprueba("politica-tutoria", 1800 / (6 * 3), .37 * 80)

# Bonos a docentes.
motivo = lambda b, p, q: b * (p - q)
cerca(motivo(3000, .21, .20), 30, 1e-9), cerca(motivo(1000, .60, .30), 300, 1e-9)
comprueba("politica-bono-docente", motivo(2500, .02, .01), 60 / (.15 / .1))

# Vacunas.
costo = lambda A, n, v: A / n + v
assert costo(600, 10, 5) == 65 and costo(600, 24, 5 + 7) == 37
cerca(148 / 382, .39, .005), cerca(68 / 379, .18, .005), cerca(50 / 860, .06, .005), cerca(55.83 / 27.94, 2, .01)
comprueba("politica-vacuna", costo(900, 30, 6 + 9), 2000 * (.39 - .18))

# Dinero por celular.
cerca(6 / 5, 1.2), cerca(1.2 * 3, 3.6)
comprueba("politica-celular", 50000 * .02, 300 * (.12 - .02) * 12)

# Cámaras.
baja = lambda d1, d0, c1, c0: 1 - (d1 / d0) / (c1 / c0)
cerca(baja(48, 80, 80, 100), .25, 1e-9)
comprueba("politica-radar", 100 * baja(30, 50, 48, 60), 40 / .8 - 40)

# Tabaco: con respuesta de 0.7, un precio 20 % más alto baja el consumo 14 %.
venta = 100 * (1 - .7 * (24 / 20 - 1))
cerca(venta, 86, 1e-9), cerca(14 * venta, 1204, 1e-6), cerca(14 * venta / 1000 - 1, .20, .005)
assert (14 - 10) / 10 == .4
comprueba("politica-tabaco", .7 * 15, 12 * 45 - 8 * 50)

# Concurso de negocios.
cerca(50000 / 5.9, 8500, 30)
assert 9 - 3 == 6
comprueba("politica-concurso", 40000 / (5 - 3), 80 * 5 / 100 - 40 * 5 / 100)

# Jefas de aldea.
assert ((70 - 50) - (70 - 55)) / (70 - 50) == .25
comprueba("politica-alcaldesa", 100 * (16 - 12) / 16, 18 * 200 / 60)

# Permiso.
cerca(24 / (.65 - .05), 40, 1e-9)
comprueba("politica-permiso", 15 / .5, 30 * .4)

# Información sobre riesgos.
cerca(1000 * .054 * .28, 15, .15), cerca(5.4 * .28, 1.5, .02)
comprueba("politica-riesgo", 1000 * 6 / 15, 12 * .25)
