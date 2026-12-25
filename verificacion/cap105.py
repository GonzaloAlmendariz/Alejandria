"""Capítulo 105: usuarios en una prueba, tareas, tiempos, SUS, menús, embudos y satisfacción."""
from itertools import product
from math import ceil, log, sqrt
from random import Random
from comun import *  # noqa: F403

# --- usuarios: la fórmula contra todas las combinaciones, y la desigualdad con muchos problemas ---
ver = lambda p, n: 1 - (1 - p) ** n
for p in (F(1, 2), F(3, 10), F(1, 10)):
    t = F(0)
    for s in product((0, 1), repeat=5):
        q = F(1)
        for x in s:
            q *= p if x else 1 - p
        t += q * (max(s) if s else 0)
    assert t == ver(p, 5)
P = [F(1, 2), F(3, 10), F(1, 10)]
D = sum(ver(p, 5) for p in P) / 3
assert [round(100 * float(ver(p, 5)), 1) for p in P] == [96.9, 83.2, 41.0]
assert [round(100 * float(ver(p, 15)), 1) for p in P] == [100.0, 99.5, 79.4]
cerca(100 * D, 73.7, .05), cerca(100 * ver(.3, 5), 83.2, .05), cerca(.7 ** 5, .168, .0005)
cerca(100 * ver(.31, 5), 84, .5), cerca(100 * ver(.05, 5), 22.6, .05), cerca(100 * ver(.1, 10), 65, .2), cerca(ver(.1, 5), .4, .02)
az = Random(105)
for _ in range(500):
    v = [az.random() for _ in range(az.randint(1, 9))]; n = az.randint(1, 20)
    assert sum(ver(p, n) for p in v) / len(v) <= ver(sum(v) / len(v), n) + 1e-12
assert ver(F(1, 10), 15) < F(8, 10) <= ver(F(1, 10), 16) and ceil(log(.2) / log(.9)) == 16
comprueba("usuarios-prueba", 100 * ver(.2, 5), 16, 50 * (ver(.6, 4) + ver(.1, 4)))


# --- tareas completadas ---
def ic(x, n):
    p = (x + 2) / (n + 4); m = 1.96 * sqrt(p * (1 - p) / (n + 4))
    return 100 * (p - m), 100 * p, 100 * (p + m)


assert [round(z, 1) for z in ic(8, 10)] == [47.8, 71.4, 95.1]
cerca(100 * F(6, 7), 85.7, .05), cerca(ic(6, 10)[1] - ic(6, 10)[0], 25.9, .05)
z = 1.645; pw = (5 + z * z / 2) / (5 + z * z); cerca(100 * (pw - z * sqrt(pw * (1 - pw) / (5 + z * z))), 60, .3)
cerca(ic(5, 10)[1] - ic(5, 10)[0], 26, .3), cerca(ic(10, 20)[1] - ic(10, 20)[0], 20, .1)
comprueba("exito-tarea", F(900, 10), ic(6, 10)[0])

# --- tiempos ---
T = [20, 30, 40, 50, 200]; prod = 1
for t in T:
    prod *= t
cerca(prod ** .2, 47.4, .05), cerca(sum(T) / 5, 68, 1e-9), cerca(36 / sqrt(2), 25, .5), cerca(36 / sqrt(10), 12, .7)
comprueba("tiempo-tarea", sqrt(10 * 90), 10 * F(36, 18) ** 2)

# --- SUS ---
sus = lambda r: F(5, 2) * sum((x - 1) if i % 2 == 0 else (5 - x) for i, x in enumerate(r))
assert sus([4, 2, 4, 1, 4, 2, 5, 2, 4, 2]) == 80 and sus([5, 1] * 5) == 100 and sus([1, 5] * 5) == 0
comprueba("escala-sus", sus([4, 2, 3, 3, 4, 2, 4, 1, 3, 2]), sus([3] * 10))

# --- menú ---
assert F(100 * 28, 40) == 70 and F(100 * 18, 40) == 45 and 18 + 10 + 12 == 40 and 2 * 21 > 40
comprueba("prueba-arbol", F(100 * 35, 50), F(100 * 20, 35))

# --- embudo ---
assert F(8, 10) * F(5, 10) * F(9, 10) == F(36, 100) and 1000 * F(8, 10) * F(6, 10) * F(9, 10) == 432 and 432 - 360 == 72 and 400 - 360 == 40
comprueba("embudo-pasos", F(9 * 6 * 8, 10), 2000 * F(7, 10) * F(15, 100) * F(8, 10))

# --- encuesta del final ---
tot = lambda c, a, b: c * a + (1 - c) * b
assert [tot(F(6, 10), 85, s) for s in (20, 0, 100)] == [59, 51, 91] and 85 - 59 == 26
comprueba("encuesta-emergente", tot(F(7, 10), 90, 30), F(100 * 500, 20000))

# --- satisfacción ---
media = lambda f: F(sum((i + 1) * x for i, x in enumerate(f)), sum(f))
assert media([10, 10, 20, 40, 20]) == F(35, 10) and media([40, 0, 0, 10, 50]) == F(33, 10)
comprueba("satisfaccion-caja", F(100 * 120, 200), media([20, 10, 10, 30, 30]))
