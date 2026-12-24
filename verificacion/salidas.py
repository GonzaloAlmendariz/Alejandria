"""Rehace sin R los números de las salidas de R que muestran las fichas. La base se lee del código de cada ficha."""
import re
from math import sqrt

from comun import FICHAS

T = {n: (FICHAS / f"{n}.md").read_text(encoding="utf8") for n in ("error-estandar", "agrupados", "pesos-regresion")}


def salida(n):
    s = re.search(r"^:::salida .*?\n(.*?)^1 a", T[n], re.S | re.M)[1]
    return re.sub(r"\{\d:([^}]+)\}", r"\1", s).split("\n")


def datos(n, nombre):
    return [float(x) for x in re.search(rf"\b{nombre} (?:=|<-) c\(([\d.,\s]+)\)", T[n])[1].split(",")]


def cola(t, gl):
    """Probabilidad de las dos colas de la t. Con pocos grados de libertad pares tiene fórmula cerrada."""
    c = gl / (gl + t * t)
    s = t / sqrt(gl + t * t)
    return {2: 1 - s, 4: 1 - s * (1 + c / 2)}[gl]


def cuantil(gl):
    a, b = 0.0, 100.0
    for _ in range(100):
        m = (a + b) / 2
        a, b = (m, b) if cola(m, gl) > 0.05 else (a, m)
    return a


media = lambda a: sum(a) / len(a)
var = lambda a: sum((x - media(a)) ** 2 for x in a) / (len(a) - 1)

# Media de una muestra simple
y, N = datos("error-estandar", "y"), 1200
ee = sqrt((1 - len(y) / N) * var(y) / len(y))
assert salida("error-estandar")[1].split() == ["y", f"{media(y):g}", f"{ee:.4f}"]
assert abs(cuantil(4) - 2.776445) < 1e-5
q = cuantil(4) * ee
assert f"de {media(y) - q:.2f} a {media(y) + q:.2f}" in T["error-estandar"]

# Diferencia con aulas asignadas: con aulas iguales, CR2 es la diferencia de promedios de aula, con aulas menos dos grados de libertad.
y = datos("agrupados", "nota")
aulas = [media(y[k:k + 4]) for k in range(0, 24, 4)]
d, ee = media(aulas[:3]) - media(aulas[3:]), sqrt(var(aulas[:3]) / 3 + var(aulas[3:]) / 3)
q = cuantil(4) * ee
assert salida("agrupados")[1].split() == [f"{v:.2f}" for v in (d, ee, d / ee, cola(d / ee, 4), d - q, d + q)] + ["4.00"]
suelto = sqrt((var(y[:12]) + var(y[12:])) / 12)
assert f"{suelto:.2f}" == "0.69" and "bajaría a 0.69" in T["agrupados"]
# Valor p con 22 grados de libertad, integrando la densidad.
from math import gamma, pi
f = lambda t: gamma(11.5) / (sqrt(22 * pi) * gamma(11)) * (1 + t * t / 22) ** -11.5
a, h = d / suelto, 0.001
p = 2 * sum(f(a + (i + 0.5) * h) * h for i in range(60000))
assert f"{p:.3f}" == "0.003" and "pasaría a 0.003" in T["agrupados"]

# Regresión con pesos: la recta con un nivel por zona y la varianza entre manzanas de cada estrato.
y, x, w = datos("pesos-regresion", "y"), [2, 3, 4] * 4 + [1, 3, 5] * 4, [40] * 12 + [10] * 12


def recta(w):
    X = []
    for z in (range(12), range(12, 24)):
        m = sum(w[i] * x[i] for i in z) / sum(w[i] for i in z)
        X += [x[i] - m for i in z]
    A = sum(w[i] * X[i] ** 2 for i in range(24))
    return X, A, sum(w[i] * X[i] * y[i] for i in range(24)) / A


X, A, b = recta(w)
my = [media(y[:12])] * 12 + [media(y[12:])] * 12
z = [w[i] * X[i] * (y[i] - my[i] - b * X[i]) for i in range(24)]
manz = [sum(z[k:k + 3]) for k in range(0, 24, 3)]
ee = sqrt(sum(4 / 3 * sum((v - media(e)) ** 2 for v in e) for e in (manz[:4], manz[4:]))) / A
# Ocho manzanas menos dos estratos, más uno, menos tres coeficientes: cuatro grados de libertad.
assert salida("pesos-regresion")[1].split() == [f"{v:.3f}" for v in (b, ee, b / ee, cola(b / ee, 4))]
assert f"{recta([1] * 24)[2]:.1f}" == "2.6" and "# 2.6: sin pesos" in T["pesos-regresion"]

print("salidas de R: bien")
